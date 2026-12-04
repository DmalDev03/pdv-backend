const express = require('express');
const router = express.Router();

const produtosController = require('../controllers/produtos.controller');

// Rota para listar produtos
router.get('/', produtosController.listar);

module.exports = router;