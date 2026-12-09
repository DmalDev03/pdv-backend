const Usuario = require('../models/usuario');

function autenticar(req, res, next) {
    const credenciais = /^Bearer ([0-9a-f]{64})$/i.exec(req.get('Authorization') ?? '');
    const usuario = credenciais && Usuario.buscarPorToken(credenciais[1]);
    if (!usuario) {
        return res.status(401).json({ erro: 'Sessão inválida ou expirada.' });
    }

    req.usuario = usuario;
    next();
}

module.exports = autenticar;
