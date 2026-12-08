
const produtos = [
    {
        id: 1,
        empresa_id: 101,
        nome: "Notebook",
        categoria: "Eletrônico",
        preco: 3500.00,
        estoque: 10,
        ativo: true,
        img: ''
    },
    {
        id: 2,
        empresa_id: 101,
        nome: "Mouse",
        categoria: "Eletrônico",
        preco: 89.90,
        estoque: 25,
        ativo: true,
        img: ''
    },
    {
        id: 3,
        empresa_id: 102,
        nome: "Teclado",
        categoria: "Eletrônico",
        preco: 149.90,
        estoque: 15,
        ativo: true,
        img: ''
    },
    {
        id: 4,
        empresa_id: 102,
        nome: "Monitor",
        categoria: "Eletrônico",
        preco: 1200.00,
        estoque: 0,
        ativo: false,
        img: ''
    },
    {
        id: 5,
        empresa_id: 103,
        nome: "Headset",
        categoria: "Eletrônico",
        preco: 199.90,
        estoque: 8,
        ativo: true,
        img: ''
    }
];

function listarTodos() {
    return produtos;
}

module.exports = {
    listarTodos
};
