const Usuario = require('../models/usuario');

async function login(req, res) {
    const { email, senha } = req.body ?? {};
    if (typeof email !== 'string' || !email.trim() || typeof senha !== 'string'
        || !senha || senha.length > 256) {
        return res.status(400).json({ erro: 'Informe e-mail e senha válidos.' });
    }

    const usuario = await Usuario.autenticar(email.trim().toLowerCase(), senha);
    if (!usuario) {
        return res.status(401).json({ erro: 'E-mail ou senha inválidos.' });
    }

    res.json({ token: Usuario.criarSessao(usuario.id), usuario });
}

module.exports = { login };
