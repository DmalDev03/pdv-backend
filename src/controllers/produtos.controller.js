function listar(req, res) {
    const produtos = Produto.listarTodos();

    res.json(produtos);
}