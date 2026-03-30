const pool = require("../config/database");

// LISTAR
async function listarTodosAlunos() {
  const result = await pool.query("SELECT * FROM aluno");
  return result.rows;
}

// BUSCAR
async function buscarPorRm(rm) {
  const result = await pool.query(
    "SELECT * FROM aluno WHERE rm = $1",
    [rm]
  );
  return result.rows[0];
}

// CRIAR
async function criar(dados) {
  const { nome, email, tel, turma } = dados;

  const sql = `
    INSERT INTO aluno (nome, email, tel, turma)
    VALUES ($1, $2, $3, $4)
    RETURNING *
  `;

  const result = await pool.query(sql, [nome, email, tel, turma]);
  return result.rows[0];
}

// ATUALIZAR
async function atualizar(rm, dados) {
  const { nome, email, tel, turma } = dados;

  const sql = `
    UPDATE aluno 
    SET nome = $1, email = $2, tel = $3, turma = $4 
    WHERE rm = $5 
    RETURNING *
  `;

  const result = await pool.query(sql, [
    nome, email, tel, turma, rm
  ]);

  return result.rows[0] || null;
}

// DELETAR
async function deletar(rm) {
  const result = await pool.query(
    "DELETE FROM aluno WHERE rm = $1",
    [rm]
  );
  return result.rowCount > 0;
}

module.exports = {
  listarTodosAlunos,
  buscarPorRm,
  criar,
  atualizar,
  deletar,
};