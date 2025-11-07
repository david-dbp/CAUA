require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const usuarios = require('./routes/usuarios');
const salas = require('./routes/salas');
const reservas = require('./routes/reservas');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/usuarios', usuarios);
app.use('/api/salas', salas);
app.use('/api/reservas', reservas);

app.use('/', express.static('public'));

const port = process.env.PORT || 3000;
app.listen(port, ()=> console.log('Server running on port', port));
