const express = require('express');
const router = express.Router();

const ProdutosController = require('../controllers/produtos.controller');

// Listar todos ou filtrar por categoria
router.get('/', ProdutosController.listar);


// Cadastrar produto
router.post('/', ProdutosController.criar);

// Atualizar produto
router.put('/:id', ProdutosController.atualizar);

module.exports = router;
