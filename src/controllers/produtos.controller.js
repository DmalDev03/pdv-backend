
const Produto = require('../models/produto');

// Listar produtos
function listar(req, res) {
    const produtos = Produto.listarTodos();

    res.json(produtos);
}

module.exports = {
    listar
};
