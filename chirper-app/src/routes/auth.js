const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../db');

const router = express.Router();

const usernameValido = (u) => typeof u === 'string' && /^[a-zA-Z0-9_]{3,30}$/.test(u);
const passwordValida = (p) => typeof p === 'string' && p.length >= 6 && p.length <= 72;

// Registro
router.post('/register', async (req, res) => {
  const { username, password } = req.body || {};

  if (!usernameValido(username)) {
    return res.status(400).json({ error: 'Usuario de 3 a 30 caracteres (letras, números y _)' });
  }
  if (!passwordValida(password)) {
    return res.status(400).json({ error: 'La contraseña debe tener al menos 6 caracteres' });
  }

  const [existe] = await db.query('SELECT id FROM users WHERE username = ?', [username]);
  if (existe.length > 0) {
    return res.status(409).json({ error: 'Ese usuario ya existe' });
  }

  const hash = await bcrypt.hash(password, 10);
  const [result] = await db.query(
    'INSERT INTO users (username, password_hash) VALUES (?, ?)',
    [username, hash]
  );

  req.session.userId = result.insertId;
  req.session.username = username;
  res.status(201).json({ id: result.insertId, username });
});

// Login
router.post('/login', async (req, res) => {
  const { username, password } = req.body || {};
  if (typeof username !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ error: 'Usuario y contraseña son obligatorios' });
  }

  const [rows] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
  const user = rows[0];
  const ok = user && (await bcrypt.compare(password, user.password_hash));

  // Mismo mensaje en ambos casos, para no revelar si el usuario existe
  if (!ok) {
    return res.status(401).json({ error: 'Usuario o contraseña incorrectos' });
  }

  req.session.userId = user.id;
  req.session.username = user.username;
  res.json({ id: user.id, username: user.username });
});

// Logout
router.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.status(204).send();
  });
});

// Quién soy
router.get('/me', (req, res) => {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'No hay sesión' });
  }
  res.json({ id: req.session.userId, username: req.session.username });
});

module.exports = router;