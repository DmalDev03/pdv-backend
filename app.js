
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors({
    origin: 'http://48.217.233.0/pdv-dev',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// // Lista de produtos
// const produtos = [
//     {
//         id: 1,
//         empresa_id: 101,
//         nome: "Notebook",
//         categoria: "Eletrônico",
//         preco: 3500.00,
//         estoque: 10,
//         ativo: true,
//         img: ''
//     },
//     {
//         id: 2,
//         empresa_id: 101,
//         nome: "Mouse",
//         categoria: "Eletrônico",
//         preco: 89.90,
//         estoque: 25,
//         ativo: true,
//         img: ''
//     },
//     {
//         id: 3,
//         empresa_id: 102,
//         nome: "Teclado",
//         categoria: "Eletrônico",
//         preco: 149.90,
//         estoque: 15,
//         ativo: true,
//         img: ''
//     },
//     {
//         id: 4,
//         empresa_id: 102,
//         nome: "Monitor",
//         categoria: "Eletrônico",
//         preco: 1200.00,
//         estoque: 0,
//         ativo: false,
//         img: ''
//     },
//     {
//         id: 5,
//         empresa_id: 103,
//         nome: "Headset",
//         categoria: "Eletrônico",
//         preco: 199.90,
//         estoque: 8,
//         ativo: true,
//         img: ''
//     }
// ];

// // Rota GET /produtos
// app.get('/produtos', (req, res) => {
//     res.json(produtos);
// });

// Importar rotas
const produtosRoutes = require('./src/routes/produtos.routes');

// Registrar rotas
app.use('/produtos', produtosRoutes);

// Iniciar servidor
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`API rodando em http://localhost:${PORT}`);
});
