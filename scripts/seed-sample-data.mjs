import { openDatabase, hashPassword } from '../src/db.mjs';

const db = openDatabase({ reset: true });
const password = 'Password123!';

function insertUser({ email, displayName, sector, role = 'member', status = 'active', phone = null }) {
  const result = db.prepare(`
    INSERT INTO users (email, password_hash, display_name, phone, sector, role, status)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(email, hashPassword(password), displayName, phone, sector, role, status);
  return Number(result.lastInsertRowid);
}

function insertBike({ ownerId, name, type, size, condition, sector, description, equipment, pickupLocation, pickupInstructions, status }) {
  const result = db.prepare(`
    INSERT INTO bikes (
      owner_id, name, type, size, condition, sector, description, equipment,
      pickup_location, pickup_instructions, status
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    ownerId,
    name,
    type,
    size,
    condition,
    sector,
    description,
    equipment,
    pickupLocation,
    pickupInstructions,
    status
  );
  return Number(result.lastInsertRowid);
}

function addPhoto(bikeId, label, color) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="620" viewBox="0 0 900 620">
    <rect width="900" height="620" fill="#f5f7f6"/>
    <rect x="62" y="58" width="776" height="504" rx="28" fill="${color}"/>
    <circle cx="290" cy="405" r="78" fill="none" stroke="#13241f" stroke-width="24"/>
    <circle cx="610" cy="405" r="78" fill="none" stroke="#13241f" stroke-width="24"/>
    <path d="M292 405 L395 245 L515 405 L610 405 L492 245 L395 245" fill="none" stroke="#13241f" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M492 245 L548 176 M395 245 L360 185 M336 185 H427" fill="none" stroke="#13241f" stroke-width="24" stroke-linecap="round"/>
    <text x="450" y="102" text-anchor="middle" font-family="Arial, sans-serif" font-size="48" font-weight="700" fill="#13241f">${label}</text>
  </svg>`;
  const dataUrl = `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
  db.prepare('INSERT INTO bike_photos (bike_id, data_url) VALUES (?, ?)').run(bikeId, dataUrl);
}

function insertSubscription(userId, status = 'active', days = 30) {
  db.prepare(`
    INSERT INTO subscriptions (user_id, status, ends_at)
    VALUES (?, ?, datetime('now', ?))
  `).run(userId, status, `${days} days`);
}

function insertBorrowing({
  bikeId,
  borrowerId,
  ownerId,
  status,
  dueDays = 7,
  handover = false,
  returned = false,
  returnCondition = null,
  returnNotes = null,
  extensionStatus = 'none',
  extensionReason = null
}) {
  const result = db.prepare(`
    INSERT INTO borrowings (
      bike_id, borrower_id, owner_id, status, activated_at, handover_confirmed_at,
      due_at, returned_at, return_condition, return_notes, extension_status,
      extension_reason, extension_requested_at, extension_decided_at
    )
    VALUES (
      ?, ?, ?, ?, 
      CASE WHEN ? THEN datetime('now', '-3 days') ELSE NULL END,
      CASE WHEN ? THEN datetime('now', '-3 days') ELSE NULL END,
      datetime('now', ?),
      CASE WHEN ? THEN datetime('now', '-1 days') ELSE NULL END,
      ?, ?, ?,
      CASE WHEN ? <> 'none' THEN ? ELSE NULL END,
      CASE WHEN ? <> 'none' THEN datetime('now', '-1 days') ELSE NULL END,
      CASE WHEN ? IN ('accepted', 'refused') THEN datetime('now', '-12 hours') ELSE NULL END
    )
  `).run(
    bikeId,
    borrowerId,
    ownerId,
    status,
    status !== 'requested' && status !== 'cancelled' ? 1 : 0,
    handover ? 1 : 0,
    `${dueDays} days`,
    returned ? 1 : 0,
    returnCondition,
    returnNotes,
    extensionStatus,
    extensionStatus,
    extensionReason,
    extensionStatus,
    extensionStatus
  );
  return Number(result.lastInsertRowid);
}

function insertIncident({ bikeId, borrowingId = null, reporterId, type, status = 'open', description, resolutionNote = null, resolvedBy = null }) {
  db.prepare(`
    INSERT INTO incidents (
      bike_id, borrowing_id, reporter_id, type, status, description,
      resolution_note, resolved_by, resolved_at
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, CASE WHEN ? IS NULL THEN NULL ELSE datetime('now', '-2 hours') END)
  `).run(bikeId, borrowingId, reporterId, type, status, description, resolutionNote, resolvedBy, resolvedBy);
}

const admin = db.prepare("SELECT id FROM users WHERE role = 'admin' LIMIT 1").get().id;
const alice = insertUser({
  email: 'alice.proprio@pedalio.local',
  displayName: 'Alice Tremblay',
  sector: 'Plateau',
  phone: '514-555-0101'
});
const malik = insertUser({
  email: 'malik.proprio@pedalio.local',
  displayName: 'Malik Benali',
  sector: 'Villeray',
  phone: '514-555-0102'
});
const camille = insertUser({
  email: 'camille.membre@pedalio.local',
  displayName: 'Camille Roy',
  sector: 'Centre',
  phone: '514-555-0103'
});
const nadia = insertUser({
  email: 'nadia.membre@pedalio.local',
  displayName: 'Nadia Lee',
  sector: 'Rosemont',
  phone: '514-555-0104'
});
const thomas = insertUser({
  email: 'thomas.suspendu@pedalio.local',
  displayName: 'Thomas Gagnon',
  sector: 'Verdun',
  status: 'suspended',
  phone: '514-555-0105'
});
const lea = insertUser({
  email: 'lea.inactive@pedalio.local',
  displayName: 'Lea Martel',
  sector: 'Outremont',
  status: 'suspended',
  phone: '514-555-0106'
});

insertSubscription(camille, 'active', 21);
insertSubscription(nadia, 'expired', -2);
insertSubscription(thomas, 'active', 14);

const riverside = insertBike({
  ownerId: alice,
  name: 'Riverside vert',
  type: 'Ville',
  size: 'M',
  condition: 'Bon',
  sector: 'Plateau',
  description: 'Velo confortable pour trajets urbains et pistes cyclables.',
  equipment: 'Cadenas, panier avant, lumieres',
  pickupLocation: 'Garage interieur pres de Mont-Royal',
  pickupInstructions: 'Recuperation sur rendez-vous. Retour au meme emplacement.',
  status: 'available'
});
addPhoto(riverside, 'Riverside vert', '#8fd3a8');

const cargo = insertBike({
  ownerId: alice,
  name: 'Cargo familial',
  type: 'Cargo',
  size: 'Taille unique',
  condition: 'Excellent',
  sector: 'Plateau',
  description: 'Cargo stable avec bac avant pour courses ou enfant.',
  equipment: 'Casque enfant, cadenas robuste',
  pickupLocation: 'Cour arriere, entree ruelle',
  pickupInstructions: 'Verifier les freins avant depart et replacer la housse au retour.',
  status: 'borrowed'
});
addPhoto(cargo, 'Cargo familial', '#f0b45d');

const gravel = insertBike({
  ownerId: malik,
  name: 'Gravel bleu',
  type: 'Gravel',
  size: 'L',
  condition: 'Excellent',
  sector: 'Villeray',
  description: 'Rapide et stable pour longues sorties.',
  equipment: 'Sacoche de cadre, pompe',
  pickupLocation: 'Local velo de l immeuble',
  pickupInstructions: 'Contacter Malik 15 minutes avant l arrivee.',
  status: 'available'
});
addPhoto(gravel, 'Gravel bleu', '#78a7d8');

const pliant = insertBike({
  ownerId: malik,
  name: 'Pliant compact',
  type: 'Pliant',
  size: 'Taille unique',
  condition: 'Correct',
  sector: 'Rosemont',
  description: 'Pratique pour petits trajets et transport en commun.',
  equipment: 'Cadenas cable',
  pickupLocation: 'Hall principal',
  pickupInstructions: 'Plier le velo avant de le rentrer dans le hall.',
  status: 'maintenance'
});
addPhoto(pliant, 'Pliant compact', '#b6bec8');

const route = insertBike({
  ownerId: alice,
  name: 'Route rouge',
  type: 'Route',
  size: 'S',
  condition: 'A reviser',
  sector: 'Verdun',
  description: 'Velo retire temporairement du partage.',
  equipment: 'Aucun',
  pickupLocation: 'Casiers du sous-sol',
  pickupInstructions: 'Non disponible pour le moment.',
  status: 'retired'
});
addPhoto(route, 'Route rouge', '#dc8074');

const empruntActif = insertBorrowing({
  bikeId: cargo,
  borrowerId: camille,
  ownerId: alice,
  status: 'active',
  dueDays: 4,
  handover: true,
  extensionStatus: 'requested',
  extensionReason: 'Besoin de deux jours supplementaires pour terminer le deplacement.'
});

insertBorrowing({
  bikeId: riverside,
  borrowerId: nadia,
  ownerId: alice,
  status: 'requested',
  dueDays: 7
});

insertBorrowing({
  bikeId: gravel,
  borrowerId: camille,
  ownerId: malik,
  status: 'completed',
  dueDays: -4,
  handover: true,
  returned: true,
  returnCondition: 'Conforme',
  returnNotes: 'Retour effectue au point convenu.',
  extensionStatus: 'accepted',
  extensionReason: 'Retour decale apres accord du proprietaire.'
});

insertIncident({
  bikeId: pliant,
  reporterId: camille,
  type: 'bike',
  description: 'La chaine saute lorsque le velo force en montee.'
});
insertIncident({
  bikeId: cargo,
  borrowingId: empruntActif,
  reporterId: alice,
  type: 'borrowing',
  description: 'Le cadenas n a pas ete replace dans le panier apres la remise.'
});
insertIncident({
  bikeId: gravel,
  reporterId: malik,
  type: 'return',
  status: 'resolved',
  description: 'Controle demande apres le dernier retour.',
  resolutionNote: 'Verification effectuee, aucun dommage constate.',
  resolvedBy: admin
});

console.log('Donnees locales ajoutees.');
console.log('');
console.log('Mot de passe pour tous les comptes ajoutes: Password123!');
console.log('');
console.log('Comptes disponibles:');
console.log('- admin@pedalio.local / Admin123!');
console.log('- alice.proprio@pedalio.local / Password123!');
console.log('- malik.proprio@pedalio.local / Password123!');
console.log('- camille.membre@pedalio.local / Password123!');
console.log('- nadia.membre@pedalio.local / Password123!');
console.log('- thomas.suspendu@pedalio.local / Password123!');
console.log('- lea.inactive@pedalio.local / Password123!');
