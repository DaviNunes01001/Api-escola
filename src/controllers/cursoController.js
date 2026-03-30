const cursoModels = require("../models/cursoModel");

// LISTAR TODOS
async function listarTodosCursos(req, res) {
  try {
    const curso = await cursoModels.listarTodosCursos();
    res.status(200).json(curso);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao listar cursos",
      erro: erro.message,
    });
  }
}



// BUSCAR POR ID
async function buscarPorId(req, res) {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: "ID inválido",
      });
    }

    const curso = await cursoModels.buscarPorId(id);

    if (curso) {
      res.status(200).json(curso);
    } else {
      res.status(404).json({
        mensagem: `Curso de id:${id} não encontrado`,
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao buscar curso",
      erro: erro.message,
    });
  }
}

// CRIAR
async function criar(req, res) {
  try {
    const { nomec, dtaber } =
      req.body;

    if (!nomec || !dtaber) {
      return res.status(400).json({
        mensagem: "Todos os campos são obrigatórios",
      });
    }


    const novoCurso = await cursoModels.criar({
      nomec,
      dtaber
    });

    res.status(201).json(novoCurso);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao criar novo curso",
      erro: erro.message,
    });
  }
}

// ATUALIZAR
async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const {nomec, dtaber} =
      req.body;

    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: "ID inválido",
      });
    }

    if (!nomec || !dtaber ) {
      return res.status(400).json({
        mensagem: "Todos os campos são obrigatórios",
      });
    }

    const CursoAtualizado = await cursoModels.atualizar(id, {
      nomec, dtaber
    });

    if (CursoAtualizado) {
      res.status(200).json(CursoAtualizado);
    } else {
      res.status(404).json({
        mensagem: `Curso ${id} não encontrado`,
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao atualizar curso",
      erro: erro.message,
    });
  }
}

// DELETAR
async function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: "ID inválido",
      });
    }

    const deletado = await cursoModels.deletar(id);

    if (deletado) {
      res.status(200).json({
        mensagem: `Curso de id: ${id} removido com sucesso`,
      });
    } else {
      res.status(404).json({
        mensagem: `curso de id: ${id} não encontrado`,
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao deletar Curso",
      erro: erro.message,
    });
  }
}

module.exports = {
  listarTodosCursos,
  buscarPorId,
  criar,
  atualizar,
  deletar,
};