import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import { randomBytes } from 'node:crypto';
import { hashPassword, openDatabase, publicUser, verifyPassword } from './db.mjs';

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

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

function cleanText(value) {
  return String(value || '').trim().replace(/\s+/g, ' ');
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
