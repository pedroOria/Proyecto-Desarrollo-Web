// server/middleware/apiKey.js
// Middleware de autorización: exige la cabecera X-API-Key con la clave correcta.

const crypto = require('crypto');

function apiKey(req, res, next) {
  const esperada = process.env.API_KEY;

  // Si el servidor no tiene clave configurada, se bloquea todo por seguridad
  if (!esperada) {
    console.error('Falta la variable API_KEY en el archivo .env');
    return res.status(500).json({ error: 'Servidor mal configurado' });
  }

  const recibida = req.get('x-api-key') || '';
  const a = Buffer.from(recibida);
  const b = Buffer.from(esperada);

  // Comparación en tiempo constante (evita adivinar la clave midiendo tiempos)
  const valida = a.length === b.length && crypto.timingSafeEqual(a, b);

  if (!valida) {
    return res.status(401).json({ error: 'No autorizado' });
  }

  next(); // la clave es correcta: continúa hacia la ruta
}

module.exports = apiKey;