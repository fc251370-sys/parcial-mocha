const express = require('express');
const session = require('express-session');
const path = require('path');

const authRoutes = require('./routes/auth');
const chirpRoutes = require('./routes/chirps');

const app = express();

app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'cambia-esto-por-algo-largo-y-secreto',
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: 'lax', maxAge: 1000 * 60 * 60 * 24 }, // 1 día
  })
);

// SOLO PARA PRUEBAS: permite simular el login con la cabecera x-test-user.
// Solo funciona si la petición viene de tu propia computadora (localhost).
app.use((req, res, next) => {
  const ip = req.socket.remoteAddress;
  const esLocal = ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(ip);
  const id = Number(req.headers['x-test-user']);

  if (esLocal && id) {
    req.session.userId = id;
    req.session.username = 'test-user-' + id;
  }
  next();
});

app.use(express.static(path.join(__dirname, '..', 'public')));

app.use('/api/auth', authRoutes);
app.use('/api/chirps', chirpRoutes);

// Errores inesperados (por ejemplo MySQL apagado)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

module.exports = app;