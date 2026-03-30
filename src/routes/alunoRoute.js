const express = require('express');
const router = express.Router();

// Importar as funções do Controller
const alunoController = require('../controllers/alunoController');

// ============================================================
// DEFINIÇÃO DAS ROTAS
// ============================================================

// GET /clientes - Listar todos os produtos
router.get('/', alunoController.listarTodosalunos);


// GET /clientes/:rm - Buscar clientesespecífico por rm
router.get('/:rm', alunoController.buscarPorRm);

// POST /clientes - Criar novo cliente
router.post('/', alunoController.criar);

// PUT /produtos/:rm - Atualizar clientescompleto
router.put('/:rm', alunoController.atualizar);

// DELETE /produtos/:rm - Deletar produto
router.delete('/:rm', alunoController.deletar);

// ============================================================
// EXPORTAR O ROUTER
// ============================================================
module.exports = router;
