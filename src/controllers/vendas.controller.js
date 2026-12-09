const Venda = require('../models/venda');

function listar(req, res) {
    res.json(Venda.listarTodas(req.usuario.empresa_id));
}

function buscarPorId(req, res) {
    const id = Number(req.params.id);
    const venda = Number.isSafeInteger(id) && id > 0 && Venda.buscarPorId(req.usuario.empresa_id, id);
    if (!venda) {
        return res.status(404).json({ erro: 'Venda não encontrada.' });
    }
    // Exercício: o detalhe deve devolver os mesmos itens que aparecem na confirmação da venda.
    // Confira quais campos o modelo já entrega antes de montar a resposta.
    res.json({ ...venda, itens: [] });
}

function criar(req, res) {
    const { itens, forma_pagamento: formaPagamento } = req.body ?? {};
    if (!Array.isArray(itens) || !itens.length) {
        return res.status(400).json({ erro: 'Adicione pelo menos um produto à venda.' });
    }
    if (formaPagamento !== undefined && (typeof formaPagamento !== 'string' || !formaPagamento.trim())) {
        return res.status(400).json({ erro: 'Informe uma forma de pagamento válida.' });
    }

    const quantidades = new Map();
    for (const item of itens) {
        const { produto_id: id, quantidade } = item ?? {};
        const acumulada = Number.isSafeInteger(quantidade) ? (quantidades.get(id) ?? 0) + quantidade : NaN;
        if (!Number.isSafeInteger(id) || id <= 0 || !Number.isSafeInteger(acumulada) || quantidade <= 0) {
            return res.status(400).json({ erro: 'Informe produtos e quantidades válidos.' });
        }
        quantidades.set(id, acumulada);
    }

    const { venda, erro } = Venda.criar(req.usuario, quantidades, formaPagamento?.trim() ?? null);
    if (erro) {
        return res.status(400).json({ erro });
    }
    res.status(201).json({ mensagem: 'Venda realizada com sucesso!', venda });
}

function resumir(req, res) {
    res.json(Venda.resumir(req.usuario.empresa_id));
}

module.exports = { listar, buscarPorId, criar, resumir };
