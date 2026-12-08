
const express = require('express');
const router = express.Router();

const vendasController = require('../controllers/vendas.controller');

// Listar todas as vendas
router.get('/', vendasController.listar);

// Buscar uma venda específica
router.get('/:id', vendasController.buscarPorId);

// Registrar uma nova venda
router.post('/', vendasController.criar);

module.exports = router;
