const { randomBytes } = require('node:crypto');
const db = require('../database');
const Empresa = require('../models/empresa');
const Usuario = require('../models/usuario');

const carregarOperador = db.transaction(() => {
    const empresaId = Empresa.cadastrar('Empresa de demonstração', 'empresa@pdv-demo.invalid');
    const email = 'operador@pdv-demo.invalid';
    const operador = db.prepare('SELECT id, empresa_id FROM usuario WHERE empresa_id = ? AND email = ?')
        .get(empresaId, email);

    return operador ?? {
        id: Usuario.cadastrar(empresaId, 'Operador de demonstração', email, randomBytes(32).toString('hex')),
        empresa_id: empresaId
    };
});

const operador = carregarOperador.immediate();

function usarEmpresaDemo(req, res, next) {
    req.usuario = operador;
    next();
}

module.exports = usarEmpresaDemo;
