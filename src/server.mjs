import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import { randomBytes } from 'node:crypto';
import { hashPassword, openDatabase, publicBike, publicBorrowing, publicIncident, publicSubscription, publicUser, verifyPassword } from './db.mjs';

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
    sendJson(res, 403, { error: 'Votre compte est suspendu. Les emprunts et la publication de velos sont temporairement bloques.' });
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

function cleanDigits(value) {
  return String(value || '').replace(/\D/g, '');
}

function isValidCardNumber(value) {
  const digits = cleanDigits(value);
  if (digits.length < 12 || digits.length > 19) return false;
  let sum = 0;
  let shouldDouble = false;
  for (let index = digits.length - 1; index >= 0; index -= 1) {
    let digit = Number(digits[index]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

function isFutureExpiration(value) {
  const raw = String(value || '').trim();
  const match = raw.match(/^(\d{2})\s*\/\s*(\d{2}|\d{4})$/);
  if (!match) return false;
  const month = Number(match[1]);
  const year = Number(match[2].length === 2 ? `20${match[2]}` : match[2]);
  if (month < 1 || month > 12) return false;
  const now = new Date();
  const lastDayOfMonth = new Date(year, month, 0, 23, 59, 59, 999);
  return lastDayOfMonth > now;
}

function validatePaymentPayload(body) {
  const cardholderName = cleanText(body.cardholderName);
  const cardNumber = cleanDigits(body.cardNumber);
  const expiration = cleanText(body.expiration);
  const ccv = cleanDigits(body.ccv);
  const errors = {};
  if (!cardholderName) errors.cardholderName = 'Le nom sur la carte est obligatoire.';
  if (!isValidCardNumber(cardNumber)) errors.cardNumber = 'Le numero de carte est invalide.';
  if (!isFutureExpiration(expiration)) errors.expiration = 'La date d expiration doit etre dans le futur.';
  if (!/^\d{3,4}$/.test(ccv)) errors.ccv = 'Le code de securite est invalide.';
  return { errors };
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
    WHERE owner_id = ? AND status IN ('available', 'maintenance')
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

function subscriptionForUser(userId) {
  return db.prepare(`
    SELECT *
    FROM subscriptions
    WHERE user_id = ?
    ORDER BY created_at DESC, id DESC
    LIMIT 1
  `).get(userId);
}

function activeBorrowingForUser(userId) {
  return db.prepare(`
    SELECT id
    FROM borrowings
    WHERE borrower_id = ? AND status = 'active'
    LIMIT 1
  `).get(userId);
}

function borrowingById(id) {
  return db.prepare(`
    SELECT br.*,
           b.name AS bike_name,
           borrower.display_name AS borrower_name,
           owner.display_name AS owner_name
    FROM borrowings br
    JOIN bikes b ON b.id = br.bike_id
    JOIN users borrower ON borrower.id = br.borrower_id
    JOIN users owner ON owner.id = br.owner_id
    WHERE br.id = ?
  `).get(id);
}

function borrowingIdFromPath(pathname, suffix = '') {
  const pattern = suffix
    ? new RegExp(`^/api/borrowings/(\\d+)${suffix}$`)
    : /^\/api\/borrowings\/(\d+)$/;
  const match = pathname.match(pattern);
  return match ? Number(match[1]) : null;
}

function incidentIdFromPath(pathname, suffix = '') {
  const pattern = suffix
    ? new RegExp(`^/api/incidents/(\\d+)${suffix}$`)
    : /^\/api\/incidents\/(\d+)$/;
  const match = pathname.match(pattern);
  return match ? Number(match[1]) : null;
}

function userIdFromPath(pathname, suffix = '') {
  const pattern = suffix
    ? new RegExp(`^/api/admin/users/(\\d+)${suffix}$`)
    : /^\/api\/admin\/users\/(\d+)$/;
  const match = pathname.match(pattern);
  return match ? Number(match[1]) : null;
}

function incidentRowsForUser(user) {
  const baseSelect = `
    SELECT i.*,
           b.name AS bike_name,
           reporter.display_name AS reporter_name,
           resolver.display_name AS resolved_by_name
    FROM incidents i
    LEFT JOIN bikes b ON b.id = i.bike_id
    JOIN users reporter ON reporter.id = i.reporter_id
    LEFT JOIN users resolver ON resolver.id = i.resolved_by
  `;
  if (user.role === 'admin') {
    return db.prepare(`${baseSelect} ORDER BY i.status ASC, i.updated_at DESC, i.id DESC`).all();
  }
  return db.prepare(`
    ${baseSelect}
    LEFT JOIN borrowings br ON br.id = i.borrowing_id
    WHERE i.reporter_id = ?
       OR b.owner_id = ?
       OR br.borrower_id = ?
       OR br.owner_id = ?
    ORDER BY i.status ASC, i.updated_at DESC, i.id DESC
  `).all(user.id, user.id, user.id, user.id);
}

function incidentById(id) {
  return db.prepare(`
    SELECT i.*,
           b.name AS bike_name,
           reporter.display_name AS reporter_name,
           resolver.display_name AS resolved_by_name
    FROM incidents i
    LEFT JOIN bikes b ON b.id = i.bike_id
    JOIN users reporter ON reporter.id = i.reporter_id
    LEFT JOIN users resolver ON resolver.id = i.resolved_by
    WHERE i.id = ?
  `).get(id);
}

function ownerBike(userId, bikeId) {
  return db.prepare('SELECT * FROM bikes WHERE id = ? AND owner_id = ?').get(bikeId, userId);
}

function adminBikeRows() {
  return db.prepare(`
    SELECT b.*, u.display_name AS owner_name
    FROM bikes b
    JOIN users u ON u.id = b.owner_id
    ORDER BY b.updated_at DESC, b.id DESC
  `).all();
}

function adminBorrowingRows() {
  return db.prepare(`
    SELECT br.*,
           b.name AS bike_name,
           borrower.display_name AS borrower_name,
           owner.display_name AS owner_name
    FROM borrowings br
    JOIN bikes b ON b.id = br.bike_id
    JOIN users borrower ON borrower.id = br.borrower_id
    JOIN users owner ON owner.id = br.owner_id
    ORDER BY br.updated_at DESC, br.id DESC
  `).all();
}

function bikeIsComplete(bike) {
  return ['name', 'type', 'size', 'condition', 'sector', 'pickup_location']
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

  if (req.method === 'GET' && url.pathname === '/api/eligibility') {
    const user = requireUser(req, res);
    if (!user) return;
    return sendJson(res, 200, { eligibility: eligibilityForUser(user.id) });
  }

  if (req.method === 'GET' && url.pathname === '/api/subscription') {
    const user = requireUser(req, res);
    if (!user) return;
    return sendJson(res, 200, { subscription: publicSubscription(subscriptionForUser(user.id)) });
  }

  if (req.method === 'POST' && url.pathname === '/api/subscription/subscribe') {
    const user = requireActiveUser(req, res);
    if (!user) return;
    const body = await readJson(req);
    const { errors } = validatePaymentPayload(body);
    if (Object.keys(errors).length) return sendJson(res, 400, { errors });
    const refusedByInstitution = Math.random() < 0.05;
    const status = refusedByInstitution ? 'failed' : 'active';
    const endsAt = refusedByInstitution
      ? new Date().toISOString()
      : new Date(Date.now() + 1000 * 60 * 60 * 24 * 30).toISOString();
    if (!refusedByInstitution) {
      db.prepare("UPDATE subscriptions SET status = 'cancelled' WHERE user_id = ? AND status = 'active'").run(user.id);
    }
    const result = db.prepare(`
      INSERT INTO subscriptions (user_id, status, ends_at)
      VALUES (?, ?, ?)
    `).run(user.id, status, endsAt);
    const subscription = db.prepare('SELECT * FROM subscriptions WHERE id = ?').get(result.lastInsertRowid);
    return sendJson(res, refusedByInstitution ? 402 : 201, {
      subscription: publicSubscription(subscription),
      eligibility: eligibilityForUser(user.id),
      paymentReference: `PAY-${Date.now().toString(36).toUpperCase()}-${randomBytes(3).toString('hex').toUpperCase()}`,
      message: refusedByInstitution
        ? 'Votre paiement a été refusé par votre institution bancaire.'
        : 'Paiement autorise. Abonnement active.'
    });
  }

  if (req.method === 'POST' && url.pathname === '/api/subscription/expire') {
    const user = requireActiveUser(req, res);
    if (!user) return;
    const subscription = subscriptionForUser(user.id);
    if (!subscription || subscription.status !== 'active') {
      return sendJson(res, 409, { error: 'Aucun abonnement actif a expirer.' });
    }
    db.prepare("UPDATE subscriptions SET status = 'expired', ends_at = datetime('now', '-1 minute') WHERE id = ?").run(subscription.id);
    return sendJson(res, 200, {
      subscription: publicSubscription(subscriptionForUser(user.id)),
      eligibility: eligibilityForUser(user.id),
      message: 'Abonnement expire.'
    });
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
    const where = ["b.status = 'available'", 'b.owner_id <> ?'];
    const params = [user.id];
    for (const [field, value] of Object.entries(filters)) {
      if (!value) continue;
      const column = field === 'condition' ? 'type' : field;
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

  const reportCatalogBikeId = bikeIdFromPath(url.pathname.replace('/api/catalog', '/api/bikes'), '/report-problem');
  if (req.method === 'POST' && url.pathname.startsWith('/api/catalog/') && reportCatalogBikeId) {
    const user = requireActiveUser(req, res);
    if (!user) return;
    const body = await readJson(req);
    const description = cleanText(body.description);
    if (!description) return sendJson(res, 400, { errors: { description: 'La description est obligatoire.' } });
    const bike = db.prepare('SELECT * FROM bikes WHERE id = ?').get(reportCatalogBikeId);
    if (!bike) return sendJson(res, 404, { error: 'Velo introuvable.' });
    if (bike.owner_id === user.id) return sendJson(res, 409, { error: 'Utilisez votre espace velo pour modifier ou retirer votre propre velo.' });
    const result = db.prepare(`
      INSERT INTO incidents (bike_id, reporter_id, type, description)
      VALUES (?, ?, 'borrowing', ?)
    `).run(bike.id, user.id, description);
    return sendJson(res, 201, {
      incident: publicIncident(incidentById(result.lastInsertRowid)),
      message: 'Signalement transmis.'
    });
  }

  const requestBorrowBikeId = bikeIdFromPath(url.pathname.replace('/api/catalog', '/api/bikes'), '/request-borrow');
  if (req.method === 'POST' && url.pathname.startsWith('/api/catalog/') && requestBorrowBikeId) {
    const user = requireActiveUser(req, res);
    if (!user) return;
    const bike = db.prepare('SELECT * FROM bikes WHERE id = ?').get(requestBorrowBikeId);
    if (!bike) return sendJson(res, 404, { error: 'Velo introuvable.' });
    if (bike.status !== 'available') return sendJson(res, 409, { error: 'Ce velo n est plus disponible.' });
    if (bike.owner_id === user.id) return sendJson(res, 409, { error: 'Vous ne pouvez pas demander l emprunt de votre propre velo.' });
    if (activeBorrowingForUser(user.id)) return sendJson(res, 409, { error: 'Vous avez deja un emprunt actif.' });
    const existingRequest = db.prepare(`
      SELECT id
      FROM borrowings
      WHERE bike_id = ? AND borrower_id = ? AND status = 'requested'
      LIMIT 1
    `).get(bike.id, user.id);
    if (existingRequest) return sendJson(res, 409, { error: 'Une demande est deja en attente pour ce velo.' });
    const eligibility = eligibilityForUser(user.id);
    if (!eligibility.canBorrow) return sendJson(res, 403, { error: eligibility.reason, eligibility });
    const result = db.prepare(`
      INSERT INTO borrowings (bike_id, borrower_id, owner_id, due_at)
      VALUES (?, ?, ?, datetime('now', '+7 days'))
    `).run(bike.id, user.id, bike.owner_id);
    const borrowing = borrowingById(result.lastInsertRowid);
    return sendJson(res, 201, {
      borrowing: publicBorrowing(borrowing),
      message: 'Demande d emprunt creee.'
    });
  }

  if (req.method === 'GET' && url.pathname === '/api/borrowings') {
    const user = requireUser(req, res);
    if (!user) return;
    const rows = db.prepare(`
      SELECT br.*,
             b.name AS bike_name,
             borrower.display_name AS borrower_name,
             owner.display_name AS owner_name
      FROM borrowings br
      JOIN bikes b ON b.id = br.bike_id
      JOIN users borrower ON borrower.id = br.borrower_id
      JOIN users owner ON owner.id = br.owner_id
      WHERE br.borrower_id = ? OR br.owner_id = ?
      ORDER BY br.updated_at DESC, br.id DESC
    `).all(user.id, user.id);
    return sendJson(res, 200, { borrowings: rows.map(publicBorrowing) });
  }

  const cancelBorrowingId = borrowingIdFromPath(url.pathname, '/cancel');
  if (req.method === 'POST' && cancelBorrowingId) {
    const user = requireActiveUser(req, res);
    if (!user) return;
    const borrowing = borrowingById(cancelBorrowingId);
    if (!borrowing) return sendJson(res, 404, { error: 'Demande introuvable.' });
    if (borrowing.borrower_id !== user.id) return sendJson(res, 403, { error: 'Seul le demandeur peut annuler cette demande.' });
    if (borrowing.status !== 'requested') return sendJson(res, 409, { error: 'Seule une demande non active peut etre annulee.' });
    db.prepare("UPDATE borrowings SET status = 'cancelled', cancelled_at = CURRENT_TIMESTAMP WHERE id = ?").run(cancelBorrowingId);
    return sendJson(res, 200, { borrowing: publicBorrowing(borrowingById(cancelBorrowingId)), message: 'Demande annulee.' });
  }

  const activateBorrowingId = borrowingIdFromPath(url.pathname, '/activate');
  if (req.method === 'POST' && activateBorrowingId) {
    const user = requireActiveUser(req, res);
    if (!user) return;
    const borrowing = borrowingById(activateBorrowingId);
    if (!borrowing) return sendJson(res, 404, { error: 'Demande introuvable.' });
    if (borrowing.owner_id !== user.id && user.role !== 'admin') return sendJson(res, 403, { error: 'Seul le proprietaire ou un administrateur peut activer cette demande.' });
    if (borrowing.status !== 'requested') return sendJson(res, 409, { error: 'Seule une demande en attente peut etre activee.' });
    const bike = db.prepare('SELECT * FROM bikes WHERE id = ?').get(borrowing.bike_id);
    if (!bike || bike.status !== 'available') return sendJson(res, 409, { error: 'Ce velo n est plus disponible.' });
    if (activeBorrowingForUser(borrowing.borrower_id)) return sendJson(res, 409, { error: 'Cet emprunteur a deja un emprunt actif.' });
    db.exec('BEGIN');
    try {
      db.prepare("UPDATE borrowings SET status = 'active', activated_at = CURRENT_TIMESTAMP WHERE id = ?").run(activateBorrowingId);
      db.prepare("UPDATE bikes SET status = 'borrowed' WHERE id = ?").run(borrowing.bike_id);
      db.exec('COMMIT');
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
    return sendJson(res, 200, { borrowing: publicBorrowing(borrowingById(activateBorrowingId)), message: 'Emprunt active.' });
  }

  const handoverBorrowingId = borrowingIdFromPath(url.pathname, '/confirm-handover');
  if (req.method === 'POST' && handoverBorrowingId) {
    const user = requireActiveUser(req, res);
    if (!user) return;
    const borrowing = borrowingById(handoverBorrowingId);
    if (!borrowing) return sendJson(res, 404, { error: 'Emprunt introuvable.' });
    if (borrowing.borrower_id !== user.id) return sendJson(res, 403, { error: 'Seul l emprunteur peut confirmer la remise.' });
    if (borrowing.status !== 'active') return sendJson(res, 409, { error: 'La remise ne peut etre confirmee que pour un emprunt actif.' });
    db.prepare('UPDATE borrowings SET handover_confirmed_at = CURRENT_TIMESTAMP WHERE id = ?').run(handoverBorrowingId);
    return sendJson(res, 200, { borrowing: publicBorrowing(borrowingById(handoverBorrowingId)), message: 'Remise du velo confirmee.' });
  }

  const extensionBorrowingId = borrowingIdFromPath(url.pathname, '/request-extension');
  if (req.method === 'POST' && extensionBorrowingId) {
    const user = requireActiveUser(req, res);
    if (!user) return;
    const borrowing = borrowingById(extensionBorrowingId);
    if (!borrowing) return sendJson(res, 404, { error: 'Emprunt introuvable.' });
    if (borrowing.borrower_id !== user.id) return sendJson(res, 403, { error: 'Seul l emprunteur peut demander une prolongation.' });
    if (borrowing.status !== 'active') return sendJson(res, 409, { error: 'La prolongation est disponible uniquement pour un emprunt actif.' });
    if (borrowing.extension_status === 'requested') return sendJson(res, 409, { error: 'Une demande de prolongation est deja en attente.' });
    const body = await readJson(req);
    const reason = cleanText(body.reason) || 'Prolongation souhaitee.';
    db.prepare(`
      UPDATE borrowings
      SET extension_status = 'requested',
          extension_reason = ?,
          extension_requested_at = CURRENT_TIMESTAMP,
          extension_decided_at = NULL
      WHERE id = ?
    `).run(reason, extensionBorrowingId);
    return sendJson(res, 200, { borrowing: publicBorrowing(borrowingById(extensionBorrowingId)), message: 'Demande de prolongation envoyee.' });
  }

  const extensionDecisionBorrowingId = borrowingIdFromPath(url.pathname, '/extension-decision');
  if (req.method === 'POST' && extensionDecisionBorrowingId) {
    const user = requireActiveUser(req, res);
    if (!user) return;
    const borrowing = borrowingById(extensionDecisionBorrowingId);
    if (!borrowing) return sendJson(res, 404, { error: 'Emprunt introuvable.' });
    if (borrowing.owner_id !== user.id && user.role !== 'admin') return sendJson(res, 403, { error: 'Seul le proprietaire ou un administrateur peut repondre.' });
    if (borrowing.status !== 'active' || borrowing.extension_status !== 'requested') {
      return sendJson(res, 409, { error: 'Aucune demande de prolongation active pour cet emprunt.' });
    }
    const body = await readJson(req);
    const decision = cleanText(body.decision);
    if (!['accepted', 'refused'].includes(decision)) return sendJson(res, 400, { error: 'Decision invalide.' });
    const dueUpdate = decision === 'accepted' ? ", due_at = datetime(due_at, '+2 days')" : '';
    db.prepare(`
      UPDATE borrowings
      SET extension_status = ?,
          extension_decided_at = CURRENT_TIMESTAMP
          ${dueUpdate}
      WHERE id = ?
    `).run(decision, extensionDecisionBorrowingId);
    return sendJson(res, 200, {
      borrowing: publicBorrowing(borrowingById(extensionDecisionBorrowingId)),
      message: decision === 'accepted' ? 'Prolongation acceptee.' : 'Prolongation refusee.'
    });
  }

  const returnBorrowingId = borrowingIdFromPath(url.pathname, '/return');
  if (req.method === 'POST' && returnBorrowingId) {
    const user = requireActiveUser(req, res);
    if (!user) return;
    const borrowing = borrowingById(returnBorrowingId);
    if (!borrowing) return sendJson(res, 404, { error: 'Emprunt introuvable.' });
    if (borrowing.borrower_id !== user.id && borrowing.owner_id !== user.id) return sendJson(res, 403, { error: 'Seuls les participants peuvent enregistrer le retour.' });
    if (borrowing.status !== 'active') return sendJson(res, 409, { error: 'Seul un emprunt actif peut etre restitue.' });
    const body = await readJson(req);
    const returnCondition = cleanText(body.returnCondition);
    const returnNotes = cleanText(body.returnNotes);
    const incidentDescription = cleanText(body.incidentDescription);
    if (!returnCondition) return sendJson(res, 400, { errors: { returnCondition: 'L etat du velo au retour est obligatoire.' } });
    db.exec('BEGIN');
    try {
      db.prepare(`
        UPDATE borrowings
        SET status = 'completed',
            returned_at = CURRENT_TIMESTAMP,
            return_condition = ?,
            return_notes = ?
        WHERE id = ?
      `).run(returnCondition, returnNotes || null, returnBorrowingId);
      db.prepare("UPDATE bikes SET status = ? WHERE id = ?")
        .run('available', borrowing.bike_id);
      if (incidentDescription) {
        db.prepare(`
          INSERT INTO incidents (bike_id, borrowing_id, reporter_id, type, description)
          VALUES (?, ?, ?, 'return', ?)
        `).run(borrowing.bike_id, returnBorrowingId, user.id, incidentDescription);
      }
      db.exec('COMMIT');
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
    return sendJson(res, 200, {
      borrowing: publicBorrowing(borrowingById(returnBorrowingId)),
      message: incidentDescription ? 'Retour enregistre avec incident ouvert.' : 'Retour enregistre.'
    });
  }

  const reportBorrowingId = borrowingIdFromPath(url.pathname, '/report-incident');
  if (req.method === 'POST' && reportBorrowingId) {
    const user = requireActiveUser(req, res);
    if (!user) return;
    const borrowing = borrowingById(reportBorrowingId);
    if (!borrowing) return sendJson(res, 404, { error: 'Emprunt introuvable.' });
    if (borrowing.borrower_id !== user.id && borrowing.owner_id !== user.id) return sendJson(res, 403, { error: 'Seuls les participants peuvent signaler un incident.' });
    const body = await readJson(req);
    const description = cleanText(body.description);
    if (!description) return sendJson(res, 400, { errors: { description: 'La description est obligatoire.' } });
    const result = db.prepare(`
      INSERT INTO incidents (bike_id, borrowing_id, reporter_id, type, description)
      VALUES (?, ?, ?, 'borrowing', ?)
    `).run(borrowing.bike_id, reportBorrowingId, user.id, description);
    return sendJson(res, 201, {
      incident: publicIncident(incidentById(result.lastInsertRowid)),
      message: 'Incident signale.'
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

  if (req.method === 'GET' && url.pathname === '/api/incidents') {
    const user = requireUser(req, res);
    if (!user) return;
    return sendJson(res, 200, { incidents: incidentRowsForUser(user).map(publicIncident) });
  }

  const resolveIncidentId = incidentIdFromPath(url.pathname, '/resolve');
  if (req.method === 'POST' && resolveIncidentId) {
    const admin = requireAdmin(req, res);
    if (!admin) return;
    const incident = incidentById(resolveIncidentId);
    if (!incident) return sendJson(res, 404, { error: 'Incident introuvable.' });
    if (incident.status === 'resolved') return sendJson(res, 409, { error: 'Cet incident est deja resolu.' });
    const body = await readJson(req);
    const resolutionNote = cleanText(body.resolutionNote);
    const suspendBike = Boolean(body.suspendBike);
    if (!resolutionNote) return sendJson(res, 400, { errors: { resolutionNote: 'La note de resolution est obligatoire.' } });
    db.exec('BEGIN');
    try {
      db.prepare(`
        UPDATE incidents
        SET status = 'resolved',
            resolution_note = ?,
            resolved_by = ?,
            resolved_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `).run(resolutionNote, admin.id, resolveIncidentId);
      if (suspendBike && incident.bike_id) {
        db.prepare("UPDATE bikes SET status = 'suspended' WHERE id = ? AND status <> 'borrowed'").run(incident.bike_id);
      }
      db.exec('COMMIT');
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
    return sendJson(res, 200, {
      incident: publicIncident(incidentById(resolveIncidentId)),
      message: suspendBike ? 'Incident resolu et velo suspendu.' : 'Incident resolu.'
    });
  }

  if (req.method === 'GET' && url.pathname === '/api/admin/dashboard') {
    const admin = requireAdmin(req, res);
    if (!admin) return;
    const counts = {
      users: db.prepare('SELECT COUNT(*) AS count FROM users').get().count,
      suspendedUsers: db.prepare("SELECT COUNT(*) AS count FROM users WHERE status = 'suspended'").get().count,
      bikes: db.prepare('SELECT COUNT(*) AS count FROM bikes').get().count,
      availableBikes: db.prepare("SELECT COUNT(*) AS count FROM bikes WHERE status <> 'retired'").get().count,
      activeBorrowings: db.prepare("SELECT COUNT(*) AS count FROM borrowings WHERE status = 'active'").get().count,
      openIncidents: db.prepare("SELECT COUNT(*) AS count FROM incidents WHERE status = 'open'").get().count
    };
    return sendJson(res, 200, { counts });
  }

  if (req.method === 'GET' && url.pathname === '/api/admin/users') {
    const admin = requireAdmin(req, res);
    if (!admin) return;
    const role = cleanText(url.searchParams.get('role'));
    const status = cleanText(url.searchParams.get('status'));
    const query = cleanText(url.searchParams.get('q')).toLowerCase();
    const where = [];
    const params = [];
    if (role) {
      where.push('role = ?');
      params.push(role);
    }
    if (status && role) {
      where.push('status = ?');
      params.push(status);
    }
    if (query) {
      where.push('(LOWER(display_name) LIKE ? OR LOWER(email) LIKE ?)');
      params.push(`%${query}%`, `%${query}%`);
    }
    const users = db.prepare(`
      SELECT id, email, display_name, phone, sector, role, status, created_at
      FROM users
      ${where.length ? `WHERE ${where.join(' AND ')}` : ''}
      ORDER BY role DESC, display_name COLLATE NOCASE
    `).all(...params).map(publicUser);
    return sendJson(res, 200, { users });
  }

  const suspendUserId = userIdFromPath(url.pathname, '/suspend');
  if (req.method === 'POST' && suspendUserId) {
    const admin = requireAdmin(req, res);
    if (!admin) return;
    if (suspendUserId === admin.id) return sendJson(res, 409, { error: 'Votre propre compte administrateur ne peut pas etre suspendu.' });
    const body = await readJson(req);
    const reason = cleanText(body.reason);
    if (!reason) return sendJson(res, 400, { errors: { reason: 'La raison est obligatoire.' } });
    const target = db.prepare('SELECT * FROM users WHERE id = ?').get(suspendUserId);
    if (!target) return sendJson(res, 404, { error: 'Utilisateur introuvable.' });
    db.prepare("UPDATE users SET status = 'suspended' WHERE id = ?").run(suspendUserId);
    db.prepare("UPDATE bikes SET status = 'suspended' WHERE owner_id = ? AND status = 'available'").run(suspendUserId);
    return sendJson(res, 200, { user: publicUser(db.prepare('SELECT * FROM users WHERE id = ?').get(suspendUserId)), message: `Compte suspendu. ${reason}` });
  }

  const reactivateUserId = userIdFromPath(url.pathname, '/reactivate');
  if (req.method === 'POST' && reactivateUserId) {
    const admin = requireAdmin(req, res);
    if (!admin) return;
    const target = db.prepare('SELECT * FROM users WHERE id = ?').get(reactivateUserId);
    if (!target) return sendJson(res, 404, { error: 'Utilisateur introuvable.' });
    db.prepare("UPDATE users SET status = 'active' WHERE id = ?").run(reactivateUserId);
    return sendJson(res, 200, { user: publicUser(db.prepare('SELECT * FROM users WHERE id = ?').get(reactivateUserId)), message: 'Compte reactive.' });
  }

  if (req.method === 'GET' && url.pathname === '/api/admin/bikes') {
    const admin = requireAdmin(req, res);
    if (!admin) return;
    return sendJson(res, 200, { bikes: adminBikeRows().map((bike) => bikeWithPhotos(bike)) });
  }

  if (req.method === 'GET' && url.pathname === '/api/admin/borrowings') {
    const admin = requireAdmin(req, res);
    if (!admin) return;
    return sendJson(res, 200, { borrowings: adminBorrowingRows().map(publicBorrowing) });
  }

  const forceCloseBorrowingId = borrowingIdFromPath(url.pathname.replace('/api/admin', '/api'), '/force-close');
  if (req.method === 'POST' && url.pathname.startsWith('/api/admin/borrowings/') && forceCloseBorrowingId) {
    const admin = requireAdmin(req, res);
    if (!admin) return;
    const borrowing = borrowingById(forceCloseBorrowingId);
    if (!borrowing) return sendJson(res, 404, { error: 'Emprunt introuvable.' });
    if (borrowing.status !== 'active') return sendJson(res, 409, { error: 'Seul un emprunt actif peut etre cloture manuellement.' });
    const body = await readJson(req);
    const reason = cleanText(body.reason);
    const bikeStatus = cleanText(body.bikeStatus) || 'available';
    if (!reason) return sendJson(res, 400, { errors: { reason: 'La raison est obligatoire.' } });
    if (!['available', 'maintenance', 'suspended'].includes(bikeStatus)) return sendJson(res, 400, { error: 'Statut velo invalide.' });
    db.exec('BEGIN');
    try {
      db.prepare(`
        UPDATE borrowings
        SET status = 'completed',
            returned_at = CURRENT_TIMESTAMP,
            return_condition = 'Cloture administrative',
            return_notes = ?
        WHERE id = ?
      `).run(reason, forceCloseBorrowingId);
      db.prepare('UPDATE bikes SET status = ? WHERE id = ?').run(bikeStatus === 'suspended' ? 'suspended' : 'maintenance', borrowing.bike_id);
      db.exec('COMMIT');
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
    return sendJson(res, 200, { borrowing: publicBorrowing(borrowingById(forceCloseBorrowingId)), message: 'Emprunt cloture.' });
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
