const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.post('/', (req, res) => {
  const { tipo, descripcion } = req.body;

  db.query(
    'INSERT INTO trabajos (tipo, descripcion) VALUES (?,?)',
    [tipo, descripcion],
    () => {
      res.json({ mensaje: 'Trabajo creado' });
    }
  );
});

router.get('/', (req, res) => {
  db.query('SELECT * FROM trabajos', (err, result) => {
    res.json(result);
  });
});

module.exports = router;