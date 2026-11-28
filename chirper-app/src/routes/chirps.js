const express = require('express');
const db = require('../db');
const requireAuth = require('../middleware/requireAuth');

const router = express.Router();

const textoValido = (t) => typeof t === 'string' && t.trim().length > 0 && t.length <= 280;

// Leer todos (público)
router.get('/', async (req, res) => {
  const [rows] = await db.query(
    `SELECT c.id, c.text, c.created_at, c.user_id, u.username
     FROM chirps c
     JOIN users u ON u.id = c.user_id
     ORDER BY c.id DESC`
  );
  res.json(rows);
});

// Crear (solo con sesión)
router.post('/', requireAuth, async (req, res) => {
  const { text } = req.body || {};
  if (!textoValido(text)) {
    return res.status(400).json({ error: 'El texto es obligatorio (máx. 280 caracteres)' });
  }

  const [result] = await db.query(
    'INSERT INTO chirps (user_id, text) VALUES (?, ?)',
    [req.session.userId, text.trim()]
  );
  res.status(201).json({ id: result.insertId, text: text.trim() });
});

// Editar (solo el dueño)
router.put('/:id', requireAuth, async (req, res) => {
  const { text } = req.body || {};
  if (!textoValido(text)) {
    return res.status(400).json({ error: 'El texto es obligatorio (máx. 280 caracteres)' });
  }

  const [rows] = await db.query('SELECT user_id FROM chirps WHERE id = ?', [req.params.id]);
  if (rows.length === 0) return res.status(404).json({ error: 'Chirp no encontrado' });
  if (rows[0].user_id !== req.session.userId) {
    return res.status(403).json({ error: 'No puedes editar chirps de otros' });
  }

  await db.query('UPDATE chirps SET text = ? WHERE id = ?', [text.trim(), req.params.id]);
  res.json({ id: Number(req.params.id), text: text.trim() });
});

// Borrar (solo el dueño)
router.delete('/:id', requireAuth, async (req, res) => {
  const [rows] = await db.query('SELECT user_id FROM chirps WHERE id = ?', [req.params.id]);
  if (rows.length === 0) return res.status(404).json({ error: 'Chirp no encontrado' });
  if (rows[0].user_id !== req.session.userId) {
    return res.status(403).json({ error: 'No puedes borrar chirps de otros' });
  }

  await db.query('DELETE FROM chirps WHERE id = ?', [req.params.id]);
  res.status(204).send();
});

module.exports = router;