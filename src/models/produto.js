const db = require('../database');

function serializar(produto) {
    const { preco_centavos, ativo, ...campos } = produto;
    return { ...campos, preco: preco_centavos / 100, ativo: Boolean(ativo) };
}

function listarTodos(empresaId) {
    return db.prepare('SELECT * FROM produto WHERE empresa_id = ? ORDER BY id')
        .all(empresaId).map(serializar);
}

function buscarPorId(empresaId, id) {
    return db.prepare('SELECT * FROM produto WHERE empresa_id = ? AND id = ?').get(empresaId, id);
}

function criar(empresaId, dados) {
    const produto = db.prepare(`
        INSERT INTO produto (empresa_id, nome, categoria, preco_centavos, estoque, ativo, img)
        VALUES (@empresaId, @nome, @categoria, @precoCentavos, @estoque, @ativo, @img)
        RETURNING *
    `).get({ empresaId, ...dados });
    return serializar(produto);
}

const atualizar = db.transaction((empresaId, id, campos) => {
    const produto = buscarPorId(empresaId, id);
    if (!produto) {
        return null;
    }

    return serializar(db.prepare(`
        UPDATE produto
        SET nome = @nome, categoria = @categoria, preco_centavos = @precoCentavos,
            estoque = @estoque, ativo = @ativo, img = @img
        WHERE empresa_id = @empresaId AND id = @id
        RETURNING *
    `).get({ ...produto, precoCentavos: produto.preco_centavos, ...campos, empresaId, id }));
});

function editar(empresaId, id, campos) {
    return atualizar.immediate(empresaId, id, campos);
}

module.exports = { listarTodos, buscarPorId, criar, editar };
