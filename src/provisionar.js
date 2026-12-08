const db = require('./database');
const Empresa = require('./models/empresa');
const Usuario = require('./models/usuario');

const [nomeEmpresa, emailEmpresa, nomeUsuario, emailUsuario] = process.argv.slice(2);
const senha = process.env.PDV_SENHA;

if (![nomeEmpresa, emailEmpresa, nomeUsuario, emailUsuario].every(valor => valor?.trim())
    || !senha || senha.length < 8 || senha.length > 256) {
    console.error('Informe nome e e-mail da empresa, nome e e-mail do usuário e PDV_SENHA de 8 a 256 caracteres.');
    process.exitCode = 1;
} else {
    try {
        const cadastrar = db.transaction(() => {
            const empresaId = Empresa.cadastrar(nomeEmpresa.trim(), emailEmpresa.trim().toLowerCase());
            return Usuario.cadastrar(empresaId, nomeUsuario.trim(), emailUsuario.trim().toLowerCase(), senha);
        });
        console.log(`Usuário cadastrado com ID ${cadastrar()}.`);
    } catch (erro) {
        if (erro.code !== 'SQLITE_CONSTRAINT_UNIQUE') {
            throw erro;
        }
        console.error('Já existe um usuário com esse e-mail.');
        process.exitCode = 1;
    }
}
