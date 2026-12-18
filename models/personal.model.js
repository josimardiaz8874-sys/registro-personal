// MODELO: el único archivo que habla con la base de datos.
// No sabe nada de HTTP, ni de req/res, ni de HTML.

const db = require("../config/db");

const Personal = {
  // INSERT: guarda una persona con todos sus campos y devuelve el código asignado.
  async crear({ nombre, edad, ciudad, telefono, sexo, email, fechanac, salario, profesion }) {
    const sql = `
      INSERT INTO personal 
      (nombre, edad, ciudad, telefono, sexo, email, fechanac, salario, profesion) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const [resultado] = await db.execute(sql, [
      nombre,
      edad,
      ciudad,
      telefono,
      sexo,
      email,
      fechanac,
      salario,
      profesion
    ]);
    return resultado.insertId;
  },

  // SELECT: devuelve todas las personas con todas sus columnas, la más reciente primero.
  async listar() {
    const sql = `
      SELECT codigo, nombre, edad, ciudad, telefono, sexo, email, fechanac, salario, profesion 
      FROM personal 
      ORDER BY codigo DESC
    `;
    const [filas] = await db.execute(sql);
    return filas;
  }
};

module.exports = Personal;