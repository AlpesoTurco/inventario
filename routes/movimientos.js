const express = require('express');
const router = express.Router();
const db = require('../config/db');


// 👉 Tomar herramienta
router.post('/salida', (req, res) => {
  const { herramienta_id, usuario_id, trabajo_id } = req.body;

  // verificar si ya está en uso
  db.query(
    'SELECT * FROM movimientos WHERE herramienta_id=? AND estado="activo"',
    [herramienta_id],
    (err, result) => {
      if (result.length > 0) {
        return res.status(400).json({ mensaje: 'Herramienta en uso' });
      }

      // insertar movimiento
      db.query(
        'INSERT INTO movimientos (herramienta_id, usuario_id, trabajo_id) VALUES (?,?,?)',
        [herramienta_id, usuario_id, trabajo_id],
        () => {

          // actualizar estado herramienta
          db.query(
            'UPDATE herramientas SET estado="en_uso" WHERE id=?',
            [herramienta_id]
          );

          res.json({ mensaje: 'Herramienta tomada' });
        }
      );
    }
  );
});


// 👉 Devolver herramienta
router.post('/regreso', (req, res) => {
  const { herramienta_id } = req.body;

  db.query(
    'UPDATE movimientos SET estado="cerrado", fecha_regreso=NOW() WHERE herramienta_id=? AND estado="activo"',
    [herramienta_id],
    () => {

      db.query(
        'UPDATE herramientas SET estado="disponible" WHERE id=?',
        [herramienta_id]
      );

      res.json({ mensaje: 'Herramienta devuelta' });
    }
  );
});


// 👉 Ver herramientas en uso
router.get('/activos', (req, res) => {
  db.query(`
    SELECT m.id, h.nombre AS herramienta, u.nombre AS usuario
    FROM movimientos m
    JOIN herramientas h ON m.herramienta_id = h.id
    JOIN usuarios u ON m.usuario_id = u.id
    WHERE m.estado='activo'
  `, (err, result) => {
    if (err) throw err;
    res.json(result);
  });
});

module.exports = router;