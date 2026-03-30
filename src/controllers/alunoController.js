const alunoModels = require("../models/alunoModel");

// LISTAR TODOS
async function listarTodosalunos(req, res) {
  try {
    const aluno = await alunoModels.listarTodosAlunos();
    res.status(200).json(aluno);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao listar alunos",
      erro: erro.message,
    });
  }
}



// BUSCAR POR rm
async function buscarPorRm(req, res) {
  try {
    const rm = parseInt(req.params.rm);

    if (isNaN(rm)) {
      return res.status(400).json({
        mensagem: "rm inválrmo",
      });
    }

    const aluno = await alunoModels.buscarPorRm(rm);

    if (aluno) {
      res.status(200).json(aluno);
    } else {
      res.status(404).json({
        mensagem: `aluno de rm:${rm} não encontrado`,
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao buscar aluno",
      erro: erro.message,
    });
  }
}

// CRIAR
async function criar(req, res) {
  try {
    const { nome, email, tel, turma } =
      req.body;

    if (!nome || !email || !tel || !turma) {
      return res.status(400).json({
        mensagem: "Todos os campos são obrigatórios",
      });
    }


    const novoaluno = await alunoModels.criar({
      nome, email, tel, turma
    });

    res.status(201).json(novoaluno);
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao criar novo aluno",
      erro: erro.message,
    });
  }
}

// ATUALIZAR
async function atualizar(req, res) {
  try {
    const rm = parseInt(req.params.rm);
    const {nome, email, tel, turma} =
      req.body;

    if (isNaN(rm)) {
      return res.status(400).json({
        mensagem: "rm inválrmo",
      });
    }

    if (!nome || !email || !tel || !turma) {
      return res.status(400).json({
        mensagem: "Todos os campos são obrigatórios",
      });
    }

    const alunoAtualizado = await alunoModels.atualizar(rm, {
      nome, email, tel, turma
    });

    if (alunoAtualizado) {
      res.status(200).json(alunoAtualizado);
    } else {
      res.status(404).json({
        mensagem: `aluno ${rm} não encontrado`,
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao atualizar aluno",
      erro: erro.message,
    });
  }
}

// DELETAR
async function deletar(req, res) {
  try {
    const rm = parseInt(req.params.rm);

    if (isNaN(rm)) {
      return res.status(400).json({
        mensagem: "rm inválrmo",
      });
    }

    const deletado = await alunoModels.deletar(rm);

    if (deletado) {
      res.status(200).json({
        mensagem: `aluno de rm: ${rm} removido com sucesso`,
      });
    } else {
      res.status(404).json({
        mensagem: `aluno de rm: ${rm} não encontrado`,
      });
    }
  } catch (erro) {
    res.status(500).json({
      mensagem: "Erro ao deletar aluno",
      erro: erro.message,
    });
  }
}

module.exports = {
  listarTodosalunos,
  buscarPorRm,
  criar,
  atualizar,
  deletar,
};