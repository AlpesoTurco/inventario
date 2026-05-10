const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'TU_IP_VPS',
  user: 'root',
  password: 'TU_PASSWORD',
  database: 'inventario_herramientas'
});

connection.connect(err => {
  if (err) {
    console.error('Error DB:', err);
  } else {
    console.log('Conectado a MySQL');
  }
});

module.exports = connection;