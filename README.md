# PDV SaaS — Backend

API REST em Node.js, Express e SQLite para cadastro de produtos, registro de vendas e consulta de resultados por empresa.

## Executar localmente

Instale as dependências com `npm ci` e execute `npm start`. A atividade usa uma empresa de demonstração criada automaticamente.

Quando o login for reativado, crie a primeira empresa e o usuário no PowerShell:

```powershell
$senhaPdv = Read-Host 'Senha do primeiro usuário' -AsSecureString
$env:PDV_SENHA = ([System.Net.NetworkCredential]::new('', $senhaPdv)).Password
node src/provisionar.js "Minha Loja" "loja@exemplo.com" "Operador" "operador@exemplo.com"
Remove-Item Env:PDV_SENHA
npm start
```

Use uma senha de 8 a 256 caracteres. Para cadastrar outro usuário na mesma empresa, informe o mesmo e-mail da empresa e um e-mail de usuário diferente.

A API usa a porta 3000 por padrão. Defina `PORT` para usar outra porta. A aplicação cria `database.sqlite` na raiz. A variável opcional `PDV_DATABASE` permite usar outro caminho. Use o mesmo caminho no provisionamento e no servidor.

## Produção e homologação na mesma VPS

| Ambiente | Branch | Processo PM2 | Porta |
|---|---|---|---|
| Produção | `main` | `pdv-producao` | 3000 |
| Homologação | `develop` | `pdv-homologacao` | 3001 |

O workflow usa um `database.sqlite` dentro do diretório de cada deploy. Para provisionar um usuário na VPS, execute o script a partir do diretório do ambiente correspondente. Se houver um proxy reverso, aponte o domínio de cada ambiente para a porta indicada na tabela.

Na primeira transição, consulte `pm2 list`. Se o processo antigo `pdv` estiver usando a porta 3000 ou 3001, pare-o com `pm2 stop pdv` na janela de deploy antes de iniciar o novo processo naquela porta.

## Rotas

| Método | Rota | Ação |
|---|---|---|
| POST | `/auth/login` | Desativada durante a atividade |
| GET | `/produtos` | Lista os produtos da empresa |
| POST | `/produtos` | Cadastra um produto com `nome`, `preco` e `estoque` |
| PUT | `/produtos/:id` | Edita os campos enviados de um produto |
| GET | `/vendas` | Lista as vendas da empresa |
| GET | `/vendas/:id` | Consulta uma venda e seus itens |
| POST | `/vendas` | Registra a venda e dá baixa no estoque |
| GET | `/resumo` | Retorna `total_vendido` e `quantidade_vendas` de todo o histórico da empresa |

Durante a atividade, as rotas de produtos, vendas e resumo aceitam chamadas sem token e usam somente os dados da empresa de demonstração.

Produtos aceitam também `categoria`, `ativo` (booleano) e `img`. O valor de `preco` é numérico em reais, com até duas casas decimais. O estoque é um número inteiro não negativo.

Exemplo de corpo para `POST /vendas`:

```json
{
  "itens": [{"produto_id": 3, "quantidade": 2}],
  "forma_pagamento": "pix"
}
```

O servidor calcula o total com os preços cadastrados, registra os preços unitários da venda e atualiza o estoque em uma transação SQLite. O campo opcional `forma_pagamento` apenas registra a modalidade informada.
