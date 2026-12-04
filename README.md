# PDV SaaS — Backend

API REST desenvolvida com **Node.js e Express** para gerenciar as operações de um sistema de Ponto de Venda (PDV) multiempresa.

## Funcionalidades

- Autenticação de usuários;
- Cadastro, consulta e edição de produtos;
- Gerenciamento de estoque;
- Registro e consulta de vendas;
- Cálculo automático do total das vendas;
- Baixa automática do estoque após uma venda;
- Separação dos dados por empresa.

## Tecnologias

- Node.js
- Express
- SQLite
- JavaScript

## Principais rotas

| Método | Rota | Descrição |
|---|---|---|
| POST | `/auth/login` | Autenticação |
| GET | `/produtos` | Listar produtos |
| POST | `/produtos` | Cadastrar produto |
| PUT | `/produtos/:id` | Editar produto |
| GET | `/vendas` | Listar vendas |
| POST | `/vendas` | Registrar venda |
| GET | `/resumo` | Consultar resumo das vendas |

## Observação

Este projeto faz parte de um MVP acadêmico de um sistema PDV SaaS. Não contempla processamento de pagamentos reais ou emissão de notas fiscais.