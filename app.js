const express = require('express');
const cors = require('cors');
// const authRoutes = require('./src/routes/auth.routes');
const produtosRoutes = require('./src/routes/produtos.routes');
const vendasRoutes = require('./src/routes/vendas.routes');
// const autenticar = require('./src/middleware/autenticar');
const usarEmpresaDemo = require('./src/middleware/usarEmpresaDemo');
const { resumir } = require('./src/controllers/vendas.controller');

const app = express();

app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Atividade: login e validação de token pausados. Para reativar, restaure
// o login e substitua usarEmpresaDemo por autenticar nas rotas abaixo.
// app.use('/auth', authRoutes);
app.use('/produtos', usarEmpresaDemo, produtosRoutes);
app.use('/vendas', usarEmpresaDemo, vendasRoutes);
app.get('/resumo', usarEmpresaDemo, resumir);

app.use((erro, req, res, next) => {
    if (res.headersSent) {
        return next(erro);
    }
    if (erro.type === 'entity.parse.failed') {
        return res.status(400).json({ erro: 'JSON inválido.' });
    }
    if (erro.type === 'entity.too.large') {
        return res.status(413).json({ erro: 'Corpo da requisição muito grande.' });
    }
    console.error(erro);
    res.status(500).json({ erro: 'Erro interno do servidor.' });
});

if (require.main === module) {
    const PORT = Number(process.env.PORT ?? 3000);
    if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
        throw new Error('PORT deve ser um número inteiro entre 1 e 65535.');
    }
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`API rodando na porta ${PORT}`);
    });
}

module.exports = app;
