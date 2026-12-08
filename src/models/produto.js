
const produtos = [
    // ELETRÔNICOS
    {
        id: 1,
        empresa_id: 101,
        nome: "Notebook",
        categoria: "Eletrônicos",
        preco: 3500.00,
        estoque: 10,
        ativo: true,
        img: ""
    },
    {
        id: 2,
        empresa_id: 101,
        nome: "Mouse",
        categoria: "Eletrônicos",
        preco: 89.90,
        estoque: 25,
        ativo: true,
        img: ""
    },
    {
        id: 3,
        empresa_id: 102,
        nome: "Teclado",
        categoria: "Eletrônicos",
        preco: 149.90,
        estoque: 15,
        ativo: true,
        img: ""
    },
    {
        id: 4,
        empresa_id: 102,
        nome: "Monitor",
        categoria: "Eletrônicos",
        preco: 1200.00,
        estoque: 0,
        ativo: false,
        img: ""
    },
    {
        id: 5,
        empresa_id: 103,
        nome: "Headset",
        categoria: "Eletrônicos",
        preco: 199.90,
        estoque: 8,
        ativo: true,
        img: ""
    },

    // BEBIDAS
    {
        id: 6,
        empresa_id: 101,
        nome: "Água Mineral 500ml",
        categoria: "Bebidas",
        preco: 2.50,
        estoque: 100,
        ativo: true,
        img: ""
    },
    {
        id: 7,
        empresa_id: 101,
        nome: "Refrigerante Cola 2L",
        categoria: "Bebidas",
        preco: 9.99,
        estoque: 40,
        ativo: true,
        img: ""
    },
    {
        id: 8,
        empresa_id: 102,
        nome: "Suco de Laranja 1L",
        categoria: "Bebidas",
        preco: 7.50,
        estoque: 30,
        ativo: true,
        img: ""
    },
    {
        id: 9,
        empresa_id: 103,
        nome: "Leite Integral 1L",
        categoria: "Bebidas",
        preco: 5.49,
        estoque: 50,
        ativo: true,
        img: ""
    },

    // ALIMENTOS
    {
        id: 10,
        empresa_id: 101,
        nome: "Arroz 5kg",
        categoria: "Alimentos",
        preco: 28.90,
        estoque: 35,
        ativo: true,
        img: ""
    },
    {
        id: 11,
        empresa_id: 101,
        nome: "Feijão 1kg",
        categoria: "Alimentos",
        preco: 8.99,
        estoque: 45,
        ativo: true,
        img: ""
    },
    {
        id: 12,
        empresa_id: 102,
        nome: "Macarrão 500g",
        categoria: "Alimentos",
        preco: 4.99,
        estoque: 60,
        ativo: true,
        img: ""
    },
    {
        id: 13,
        empresa_id: 103,
        nome: "Biscoito Recheado",
        categoria: "Alimentos",
        preco: 3.50,
        estoque: 80,
        ativo: true,
        img: ""
    },

    // HIGIENE
    {
        id: 14,
        empresa_id: 101,
        nome: "Sabonete",
        categoria: "Higiene",
        preco: 2.99,
        estoque: 70,
        ativo: true,
        img: ""
    },
    {
        id: 15,
        empresa_id: 102,
        nome: "Shampoo 350ml",
        categoria: "Higiene",
        preco: 14.90,
        estoque: 20,
        ativo: true,
        img: ""
    },
    {
        id: 16,
        empresa_id: 103,
        nome: "Creme Dental",
        categoria: "Higiene",
        preco: 6.99,
        estoque: 40,
        ativo: true,
        img: ""
    }
];

let proximoId = Math.max(...produtos.map(p => p.id)) + 1;

function listarTodos(categoria) {
    if (!categoria || categoria.toLowerCase() === "todos") {
        return produtos;
    }

    return produtos.filter(
        p => p.categoria.toLowerCase() === categoria.toLowerCase()
    );
}

function buscarPorId(id) {
    return produtos.find(p => p.id === Number(id));
}

function criar(dados) {
    const novoProduto = {
        id: proximoId++,
        empresa_id: dados.empresa_id,
        nome: dados.nome,
        categoria: dados.categoria,
        preco: Number(dados.preco),
        estoque: Number(dados.estoque),
        ativo: dados.ativo ?? true,
        img: dados.img ?? ""
    };

    produtos.push(novoProduto);

    return novoProduto;
}

function atualizar(id, dados) {
    const produto = buscarPorId(id);

    if (!produto) return null;

    Object.assign(produto, {
        ...dados,
        preco: dados.preco !== undefined
            ? Number(dados.preco)
            : produto.preco,
        estoque: dados.estoque !== undefined
            ? Number(dados.estoque)
            : produto.estoque
    });

    return produto;
}

function excluir(id) {
    const index = produtos.findIndex(p => p.id === Number(id));

    if (index === -1) return null;

    return produtos.splice(index, 1)[0];
}

module.exports = {
    listarTodos,
    buscarPorId,
    criar,
    atualizar,
    excluir
};
