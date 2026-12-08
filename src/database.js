const path = require('node:path');
const Database = require('better-sqlite3');

const db = new Database(process.env.PDV_DATABASE || path.join(__dirname, '..', 'database.sqlite'));
db.pragma('foreign_keys = ON');
db.pragma('journal_mode = WAL');
db.exec(`
    CREATE TABLE IF NOT EXISTS empresa (
        id INTEGER PRIMARY KEY,
        nome TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS usuario (
        id INTEGER PRIMARY KEY,
        empresa_id INTEGER NOT NULL REFERENCES empresa(id),
        nome TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        senha_hash TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessao (
        token_hash TEXT PRIMARY KEY,
        usuario_id INTEGER NOT NULL REFERENCES usuario(id) ON DELETE CASCADE,
        expira_em INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS produto (
        id INTEGER PRIMARY KEY,
        empresa_id INTEGER NOT NULL REFERENCES empresa(id),
        nome TEXT NOT NULL,
        categoria TEXT NOT NULL DEFAULT '',
        preco_centavos INTEGER NOT NULL CHECK (preco_centavos >= 0),
        estoque INTEGER NOT NULL CHECK (estoque >= 0),
        ativo INTEGER NOT NULL DEFAULT 1 CHECK (ativo IN (0, 1)),
        img TEXT NOT NULL DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS venda (
        id INTEGER PRIMARY KEY,
        empresa_id INTEGER NOT NULL REFERENCES empresa(id),
        usuario_id INTEGER NOT NULL REFERENCES usuario(id),
        total_centavos INTEGER NOT NULL CHECK (total_centavos >= 0),
        data TEXT NOT NULL,
        forma_pagamento TEXT
    );

    CREATE TABLE IF NOT EXISTS item_venda (
        id INTEGER PRIMARY KEY,
        venda_id INTEGER NOT NULL REFERENCES venda(id),
        produto_id INTEGER NOT NULL REFERENCES produto(id),
        quantidade INTEGER NOT NULL CHECK (quantidade > 0),
        preco_unitario_centavos INTEGER NOT NULL CHECK (preco_unitario_centavos >= 0)
    );

    CREATE INDEX IF NOT EXISTS produto_empresa ON produto(empresa_id);
    CREATE INDEX IF NOT EXISTS venda_empresa ON venda(empresa_id);
    CREATE INDEX IF NOT EXISTS item_venda_venda ON item_venda(venda_id);
`);

module.exports = db;
