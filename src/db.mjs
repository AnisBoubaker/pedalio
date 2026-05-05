import { mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomBytes, pbkdf2Sync, timingSafeEqual } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';

const rootDir = dirname(dirname(fileURLToPath(import.meta.url)));
export const dataDir = join(rootDir, 'data');
export const dbPath = join(dataDir, 'pedalio.sqlite');

export function hashPassword(password, salt = randomBytes(16).toString('hex')) {
  const hash = pbkdf2Sync(password, salt, 120000, 32, 'sha256').toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password, storedHash) {
  const [salt, hash] = String(storedHash || '').split(':');
  if (!salt || !hash) return false;
  const candidate = hashPassword(password, salt).split(':')[1];
  const expected = Buffer.from(hash, 'hex');
  const actual = Buffer.from(candidate, 'hex');
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export function openDatabase({ reset = false } = {}) {
  mkdirSync(dataDir, { recursive: true });
  if (reset) {
    rmSync(dbPath, { force: true });
  }

  const db = new DatabaseSync(dbPath);
  db.exec('PRAGMA foreign_keys = ON');
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE COLLATE NOCASE,
      password_hash TEXT NOT NULL,
      display_name TEXT NOT NULL,
      phone TEXT,
      sector TEXT NOT NULL DEFAULT 'Centre',
      role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('member', 'admin')),
      status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended')),
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at INTEGER NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS bikes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      owner_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      size TEXT NOT NULL,
      condition TEXT NOT NULL,
      sector TEXT NOT NULL,
      description TEXT,
      equipment TEXT,
      pickup_location TEXT,
      pickup_instructions TEXT,
      status TEXT NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'available', 'maintenance', 'retired', 'suspended', 'borrowed')),
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS bike_photos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      bike_id INTEGER NOT NULL REFERENCES bikes(id) ON DELETE CASCADE,
      data_url TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS subscriptions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'expired', 'failed', 'cancelled')),
      starts_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      ends_at TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS borrowings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      bike_id INTEGER NOT NULL REFERENCES bikes(id) ON DELETE CASCADE,
      borrower_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      owner_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      status TEXT NOT NULL DEFAULT 'requested'
        CHECK (status IN ('requested', 'cancelled', 'active', 'completed')),
      requested_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      cancelled_at TEXT,
      activated_at TEXT,
      handover_confirmed_at TEXT,
      due_at TEXT,
      returned_at TEXT,
      return_condition TEXT,
      return_notes TEXT,
      extension_status TEXT NOT NULL DEFAULT 'none'
        CHECK (extension_status IN ('none', 'requested', 'accepted', 'refused')),
      extension_reason TEXT,
      extension_requested_at TEXT,
      extension_decided_at TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS incidents (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      bike_id INTEGER REFERENCES bikes(id) ON DELETE CASCADE,
      borrowing_id INTEGER REFERENCES borrowings(id) ON DELETE SET NULL,
      reporter_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      type TEXT NOT NULL CHECK (type IN ('bike', 'borrowing', 'return')),
      status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'resolved')),
      description TEXT NOT NULL,
      resolution_note TEXT,
      resolved_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
      resolved_at TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TRIGGER IF NOT EXISTS users_updated_at
    AFTER UPDATE ON users
    BEGIN
      UPDATE users SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
    END;

    CREATE TRIGGER IF NOT EXISTS bikes_updated_at
    AFTER UPDATE ON bikes
    BEGIN
      UPDATE bikes SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
    END;

    CREATE TRIGGER IF NOT EXISTS borrowings_updated_at
    AFTER UPDATE ON borrowings
    BEGIN
      UPDATE borrowings SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
    END;

    CREATE TRIGGER IF NOT EXISTS incidents_updated_at
    AFTER UPDATE ON incidents
    BEGIN
      UPDATE incidents SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
    END;
  `);
  ensureColumn(db, 'borrowings', 'returned_at', 'TEXT');
  ensureColumn(db, 'borrowings', 'return_condition', 'TEXT');
  ensureColumn(db, 'borrowings', 'return_notes', 'TEXT');
  ensureColumn(db, 'borrowings', 'extension_status', "TEXT NOT NULL DEFAULT 'none' CHECK (extension_status IN ('none', 'requested', 'accepted', 'refused'))");
  ensureColumn(db, 'borrowings', 'extension_reason', 'TEXT');
  ensureColumn(db, 'borrowings', 'extension_requested_at', 'TEXT');
  ensureColumn(db, 'borrowings', 'extension_decided_at', 'TEXT');
  seedAdmin(db);
  return db;
}

function ensureColumn(db, table, column, definition) {
  const columns = db.prepare(`PRAGMA table_info(${table})`).all();
  if (columns.some((entry) => entry.name === column)) return;
  db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
}

function seedAdmin(db) {
  const existingAdmin = db.prepare("SELECT id FROM users WHERE role = 'admin' LIMIT 1").get();
  if (existingAdmin) return;

  db.prepare(`
    INSERT INTO users (email, password_hash, display_name, sector, role, status)
    VALUES (?, ?, ?, ?, 'admin', 'active')
  `).run('admin@pedalio.local', hashPassword('Admin123!'), 'Administrateur Pedalio', 'Centre');
}

export function publicUser(row) {
  if (!row) return null;
  return {
    id: row.id,
    email: row.email,
    displayName: row.display_name,
    phone: row.role === 'admin' ? row.phone || '' : '',
    sector: row.sector,
    role: row.role,
    status: row.status,
    createdAt: row.created_at
  };
}

export function publicBike(row, photos = []) {
  if (!row) return null;
  return {
    id: row.id,
    ownerId: row.owner_id,
    ownerName: row.owner_name || '',
    name: row.name,
    type: row.type,
    size: row.size,
    condition: row.condition,
    sector: row.sector,
    description: row.description || '',
    equipment: row.equipment || '',
    pickupLocation: row.pickup_location || '',
    pickupInstructions: row.pickup_instructions || '',
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    photos: photos.slice(0, 2).map((photo) => ({
      id: photo.id,
      dataUrl: photo.data_url,
      createdAt: photo.created_at
    }))
  };
}

export function publicSubscription(row) {
  if (!row) return null;
  const endsAt = row.ends_at && row.status === 'active'
    ? new Date(new Date(row.ends_at).getTime() - 1000 * 60 * 60 * 24).toISOString()
    : row.ends_at;
  return {
    id: row.id,
    userId: row.user_id,
    status: row.status,
    startsAt: row.starts_at,
    endsAt,
    createdAt: row.created_at
  };
}

export function publicBorrowing(row) {
  if (!row) return null;
  return {
    id: row.id,
    bikeId: row.bike_id,
    bikeName: row.bike_name || '',
    borrowerId: row.borrower_id,
    borrowerName: row.borrower_name || '',
    ownerId: row.owner_id,
    ownerName: row.owner_name || '',
    status: row.status,
    requestedAt: row.requested_at,
    cancelledAt: row.cancelled_at || '',
    activatedAt: row.activated_at || '',
    handoverConfirmedAt: row.handover_confirmed_at || '',
    dueAt: row.due_at || '',
    returnedAt: row.returned_at || '',
    returnCondition: row.return_condition || '',
    returnNotes: row.return_notes || '',
    extensionStatus: row.extension_status || 'none',
    extensionReason: row.extension_reason || '',
    extensionRequestedAt: row.extension_requested_at || '',
    extensionDecidedAt: row.extension_decided_at || '',
    createdAt: row.created_at
  };
}

export function publicIncident(row) {
  if (!row) return null;
  return {
    id: row.id,
    bikeId: row.bike_id || null,
    bikeName: row.bike_name || '',
    borrowingId: row.borrowing_id || null,
    reporterId: row.reporter_id,
    reporterName: row.reporter_name || '',
    type: row.type,
    status: row.status,
    description: row.description,
    resolutionNote: row.resolution_note || '',
    resolvedBy: row.resolved_by || null,
    resolvedByName: row.resolved_by_name || '',
    resolvedAt: row.resolved_at || '',
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}
