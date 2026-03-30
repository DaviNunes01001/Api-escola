const turmaModels = require("../models/turmaModel");

// LISTAR TODAS
async function listarTodasTurma(req, res) {
  try {
    const turma = await turmaModels.listarTodasTurma();
    res.status(200).json(turma);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao listar turmas",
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

    const turma = await turmaModels.buscarPorId(id);

    if (turma) {
      res.status(200).json(turma);
    } else {
      res.status(404).json({
        mensagem: `Turma de id:${id} não encontrada`,
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao buscar turma",
      erro: erro.message,
    });
  }
}

// CRIAR
async function criar(req, res) {
  try {
    const { nomeT, cursoid, qntdAlunos } = req.body;

    if (!nomeT || !cursoid || !qntdAlunos) {
      return res.status(400).json({
        mensagem: "Todos os campos são obrigatórios",
      });
    }

    const novaTurma = await turmaModels.criar({
      nomeT,
      cursoid,
      qntdAlunos,
    });

    res.status(201).json(novaTurma);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao criar nova turma",
      erro: erro.message,
    });
  }
}

// ATUALIZAR
async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const { nomeT, cursoid, qntdAlunos } = req.body;

    if (isNaN(id)) {
      return res.status(400).json({
        mensagem: "ID inválido",
      });
    }

    if (!nomeT || !cursoid || !qntdAlunos) {
      return res.status(400).json({
        mensagem: "Todos os campos são obrigatórios",
      });
    }

    const turmaAtualizada = await turmaModels.atualizar(id, {
      nomeT,
      cursoid,
      qntdAlunos,
    });

    if (turmaAtualizada) {
      res.status(200).json(turmaAtualizada);
    } else {
      res.status(404).json({
        mensagem: `Turma ${id} não encontrada`,
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao atualizar turma",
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

    const deletado = await turmaModels.deletar(id);

    if (deletado) {
      res.status(200).json({
        mensagem: `Turma de id: ${id} removida com sucesso`,
      });
    } else {
      res.status(404).json({
        mensagem: `Turma de id: ${id} não encontrada`,
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao deletar turma",
      erro: erro.message,
    });
  }
}

module.exports = {
  listarTodasTurma,
  buscarPorId,
  criar,
  atualizar,
  deletar,
};