const db = require('../database');

function cadastrar(nome, email) {
    db.prepare('INSERT INTO empresa (nome, email) VALUES (?, ?) ON CONFLICT(email) DO NOTHING')
        .run(nome, email);
    return db.prepare('SELECT id FROM empresa WHERE email = ?').get(email).id;
}

module.exports = { cadastrar };
