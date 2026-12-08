const { createHash, randomBytes, scrypt, scryptSync, timingSafeEqual } = require('node:crypto');
const { promisify } = require('node:util');
const db = require('../database');

const derivarSenha = promisify(scrypt);
const hashInexistente = '0'.repeat(128);
const duracaoSessao = 8 * 60 * 60 * 1000;

function cadastrar(empresaId, nome, email, senha) {
    const sal = randomBytes(16).toString('hex');
    const hash = scryptSync(senha, sal, 64).toString('hex');
    return db.prepare('INSERT INTO usuario (empresa_id, nome, email, senha_hash) VALUES (?, ?, ?, ?)')
        .run(empresaId, nome, email, `${sal}:${hash}`).lastInsertRowid;
}

async function autenticar(email, senha) {
    const usuario = db.prepare('SELECT * FROM usuario WHERE email = ?').get(email);
    const [sal, hash] = usuario ? usuario.senha_hash.split(':') : ['0'.repeat(32), hashInexistente];
    const calculado = await derivarSenha(senha, sal, 64);
    if (!timingSafeEqual(calculado, Buffer.from(hash, 'hex')) || !usuario) {
        return null;
    }
    const { id, empresa_id, nome } = usuario;
    return { id, empresa_id, nome, email };
}

function hashToken(token) {
    return createHash('sha256').update(token).digest('hex');
}

function criarSessao(usuarioId) {
    const token = randomBytes(32).toString('hex');
    const agora = Date.now();
    db.prepare('DELETE FROM sessao WHERE expira_em <= ?').run(agora);
    db.prepare('INSERT INTO sessao (token_hash, usuario_id, expira_em) VALUES (?, ?, ?)')
        .run(hashToken(token), usuarioId, agora + duracaoSessao);
    return token;
}

function buscarPorToken(token) {
    return db.prepare(`
        SELECT usuario.id, usuario.empresa_id
        FROM sessao JOIN usuario ON usuario.id = sessao.usuario_id
        WHERE sessao.token_hash = ? AND sessao.expira_em > ?
    `).get(hashToken(token), Date.now());
}

module.exports = { cadastrar, autenticar, criarSessao, buscarPorToken };
