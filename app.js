
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Importar rotas
const produtosRoutes = require('./src/routes/produtos.routes');
const vendasRoutes = require('./src/routes/vendas.routes');

// Registrar rotas
app.use('/produtos', produtosRoutes);
app.use('/vendas', vendasRoutes);

// Iniciar servidor
const PORT = 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`API rodando na porta ${PORT}`);
});