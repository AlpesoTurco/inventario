const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/herramientas', require('./routes/herramientas'));
app.use('/movimientos', require('./routes/movimientos'));
app.use('/trabajos', require('./routes/trabajos'));

app.listen(3000, () => {
  console.log('Servidor en puerto 3000');
});
