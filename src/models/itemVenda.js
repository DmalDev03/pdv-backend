const db = require('../database');

function criar(vendaId, produtoId, quantidade, precoCentavos) {
    db.prepare(`
        INSERT INTO item_venda (venda_id, produto_id, quantidade, preco_unitario_centavos)
        VALUES (?, ?, ?, ?)
    `).run(vendaId, produtoId, quantidade, precoCentavos);
}

function listar(vendaId) {
    return db.prepare(`
        SELECT id, venda_id, produto_id, quantidade, preco_unitario_centavos / 100.0 AS preco_unitario
        FROM item_venda WHERE venda_id = ? ORDER BY id
    `).all(vendaId);
}

module.exports = { criar, listar };
