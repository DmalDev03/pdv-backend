
const Venda = require('../models/venda');

// Listar vendas
function listar(req, res) {
    const vendas = Venda.listarTodas();

    res.json(vendas);
}

// Buscar venda por ID
function buscarPorId(req, res) {
    const id = Number(req.params.id);

    const venda = Venda.buscarPorId(id);

    if (!venda) {
        return res.status(404).json({
            erro: 'Venda não encontrada.'
        });
    }

    res.json(venda);
}

// Criar venda
function criar(req, res) {
    const { itens } = req.body;

    if (!itens || itens.length === 0) {
        return res.status(400).json({
            erro: 'Adicione pelo menos um produto à venda.'
        });
    }

    const venda = Venda.criar(itens);

    if (!venda) {
        return res.status(400).json({
            erro: 'Não foi possível realizar a venda.'
        });
    }

    res.status(201).json({
        mensagem: 'Venda realizada com sucesso!',
        venda
    });
}

module.exports = {
    listar,
    buscarPorId,
    criar
};
