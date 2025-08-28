const express = require('express');
const { getUsers, createUser } = require('./consultas.js');

const app = express();

app.use(express.json());

app.listen(3000, () => {
  console.log('Te juro que el servidor esta corriendo en el puerto 3000');
});

app.get('/clientes', async (req, res) => {
  const clientes = await getUsers();
  res.json(clientes);
});

app.post('/clientes', async (req, res) => {
  const { nombre, email } = req.body;
  const nuevoCliente = await createUser(nombre, email);
  res.json(nuevoCliente);
});
