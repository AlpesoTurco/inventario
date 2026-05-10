const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Obtener todas
router.get('/', (req, res) => {
  db.query('SELECT * FROM herramientas', (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

// Crear herramienta
router.post('/', (req, res) => {
  const { nombre, descripcion } = req.body;

  db.query(
    'INSERT INTO herramientas (nombre, descripcion) VALUES (?,?)',
    [nombre, descripcion],
    (err) => {
      if (err) throw err;
      res.json({ mensaje: 'Herramienta creada' });
    }
  );
});

module.exports = router;