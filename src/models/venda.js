const db = require('../database');
const Produto = require('./produto');
const ItemVenda = require('./itemVenda');

const colunas = 'id, empresa_id, usuario_id, total_centavos / 100.0 AS total, data, forma_pagamento';

function listarTodas(empresaId) {
    return db.prepare(`SELECT ${colunas} FROM venda WHERE empresa_id = ? ORDER BY id DESC`).all(empresaId);
}

function buscarPorId(empresaId, id) {
    const venda = db.prepare(`SELECT ${colunas} FROM venda WHERE empresa_id = ? AND id = ?`).get(empresaId, id);
    return venda && { ...venda, itens: ItemVenda.listar(id) };
}

const registrar = db.transaction((usuario, quantidades, formaPagamento) => {
    const empresaId = usuario.empresa_id;
    const itens = [];
    let total = 0;
    for (const [produtoId, quantidade] of quantidades) {
        const produto = Produto.buscarPorId(empresaId, produtoId);
        if (!produto || !produto.ativo || produto.estoque < quantidade) {
            return { erro: 'Produto indisponível ou estoque insuficiente.' };
        }
        total += produto.preco_centavos * quantidade;
        if (!Number.isSafeInteger(total)) {
            return { erro: 'O total da venda excede o valor aceito.' };
        }
        itens.push({ produtoId, quantidade, precoCentavos: produto.preco_centavos });
    }

    const { lastInsertRowid: id } = db.prepare(`
        INSERT INTO venda (empresa_id, usuario_id, total_centavos, data, forma_pagamento)
        VALUES (?, ?, ?, ?, ?)
    `).run(empresaId, usuario.id, total, new Date().toISOString(), formaPagamento);
    const baixarEstoque = db.prepare('UPDATE produto SET estoque = estoque - ? WHERE empresa_id = ? AND id = ?');
    for (const { produtoId, quantidade, precoCentavos } of itens) {
        ItemVenda.criar(id, produtoId, quantidade, precoCentavos);
        baixarEstoque.run(quantidade, empresaId, produtoId);
    }

    return { venda: buscarPorId(empresaId, id) };
});

function criar(usuario, quantidades, formaPagamento) {
    return registrar.immediate(usuario, quantidades, formaPagamento);
}

function resumir(empresaId) {
    return db.prepare(`
        -- Exercício: o resumo deve exibir valores em reais. Compare a unidade
        -- armazenada no banco com a unidade usada na listagem de vendas.
        SELECT COALESCE(SUM(total_centavos), 0) AS total_vendido, COUNT(*) AS quantidade_vendas
        FROM venda WHERE empresa_id = ?
    `).get(empresaId);
}

module.exports = { listarTodas, buscarPorId, criar, resumir };
