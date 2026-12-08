
const Produto = require('../models/produto');

const categoriasPermitidas = [
    "Eletrônicos",
    "Bebidas",
    "Alimentos",
    "Higiene"
];

// GET /produtos
// GET /produtos?categoria=Bebidas
function listar(req, res) {
    const { categoria } = req.query;

    const resultado = Produto.listarTodos(categoria);

    return res.status(200).json(resultado);
}

// GET /produtos/:id
function buscar(req, res) {
    const produto = Produto.buscarPorId(req.params.id);

    if (!produto) {
        return res.status(404).json({
            mensagem: "Produto não encontrado."
        });
    }

    return res.status(200).json(produto);
}

// POST /produtos
function criar(req, res) {
    const {
        empresa_id,
        nome,
        categoria,
        preco,
        estoque,
        ativo,
        img
    } = req.body;

    if (
        empresa_id === undefined ||
        !nome?.trim() ||
        !categoria ||
        preco === undefined ||
        estoque === undefined
    ) {
        return res.status(400).json({
            mensagem: "Informe empresa_id, nome, categoria, preco e estoque."
        });
    }

    if (!categoriasPermitidas.includes(categoria)) {
        return res.status(400).json({
            mensagem: "Categoria inválida.",
            categoriasPermitidas
        });
    }

    if (
        !Number.isInteger(Number(empresa_id)) ||
        Number(empresa_id) <= 0 ||
        !Number.isFinite(Number(preco)) ||
        Number(preco) < 0 ||
        !Number.isInteger(Number(estoque)) ||
        Number(estoque) < 0 ||
        (ativo !== undefined && typeof ativo !== "boolean") ||
        (img !== undefined && typeof img !== "string")
    ) {
        return res.status(400).json({
            mensagem: "Dados numéricos ou campos inválidos."
        });
    }

    const novoProduto = Produto.criar({
        empresa_id: Number(empresa_id),
        nome: nome.trim(),
        categoria,
        preco,
        estoque,
        ativo,
        img
    });

    return res.status(201).json({
        mensagem: "Produto cadastrado com sucesso!",
        produto: novoProduto
    });
}

// PUT /produtos/:id
function atualizar(req, res) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            mensagem: "ID inválido."
        });
    }

    const camposPermitidos = [
        "empresa_id",
        "nome",
        "categoria",
        "preco",
        "estoque",
        "ativo",
        "img"
    ];

    const dados = req.body;

    if (!dados || Object.keys(dados).length === 0) {
        return res.status(400).json({
            mensagem: "Informe os dados para atualização."
        });
    }

    const camposInvalidos = Object.keys(dados).filter(
        campo => !camposPermitidos.includes(campo)
    );

    if (camposInvalidos.length > 0) {
        return res.status(400).json({
            mensagem: "Campos não permitidos.",
            camposInvalidos
        });
    }

    if (
        dados.nome !== undefined &&
        (typeof dados.nome !== "string" || !dados.nome.trim())
    ) {
        return res.status(400).json({
            mensagem: "Nome inválido."
        });
    }

    if (
        dados.categoria !== undefined &&
        !categoriasPermitidas.includes(dados.categoria)
    ) {
        return res.status(400).json({
            mensagem: "Categoria inválida.",
            categoriasPermitidas
        });
    }

    if (
        dados.preco !== undefined &&
        (!Number.isFinite(Number(dados.preco)) ||
         Number(dados.preco) < 0)
    ) {
        return res.status(400).json({
            mensagem: "Preço inválido."
        });
    }

    if (
        dados.estoque !== undefined &&
        (!Number.isInteger(Number(dados.estoque)) ||
         Number(dados.estoque) < 0)
    ) {
        return res.status(400).json({
            mensagem: "Estoque inválido."
        });
    }

    if (
        dados.empresa_id !== undefined &&
        (!Number.isInteger(Number(dados.empresa_id)) ||
         Number(dados.empresa_id) <= 0)
    ) {
        return res.status(400).json({
            mensagem: "Empresa inválida."
        });
    }

    if (
        dados.ativo !== undefined &&
        typeof dados.ativo !== "boolean"
    ) {
        return res.status(400).json({
            mensagem: "O campo ativo deve ser booleano."
        });
    }

    if (
        dados.img !== undefined &&
        typeof dados.img !== "string"
    ) {
        return res.status(400).json({
            mensagem: "O campo img deve ser uma string."
        });
    }

    if (dados.nome !== undefined) {
        dados.nome = dados.nome.trim();
    }

    if (dados.empresa_id !== undefined) {
        dados.empresa_id = Number(dados.empresa_id);
    }

    const produtoAtualizado = Produto.atualizar(id, dados);

    if (!produtoAtualizado) {
        return res.status(404).json({
            mensagem: "Produto não encontrado."
        });
    }

    return res.status(200).json({
        mensagem: "Produto atualizado com sucesso!",
        produto: produtoAtualizado
    });
}

// DELETE /produtos/:id
function excluir(req, res) {
    const produtoExcluido = Produto.excluir(req.params.id);

    if (!produtoExcluido) {
        return res.status(404).json({
            mensagem: "Produto não encontrado."
        });
    }

    return res.status(200).json({
        mensagem: "Produto excluído com sucesso!",
        produto: produtoExcluido
    });
}

module.exports = {
    listar,
    buscar,
    criar,
    atualizar,
    excluir
};
