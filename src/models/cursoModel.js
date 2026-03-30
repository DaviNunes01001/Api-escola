// Importar o pool de conexões do PostgreSQL
const pool = require("../config/database");

// FUNÇÃO: listarTodosCursos
async function listarTodosCursos() {
  const result = await pool.query("select * from curso");
  return result.rows;
}

// FUNÇÃO: buscarPorId
async function buscarPorId(id) {
  const result = await pool.query("SELECT * FROM curso WHERE idC = $1", [id]);

  return result.rows[0];
}

// FUNÇÃO: criar
async function criar(dados) {
  const { nomec, dtaber } = dados;

  const sql = `
    INSERT INTO curso (nomec, dtaber)
    VALUES ($1, $2)
    RETURNING *
  `;

  const result = await pool.query(sql, [nomec, dtaber]);

  return result.rows[0];
}

// FUNÇÃO: atualizar
async function atualizar(id, dados) {
  const { nomec, dtaber } = dados;

  const sql = `UPDATE curso SET nomec = $1, dtaber = $2 WHERE idC = $3 RETURNING *`;

  const result = await pool.query(sql, [
    nomec,
    dtaber,
    id,
  ]);
  return result.rows[0] || null;
}

// FUNÇÃO: deletar
async function deletar(id) {
  const result = await pool.query("DELETE FROM curso WHERE idC = $1", [id]);
  return result.rowCount > 0;
}

// EXPORTAR TODAS AS FUNÇÕES
module.exports = {
  listarTodosCursos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
};
