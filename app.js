
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors({
    origin: 'http://48.217.233.0',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Importar rotas
const produtosRoutes = require('./src/routes/produtos.routes');

// Registrar rotas
app.use('/produtos', produtosRoutes);

// Iniciar servidor
const PORT = 3000;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`API rodando na porta ${PORT}`);
});