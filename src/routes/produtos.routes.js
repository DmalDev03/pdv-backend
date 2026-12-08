const express = require('express');
const produtos = require('../controllers/produtos.controller');

const router = express.Router();
router.get('/', produtos.listar);
router.post('/', produtos.criar);
router.put('/:id', produtos.editar);

module.exports = router;
