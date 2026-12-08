const Produto = require('../models/produto');

function validar(dados) {
    if (!dados || typeof dados !== 'object' || Array.isArray(dados)) {
        return null;
    }

    const { nome, categoria, preco, estoque, ativo, img } = dados;
    const campos = {};
    if (nome !== undefined) {
        if (typeof nome !== 'string' || !nome.trim()) return null;
        campos.nome = nome.trim();
    }
    if (categoria !== undefined) {
        if (typeof categoria !== 'string') return null;
        campos.categoria = categoria.trim();
    }
    if (preco !== undefined) {
        if (typeof preco !== 'number' || preco < 0 || !/^\d+(\.\d{1,2})?$/.test(String(preco))) return null;
        const centavos = Math.round(preco * 100);
        if (!Number.isSafeInteger(centavos)) return null;
        campos.precoCentavos = centavos;
    }
    if (estoque !== undefined) {
        if (!Number.isSafeInteger(estoque) || estoque < 0) return null;
        campos.estoque = estoque;
    }
    if (ativo !== undefined) {
        if (typeof ativo !== 'boolean') return null;
        campos.ativo = Number(ativo);
    }
    if (img !== undefined) {
        if (typeof img !== 'string') return null;
        campos.img = img;
    }
    return campos;
}

function listar(req, res) {
    res.json(Produto.listarTodos(req.usuario.empresa_id));
}

function criar(req, res) {
    const campos = validar(req.body);
    if (!campos || campos.nome === undefined || campos.precoCentavos === undefined || campos.estoque === undefined) {
        return res.status(400).json({ erro: 'Informe nome, preço e estoque válidos.' });
    }

    const produto = Produto.criar(req.usuario.empresa_id, { categoria: '', ativo: 1, img: '', ...campos });
    res.status(201).json(produto);
}

function editar(req, res) {
    const id = Number(req.params.id);
    const campos = validar(req.body);
    if (!Number.isSafeInteger(id) || id <= 0 || !campos || !Object.keys(campos).length) {
        return res.status(400).json({ erro: 'Informe um identificador e campos válidos para edição.' });
    }

    const produto = Produto.editar(req.usuario.empresa_id, id, campos);
    if (!produto) {
        return res.status(404).json({ erro: 'Produto não encontrado.' });
    }
    res.json(produto);
}

module.exports = { listar, criar, editar };
