// Importar o pool de conexões do PostgreSQL
const pool = require("../config/database");

// FUNÇÃO: listarTodosturmas
async function listarTodasTurma() {
  const result = await pool.query("select * from turma");
  return result.rows;
}

// FUNÇÃO: buscarPorId
async function buscarPorId(id) {
  const result = await pool.query("SELECT * FROM turma WHERE idT = $1", [id]);

  return result.rows[0];
}

// FUNÇÃO: criar
async function criar(dados) {
  const { nomeT,cursoid,qntdAlunos  } = dados;

  const sql = `
    INSERT INTO turma (nomeT,cursoid,qntdAlunos)
    VALUES ($1, $2, $3)
    RETURNING *
  `;

  const result = await pool.query(sql, [nomeT,cursoid,qntdAlunos]);

  return result.rows[0];
}

// FUNÇÃO: atualizar
async function atualizar(idT, dados) {
  const {nomeT,cursoid,qntdAlunos} = dados;

  const sql = `UPDATE turma SET nomeT = $1, cursoid = $2,  qntdAlunos = $3 WHERE idT = $4 RETURNING *`;

  const result = await pool.query(sql, [
    nomeT,
    cursoid,
    qntdAlunos,
    idT,
  ]);
  return result.rows[0] || null;
}

// FUNÇÃO: deletar
async function deletar(idT) {
  const result = await pool.query("DELETE FROM turma WHERE idT = $1", [idT]);
  return result.rowCount > 0;
}

// EXPORTAR TODAS AS FUNÇÕES
module.exports = {
  listarTodasTurma,
  buscarPorId,
  criar,
  atualizar,
  deletar,
};
