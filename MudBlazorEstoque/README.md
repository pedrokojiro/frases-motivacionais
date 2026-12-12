# Controle de Estoque (MudBlazor)

Cadastros de **Categorias**, **Fornecedores** e **Produtos** em Blazor Server (.NET 10), com MudBlazor 9, EF Core 10 e SQL Server.

## Como rodar

1. Crie o banco executando `banco/scriptBdEstoque.sql` no SQL Server (cria o banco `bdEstoqueBCC5m` e o usuário `usuarioEstoqueBCC`; defina a senha desse login no servidor).
2. Configure a connection string **sem commitar a senha**. Use os user-secrets:

   ```bash
   dotnet user-secrets init
   dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Server=SEU_SERVIDOR;Database=bdEstoqueBCC5m;User Id=usuarioEstoqueBCC;Password=SUA_SENHA;TrustServerCertificate=True;"
   ```

3. Rode:

   ```bash
   dotnet run
   ```

   Acesse http://localhost:5221.

## Estrutura

```
Models/            entidades (Categoria, Fornecedor, Produto, Estoque, MovimentacaoEstoque)
Data/              EstoqueDbContext
Services/          interfaces e implementações (regras de negócio + EF Core)
ViewModels/        dados e validações dos formulários
Components/Pages/  uma pasta por cadastro: *List (página) e *Dialog (formulário)
Components/Layout/ layout, menu lateral
wwwroot/app.css    estilos das telas de cadastro
banco/             script SQL do banco
```

## Regras principais

- Nome de categoria, CNPJ e razão social de fornecedor, nome e código de barras de produto não se repetem.
- Categoria e fornecedor com produtos não podem ser excluídos; produto com movimentações de estoque também não.
- Ao criar um produto, o registro de estoque (saldo 0) é criado junto.
