const { pool } = require('./conection.js');

const getUsers = async () => {
  //   const result = await pool.query('SELECT * FROM clientes');
  const { rows } = await pool.query('SELECT * FROM clientes');
  //   console.log('uno', result.rows);
  // console.log('dos', rows);
  return rows;
};

const createUser = async (nombre, email) => {
  const consulta = 'INSERT INTO clientes VALUES (DEFAULT, $1, $2)';
  const values = [nombre, email];
  const result = await pool.query(consulta, values);
  console.log('cliente agregado con exito!');
  return result;
};

//getUsers();
//createUser('daniel', 'daniel@invalid.com');

module.exports = {
  getUsers,
  createUser,
};
