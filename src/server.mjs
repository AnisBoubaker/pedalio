import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import { randomBytes } from 'node:crypto';
import { hashPassword, openDatabase, publicBike, publicUser, verifyPassword } from './db.mjs';

const rootDir = dirname(dirname(fileURLToPath(import.meta.url)));
const publicDir = join(rootDir, 'src', 'public');
const reset = process.argv.includes('--reset-db');
const db = openDatabase({ reset });

if (reset) {
  console.log('Base de donnees reinitialisee.');
  process.exit(0);
}

const port = Number(process.env.PORT || 3000);
const sessionMaxAgeMs = 1000 * 60 * 60 * 24 * 7;

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body));
}

function setSessionCookie(res, token) {
  res.setHeader('Set-Cookie', `pedalio_session=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${Math.floor(sessionMaxAgeMs / 1000)}`);
}

function clearSessionCookie(res) {
  res.setHeader('Set-Cookie', 'pedalio_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0');
}

function cookieValue(req, name) {
  const raw = req.headers.cookie || '';
  return raw
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`))
    ?.slice(name.length + 1);
}

async function readJson(req) {
  let body = '';
  for await (const chunk of req) body += chunk;
  if (!body) return {};
  try {
    return JSON.parse(body);
  } catch {
    const error = new Error('JSON invalide.');
    error.status = 400;
    throw error;
  }
}

function currentUser(req) {
  const token = cookieValue(req, 'pedalio_session');
  if (!token) return null;
  const session = db.prepare(`
    SELECT u.*
    FROM sessions s
    JOIN users u ON u.id = s.user_id
    WHERE s.token = ? AND s.expires_at > ?
  `).get(token, Date.now());
  return session || null;
}

function requireUser(req, res) {
  const user = currentUser(req);
  if (!user) {
    sendJson(res, 401, { error: 'Connexion requise.' });
    return null;
  }
  return user;
}

function requireAdmin(req, res) {
  const user = requireUser(req, res);
  if (!user) return null;
  if (user.role !== 'admin') {
    sendJson(res, 403, { error: 'Acces reserve aux administrateurs.' });
    return null;
  }
  return user;
}

function requireActiveUser(req, res) {
  const user = requireUser(req, res);
  if (!user) return null;
  if (user.status === 'suspended') {
    sendJson(res, 403, { error: 'Votre compte est suspendu. Les actions sensibles sont temporairement bloquees.' });
    return null;
  }
  return user;
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

function cleanText(value) {
  return String(value || '').trim().replace(/\s+/g, ' ');
}

function bikeIdFromPath(pathname, suffix = '') {
  const pattern = suffix
    ? new RegExp(`^/api/bikes/(\\d+)${suffix}$`)
    : /^\/api\/bikes\/(\d+)$/;
  const match = pathname.match(pattern);
  return match ? Number(match[1]) : null;
}

function photoPath(pathname) {
  const match = pathname.match(/^\/api\/bikes\/(\d+)\/photos\/(\d+)$/);
  return match ? { bikeId: Number(match[1]), photoId: Number(match[2]) } : null;
}

function validateBikePayload(body, { requirePickup = false } = {}) {
  const payload = {
    name: cleanText(body.name),
    type: cleanText(body.type),
    size: cleanText(body.size),
    condition: cleanText(body.condition),
    sector: cleanText(body.sector),
    description: cleanText(body.description),
    equipment: cleanText(body.equipment),
    pickupLocation: cleanText(body.pickupLocation),
    pickupInstructions: cleanText(body.pickupInstructions)
  };
  const errors = {};
  for (const field of ['name', 'type', 'size', 'condition', 'sector']) {
    if (!payload[field]) errors[field] = 'Champ obligatoire.';
  }
  if (requirePickup) {
    if (!payload.pickupLocation) errors.pickupLocation = 'Le point de retrait est obligatoire avant publication.';
    if (!payload.pickupInstructions) errors.pickupInstructions = 'Les consignes de retrait sont obligatoires avant publication.';
  }
  return { payload, errors };
}

function bikeWithPhotos(bike) {
  if (!bike) return null;
  const photos = db.prepare('SELECT * FROM bike_photos WHERE bike_id = ? ORDER BY id').all(bike.id);
  return publicBike(bike, photos);
}

function eligibilityForUser(userId) {
  const availableBikeCount = db.prepare(`
    SELECT COUNT(*) AS count
    FROM bikes
    WHERE owner_id = ? AND status = 'available'
  `).get(userId).count;
  const activeSubscription = db.prepare(`
    SELECT id
    FROM subscriptions
    WHERE user_id = ?
      AND status = 'active'
      AND datetime(ends_at) > datetime('now')
    LIMIT 1
  `).get(userId);
  const canBorrow = availableBikeCount > 0 || Boolean(activeSubscription);
  return {
    canBorrow,
    freeEligible: availableBikeCount > 0,
    availableBikeCount,
    activeSubscription: Boolean(activeSubscription),
    reason: canBorrow
      ? availableBikeCount > 0
        ? `Vous etes admissible gratuitement grace a ${availableBikeCount} velo${availableBikeCount > 1 ? 's' : ''} disponible${availableBikeCount > 1 ? 's' : ''}.`
        : 'Votre abonnement actif vous permet de demander un emprunt.'
      : 'Vous devez publier au moins un velo disponible ou disposer d un abonnement actif pour demander un emprunt.'
  };
}

function ownerBike(userId, bikeId) {
  return db.prepare('SELECT * FROM bikes WHERE id = ? AND owner_id = ?').get(bikeId, userId);
}

function bikeIsComplete(bike) {
  return ['name', 'type', 'size', 'condition', 'sector', 'pickup_location', 'pickup_instructions']
    .every((field) => cleanText(bike[field]));
}

async function handleApi(req, res, url) {
  if (req.method === 'GET' && url.pathname === '/api/session') {
    return sendJson(res, 200, { user: publicUser(currentUser(req)) });
  }

  if (req.method === 'POST' && url.pathname === '/api/register') {
    const body = await readJson(req);
    const email = cleanText(body.email).toLowerCase();
    const password = String(body.password || '');
    const displayName = cleanText(body.displayName);
    const sector = cleanText(body.sector) || 'Centre';

    const errors = {};
    if (!validateEmail(email)) errors.email = 'Email invalide.';
    if (password.length < 8) errors.password = 'Le mot de passe doit contenir au moins 8 caracteres.';
    if (!displayName) errors.displayName = 'Le nom affiche est obligatoire.';
    if (Object.keys(errors).length) return sendJson(res, 400, { errors });

    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existing) return sendJson(res, 409, { errors: { email: 'Cet email est deja utilise.' } });

    const result = db.prepare(`
      INSERT INTO users (email, password_hash, display_name, sector, role, status)
      VALUES (?, ?, ?, ?, ?, 'active')
    `).run(email, hashPassword(password), displayName, sector, 'member');

    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(result.lastInsertRowid);
    createSession(res, user.id);
    return sendJson(res, 201, { user: publicUser(user), message: 'Compte cree avec succes.' });
  }

  if (req.method === 'POST' && url.pathname === '/api/login') {
    const body = await readJson(req);
    const email = cleanText(body.email).toLowerCase();
    const password = String(body.password || '');
    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!user || !verifyPassword(password, user.password_hash)) {
      return sendJson(res, 401, { error: 'Email ou mot de passe incorrect.' });
    }
    createSession(res, user.id);
    return sendJson(res, 200, { user: publicUser(user), message: 'Connexion reussie.' });
  }

  if (req.method === 'POST' && url.pathname === '/api/logout') {
    const token = cookieValue(req, 'pedalio_session');
    if (token) db.prepare('DELETE FROM sessions WHERE token = ?').run(token);
    clearSessionCookie(res);
    return sendJson(res, 200, { message: 'Deconnexion reussie.' });
  }

  if (req.method === 'GET' && url.pathname === '/api/profile') {
    const user = requireUser(req, res);
    if (!user) return;
    return sendJson(res, 200, { user: publicUser(user) });
  }

  if (req.method === 'PUT' && url.pathname === '/api/profile') {
    const user = requireUser(req, res);
    if (!user) return;
    const body = await readJson(req);
    const email = cleanText(body.email).toLowerCase();
    const displayName = cleanText(body.displayName);
    const phone = cleanText(body.phone);
    const sector = cleanText(body.sector);

    const errors = {};
    if (!validateEmail(email)) errors.email = 'Email invalide.';
    if (!displayName) errors.displayName = 'Le nom affiche est obligatoire.';
    if (!sector) errors.sector = 'Le secteur est obligatoire.';
    const existing = db.prepare('SELECT id FROM users WHERE email = ? AND id <> ?').get(email, user.id);
    if (existing) errors.email = 'Cet email est deja utilise par un autre compte.';
    if (Object.keys(errors).length) return sendJson(res, 400, { errors });

    db.prepare(`
      UPDATE users
      SET email = ?, display_name = ?, phone = ?, sector = ?
      WHERE id = ?
    `).run(email, displayName, phone || null, sector, user.id);
    const updated = db.prepare('SELECT * FROM users WHERE id = ?').get(user.id);
    return sendJson(res, 200, { user: publicUser(updated), message: 'Profil mis a jour.' });
  }

  if (req.method === 'GET' && url.pathname === '/api/member/actions') {
    const user = requireUser(req, res);
    if (!user) return;
    const blocked = user.status === 'suspended';
    return sendJson(res, 200, {
      canCreateBike: !blocked,
      canBorrowBike: !blocked,
      reason: blocked ? 'Votre compte est suspendu. Les actions sensibles sont temporairement bloquees.' : null
    });
  }

  if (req.method === 'GET' && url.pathname === '/api/eligibility') {
    const user = requireUser(req, res);
    if (!user) return;
    return sendJson(res, 200, { eligibility: eligibilityForUser(user.id) });
  }

  if (req.method === 'GET' && url.pathname === '/api/bikes') {
    const user = requireUser(req, res);
    if (!user) return;
    const bikes = db.prepare('SELECT * FROM bikes WHERE owner_id = ? ORDER BY updated_at DESC, id DESC')
      .all(user.id)
      .map(bikeWithPhotos);
    return sendJson(res, 200, { bikes });
  }

  if (req.method === 'GET' && url.pathname === '/api/catalog') {
    const user = requireUser(req, res);
    if (!user) return;
    const filters = {
      sector: cleanText(url.searchParams.get('sector')),
      type: cleanText(url.searchParams.get('type')),
      size: cleanText(url.searchParams.get('size')),
      condition: cleanText(url.searchParams.get('condition'))
    };
    const where = ["b.status = 'available'"];
    const params = [];
    for (const [field, value] of Object.entries(filters)) {
      if (!value) continue;
      const column = field === 'condition' ? 'condition' : field;
      where.push(`b.${column} = ?`);
      params.push(value);
    }
    const bikes = db.prepare(`
      SELECT b.*, u.display_name AS owner_name
      FROM bikes b
      JOIN users u ON u.id = b.owner_id
      WHERE ${where.join(' AND ')}
      ORDER BY b.updated_at DESC, b.id DESC
    `).all(...params).map(bikeWithPhotos);
    return sendJson(res, 200, { bikes, filters });
  }

  const catalogBikeId = bikeIdFromPath(url.pathname.replace('/api/catalog', '/api/bikes'));
  if (req.method === 'GET' && url.pathname.startsWith('/api/catalog/') && catalogBikeId) {
    const user = requireUser(req, res);
    if (!user) return;
    const bike = db.prepare(`
      SELECT b.*, u.display_name AS owner_name
      FROM bikes b
      JOIN users u ON u.id = b.owner_id
      WHERE b.id = ?
    `).get(catalogBikeId);
    if (!bike) return sendJson(res, 404, { error: 'Velo introuvable.' });
    const unavailableReason = bike.status !== 'available'
      ? 'Ce velo n est plus disponible.'
      : bike.owner_id === user.id
        ? 'Vous ne pouvez pas demander l emprunt de votre propre velo.'
        : null;
    return sendJson(res, 200, {
      bike: bikeWithPhotos(bike),
      eligibility: eligibilityForUser(user.id),
      unavailableReason
    });
  }

  const checkBorrowBikeId = bikeIdFromPath(url.pathname.replace('/api/catalog', '/api/bikes'), '/check-borrow');
  if (req.method === 'POST' && url.pathname.startsWith('/api/catalog/') && checkBorrowBikeId) {
    const user = requireActiveUser(req, res);
    if (!user) return;
    const bike = db.prepare('SELECT * FROM bikes WHERE id = ?').get(checkBorrowBikeId);
    if (!bike) return sendJson(res, 404, { error: 'Velo introuvable.' });
    if (bike.status !== 'available') return sendJson(res, 409, { error: 'Ce velo n est plus disponible.' });
    if (bike.owner_id === user.id) return sendJson(res, 409, { error: 'Vous ne pouvez pas demander l emprunt de votre propre velo.' });
    const eligibility = eligibilityForUser(user.id);
    if (!eligibility.canBorrow) return sendJson(res, 403, { error: eligibility.reason, eligibility });
    return sendJson(res, 200, {
      eligibility,
      message: 'Ce velo est disponible et votre compte est admissible pour une demande d emprunt.'
    });
  }

  if (req.method === 'POST' && url.pathname === '/api/bikes') {
    const user = requireActiveUser(req, res);
    if (!user) return;
    const body = await readJson(req);
    const { payload, errors } = validateBikePayload(body);
    if (Object.keys(errors).length) return sendJson(res, 400, { errors });

    const result = db.prepare(`
      INSERT INTO bikes (owner_id, name, type, size, condition, sector, description, equipment, pickup_location, pickup_instructions)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      user.id,
      payload.name,
      payload.type,
      payload.size,
      payload.condition,
      payload.sector,
      payload.description || null,
      payload.equipment || null,
      payload.pickupLocation || null,
      payload.pickupInstructions || null
    );
    const bike = db.prepare('SELECT * FROM bikes WHERE id = ?').get(result.lastInsertRowid);
    return sendJson(res, 201, { bike: bikeWithPhotos(bike), message: 'Velo enregistre.' });
  }

  const bikeId = bikeIdFromPath(url.pathname);
  if (req.method === 'PUT' && bikeId) {
    const user = requireActiveUser(req, res);
    if (!user) return;
    const bike = ownerBike(user.id, bikeId);
    if (!bike) return sendJson(res, 404, { error: 'Velo introuvable.' });
    if (bike.status === 'borrowed') return sendJson(res, 409, { error: 'Un velo emprunte ne peut pas etre modifie.' });

    const body = await readJson(req);
    const { payload, errors } = validateBikePayload(body);
    if (Object.keys(errors).length) return sendJson(res, 400, { errors });

    const nextStatus = bike.status === 'available' && !payload.pickupLocation ? 'draft' : bike.status;
    db.prepare(`
      UPDATE bikes
      SET name = ?, type = ?, size = ?, condition = ?, sector = ?, description = ?, equipment = ?,
          pickup_location = ?, pickup_instructions = ?, status = ?
      WHERE id = ? AND owner_id = ?
    `).run(
      payload.name,
      payload.type,
      payload.size,
      payload.condition,
      payload.sector,
      payload.description || null,
      payload.equipment || null,
      payload.pickupLocation || null,
      payload.pickupInstructions || null,
      nextStatus,
      bikeId,
      user.id
    );
    const updated = ownerBike(user.id, bikeId);
    return sendJson(res, 200, { bike: bikeWithPhotos(updated), message: 'Velo mis a jour.' });
  }

  const pickupBikeId = bikeIdFromPath(url.pathname, '/pickup');
  if (req.method === 'PUT' && pickupBikeId) {
    const user = requireActiveUser(req, res);
    if (!user) return;
    const bike = ownerBike(user.id, pickupBikeId);
    if (!bike) return sendJson(res, 404, { error: 'Velo introuvable.' });
    const body = await readJson(req);
    const pickupLocation = cleanText(body.pickupLocation);
    const pickupInstructions = cleanText(body.pickupInstructions);
    const errors = {};
    if (!pickupLocation) errors.pickupLocation = 'Le point de retrait est obligatoire.';
    if (!pickupInstructions) errors.pickupInstructions = 'Les consignes de retrait sont obligatoires.';
    if (Object.keys(errors).length) return sendJson(res, 400, { errors });
    db.prepare('UPDATE bikes SET pickup_location = ?, pickup_instructions = ? WHERE id = ? AND owner_id = ?')
      .run(pickupLocation, pickupInstructions, pickupBikeId, user.id);
    return sendJson(res, 200, { bike: bikeWithPhotos(ownerBike(user.id, pickupBikeId)), message: 'Point de retrait mis a jour.' });
  }

  const photosBikeId = bikeIdFromPath(url.pathname, '/photos');
  if (req.method === 'POST' && photosBikeId) {
    const user = requireActiveUser(req, res);
    if (!user) return;
    const bike = ownerBike(user.id, photosBikeId);
    if (!bike) return sendJson(res, 404, { error: 'Velo introuvable.' });
    const body = await readJson(req);
    const dataUrl = String(body.dataUrl || '');
    if (!/^data:image\/(png|jpeg|jpg|webp);base64,/.test(dataUrl)) {
      return sendJson(res, 400, { errors: { photo: 'Format image refuse. Utilisez PNG, JPG ou WebP.' } });
    }
    if (dataUrl.length > 1_600_000) {
      return sendJson(res, 400, { errors: { photo: 'Image trop lourde.' } });
    }
    db.prepare('INSERT INTO bike_photos (bike_id, data_url) VALUES (?, ?)').run(photosBikeId, dataUrl);
    return sendJson(res, 201, { bike: bikeWithPhotos(ownerBike(user.id, photosBikeId)), message: 'Photo ajoutee.' });
  }

  const photoIds = photoPath(url.pathname);
  if (req.method === 'DELETE' && photoIds) {
    const user = requireActiveUser(req, res);
    if (!user) return;
    const bike = ownerBike(user.id, photoIds.bikeId);
    if (!bike) return sendJson(res, 404, { error: 'Velo introuvable.' });
    const result = db.prepare('DELETE FROM bike_photos WHERE id = ? AND bike_id = ?')
      .run(photoIds.photoId, photoIds.bikeId);
    if (!result.changes) return sendJson(res, 404, { error: 'Photo introuvable.' });
    return sendJson(res, 200, { bike: bikeWithPhotos(ownerBike(user.id, photoIds.bikeId)), message: 'Photo supprimee.' });
  }

  const publishBikeId = bikeIdFromPath(url.pathname, '/publish');
  if (req.method === 'POST' && publishBikeId) {
    const user = requireActiveUser(req, res);
    if (!user) return;
    const bike = ownerBike(user.id, publishBikeId);
    if (!bike) return sendJson(res, 404, { error: 'Velo introuvable.' });
    if (bike.status === 'borrowed') return sendJson(res, 409, { error: 'Un velo emprunte ne peut pas etre publie manuellement.' });
    if (!bikeIsComplete(bike)) {
      return sendJson(res, 400, { error: 'Completez la fiche et le point de retrait avant publication.' });
    }
    db.prepare("UPDATE bikes SET status = 'available' WHERE id = ? AND owner_id = ?").run(publishBikeId, user.id);
    return sendJson(res, 200, { bike: bikeWithPhotos(ownerBike(user.id, publishBikeId)), message: 'Velo publie.' });
  }

  const retireBikeId = bikeIdFromPath(url.pathname, '/retire');
  if (req.method === 'POST' && retireBikeId) {
    const user = requireActiveUser(req, res);
    if (!user) return;
    const bike = ownerBike(user.id, retireBikeId);
    if (!bike) return sendJson(res, 404, { error: 'Velo introuvable.' });
    if (bike.status === 'borrowed') return sendJson(res, 409, { error: 'Un velo emprunte ne peut pas etre retire.' });
    db.prepare("UPDATE bikes SET status = 'retired' WHERE id = ? AND owner_id = ?").run(retireBikeId, user.id);
    return sendJson(res, 200, { bike: bikeWithPhotos(ownerBike(user.id, retireBikeId)), message: 'Velo retire du partage.' });
  }

  const maintenanceBikeId = bikeIdFromPath(url.pathname, '/maintenance');
  if (req.method === 'POST' && maintenanceBikeId) {
    const user = requireActiveUser(req, res);
    if (!user) return;
    const bike = ownerBike(user.id, maintenanceBikeId);
    if (!bike) return sendJson(res, 404, { error: 'Velo introuvable.' });
    if (bike.status !== 'available') return sendJson(res, 409, { error: 'Seul un velo disponible peut passer en maintenance.' });
    db.prepare("UPDATE bikes SET status = 'maintenance' WHERE id = ? AND owner_id = ?").run(maintenanceBikeId, user.id);
    return sendJson(res, 200, { bike: bikeWithPhotos(ownerBike(user.id, maintenanceBikeId)), message: 'Velo place en maintenance.' });
  }

  const availableBikeId = bikeIdFromPath(url.pathname, '/available');
  if (req.method === 'POST' && availableBikeId) {
    const user = requireActiveUser(req, res);
    if (!user) return;
    const bike = ownerBike(user.id, availableBikeId);
    if (!bike) return sendJson(res, 404, { error: 'Velo introuvable.' });
    if (bike.status !== 'maintenance') return sendJson(res, 409, { error: 'Seul un velo en maintenance peut redevenir disponible par cette action.' });
    if (!bikeIsComplete(bike)) return sendJson(res, 400, { error: 'Completez la fiche avant de rendre le velo disponible.' });
    db.prepare("UPDATE bikes SET status = 'available' WHERE id = ? AND owner_id = ?").run(availableBikeId, user.id);
    return sendJson(res, 200, { bike: bikeWithPhotos(ownerBike(user.id, availableBikeId)), message: 'Velo de nouveau disponible.' });
  }

  if (req.method === 'GET' && url.pathname === '/api/admin/users') {
    const admin = requireAdmin(req, res);
    if (!admin) return;
    const users = db.prepare(`
      SELECT id, email, display_name, phone, sector, role, status, created_at
      FROM users
      ORDER BY role DESC, display_name COLLATE NOCASE
    `).all().map(publicUser);
    return sendJson(res, 200, { users });
  }

  return sendJson(res, 404, { error: 'Route API inconnue.' });
}

function createSession(res, userId) {
  const token = randomBytes(32).toString('hex');
  const expiresAt = Date.now() + sessionMaxAgeMs;
  db.prepare('INSERT INTO sessions (token, user_id, expires_at) VALUES (?, ?, ?)').run(token, userId, expiresAt);
  setSessionCookie(res, token);
}

async function serveStatic(req, res, url) {
  const requested = url.pathname === '/' ? '/index.html' : url.pathname;
  const safePath = normalize(decodeURIComponent(requested)).replace(/^(\.\.[/\\])+/, '');
  const filePath = join(publicDir, safePath);
  if (!filePath.startsWith(publicDir) || !existsSync(filePath)) {
    const index = await readFile(join(publicDir, 'index.html'));
    res.writeHead(200, { 'Content-Type': mimeTypes['.html'] });
    res.end(index);
    return;
  }
  const data = await readFile(filePath);
  res.writeHead(200, { 'Content-Type': mimeTypes[extname(filePath)] || 'application/octet-stream' });
  res.end(data);
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  try {
    if (url.pathname.startsWith('/api/')) {
      await handleApi(req, res, url);
    } else {
      await serveStatic(req, res, url);
    }
  } catch (error) {
    console.error(error);
    sendJson(res, error.status || 500, { error: error.message || 'Erreur serveur.' });
  }
});

server.listen(port, () => {
  console.log(`Pedalio est disponible sur http://localhost:${port}`);
});
