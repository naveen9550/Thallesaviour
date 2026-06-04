const path = require('path');
const fs = require('fs');
const sqlite3 = require('sqlite3').verbose();

const DB_PATH = path.join(__dirname, 'thallesaviour.db');

let db;

function generateId() {
  return 'id_' + Date.now() + '_' + Math.random().toString(36).slice(2, 10);
}

function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) return reject(err);
      resolve(this);
    });
  });
}

function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) return reject(err);
      resolve(row);
    });
  });
}

function initTables() {
  // JSON fields are stored as TEXT (SQLite can store JSON as TEXT).
  return Promise.all([
    run(`CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      phone TEXT UNIQUE NOT NULL,
      role TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      lastLogin TEXT NOT NULL
    )`),

    run(`CREATE TABLE IF NOT EXISTS donors (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL UNIQUE,
      data TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      FOREIGN KEY(userId) REFERENCES users(id)
    )`),

    run(`CREATE TABLE IF NOT EXISTS patients (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL UNIQUE,
      data TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      FOREIGN KEY(userId) REFERENCES users(id)
    )`),

    run(`CREATE TABLE IF NOT EXISTS volunteers (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL UNIQUE,
      data TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      FOREIGN KEY(userId) REFERENCES users(id)
    )`),

    run(`CREATE TABLE IF NOT EXISTS ngos (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL UNIQUE,
      data TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL,
      FOREIGN KEY(userId) REFERENCES users(id)
    )`)
  ]);
}

async function initDb() {
  if (!db) {
    // Ensure folder exists
    fs.mkdirSync(__dirname, { recursive: true });
    db = new sqlite3.Database(DB_PATH);
  }
  await initTables();
}

async function upsertUserFromOtp(phone, role) {
  // get by phone
  const existing = await get('SELECT * FROM users WHERE phone = ?', [phone]);
  const now = new Date().toISOString();
  if (existing) {
    await run('UPDATE users SET role = ?, lastLogin = ? WHERE id = ?', [role, now, existing.id]);
    return { id: existing.id, phone: existing.phone, role, createdAt: existing.createdAt, lastLogin: now };
  }

  const user = {
    id: generateId(),
    phone,
    role,
    createdAt: now,
    lastLogin: now
  };

  await run('INSERT INTO users (id, phone, role, createdAt, lastLogin) VALUES (?, ?, ?, ?, ?)', [
    user.id,
    user.phone,
    user.role,
    user.createdAt,
    user.lastLogin
  ]);

  return user;
}

async function getUserByPhone(phone) {
  return get('SELECT * FROM users WHERE phone = ?', [phone]);
}

async function getUserById(id) {
  return get('SELECT * FROM users WHERE id = ?', [id]);
}

async function upsertJsonEntity(table, entityKeyId, entityKeyUserId, userId, payload, providedId) {
  const existing = await get(`SELECT * FROM ${table} WHERE userId = ?`, [userId]);
  const now = new Date().toISOString();
  const dataText = JSON.stringify(payload || {});

  if (existing) {
    const id = providedId || existing.id;
    await run(`UPDATE ${table} SET data = ?, updatedAt = ? WHERE id = ?`, [dataText, now, id]);
    return { id, userId, data: payload, createdAt: existing.createdAt, updatedAt: now };
  }

  const id = providedId || generateId();
  const createdAt = now;
  await run(
    `INSERT INTO ${table} (id, userId, data, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?)`,
    [id, userId, dataText, createdAt, now]
  );
  return { id, userId, data: payload, createdAt, updatedAt: now };
}

// Donors
async function getDonorByUserId(userId) {
  const row = await get('SELECT * FROM donors WHERE userId = ?', [userId]);
  if (!row) return null;
  return { id: row.id, userId: row.userId, ...JSON.parse(row.data) };
}

async function upsertDonor(body) {
  const { userId, donorId, ...rest } = body || {};
  if (!userId) throw new Error('userId required');
  const res = await upsertJsonEntity('donors', 'id', 'userId', userId, rest, donorId);
  // Frontend expects donor object includes id + flattened fields
  return { id: res.id, userId, ...rest };
}

// Patients
async function getPatientByUserId(userId) {
  const row = await get('SELECT * FROM patients WHERE userId = ?', [userId]);
  if (!row) return null;
  return { id: row.id, userId: row.userId, ...JSON.parse(row.data) };
}

async function upsertPatient(body) {
  const { userId, patientId, ...rest } = body || {};
  if (!userId) throw new Error('userId required');
  const res = await upsertJsonEntity('patients', 'id', 'userId', userId, rest, patientId);
  return { id: res.id, userId, ...rest };
}

// Volunteers
async function getVolunteerByUserId(userId) {
  const row = await get('SELECT * FROM volunteers WHERE userId = ?', [userId]);
  if (!row) return null;
  return { id: row.id, userId: row.userId, ...JSON.parse(row.data) };
}

async function upsertVolunteer(body) {
  const { userId, volunteerId, ...rest } = body || {};
  if (!userId) throw new Error('userId required');
  const res = await upsertJsonEntity('volunteers', 'id', 'userId', userId, rest, volunteerId);
  return { id: res.id, userId, ...rest };
}

// NGOs
async function getNgoByUserId(userId) {
  const row = await get('SELECT * FROM ngos WHERE userId = ?', [userId]);
  if (!row) return null;
  return { id: row.id, userId: row.userId, ...JSON.parse(row.data) };
}

async function upsertNgo(body) {
  const { userId, ngoId, ...rest } = body || {};
  if (!userId) throw new Error('userId required');
  const res = await upsertJsonEntity('ngos', 'id', 'userId', userId, rest, ngoId);
  return { id: res.id, userId, ...rest };
}

module.exports = {
  initDb,
  upsertUserFromOtp,
  getUserById,
  getUserByPhone,
  getCurrentUserByPhone: async (phone) => getUserByPhone(phone),

  getDonorByUserId,
  upsertDonor,

  getPatientByUserId,
  upsertPatient,

  getVolunteerByUserId,
  upsertVolunteer,

  getNgoByUserId,
  upsertNgo
};

