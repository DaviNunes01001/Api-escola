const express = require('express');
const router = express.Router();

// Importar as funções do Controller
const CursoController = require('../controllers/cursoController');

// ============================================================
// DEFINIÇÃO DAS ROTAS
// ============================================================

// GET /clientes - Listar todos os produtos
router.get('/', CursoController.listarTodosCursos);


// GET /clientes/:id - Buscar clientesespecífico por ID
router.get('/:id', CursoController.buscarPorId);

// POST /clientes - Criar novo cliente
router.post('/', CursoController.criar);

// PUT /produtos/:id - Atualizar clientescompleto
router.put('/:id', CursoController.atualizar);

// DELETE /produtos/:id - Deletar produto
router.delete('/:id', CursoController.deletar);

// ============================================================
// EXPORTAR O ROUTER
// ============================================================
module.exports = router;
