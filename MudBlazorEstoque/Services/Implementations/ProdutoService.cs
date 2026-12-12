using Microsoft.EntityFrameworkCore;
using MudBlazorEstoque.Data;
using MudBlazorEstoque.Models;
using MudBlazorEstoque.Services.Interfaces;

namespace MudBlazorEstoque.Services.Implementations;

public class ProdutoService : IProdutoService
{
    private readonly IDbContextFactory<EstoqueDbContext> _fabrica;

    // Injeção de dependência (o "D" do SOLID): o serviço declara do que precisa no
    // construtor e o contêiner entrega a fábrica registrada no Program.cs
    public ProdutoService(IDbContextFactory<EstoqueDbContext> fabrica)
    {
        _fabrica = fabrica;
    }

    public async Task<int> AdicionarAsync(Produto produto)
    {
        await using EstoqueDbContext contexto = await _fabrica.CreateDbContextAsync();

        bool nomeEmUso = await contexto.Produtos.AnyAsync(p => p.Nome == produto.Nome);
        if (nomeEmUso)
        {
            throw new InvalidOperationException($"Já existe um produto chamado {produto.Nome}");
        }

        if (!string.IsNullOrWhiteSpace(produto.CodigoBarras))
        {
            bool codigoBarrasEmUso = await contexto.Produtos.AnyAsync(p => p.CodigoBarras == produto.CodigoBarras);
            if (codigoBarrasEmUso)
            {
                throw new InvalidOperationException($"Já existe um produto com o código de barras {produto.CodigoBarras}");
            }
        }

        bool categoriaExiste = await contexto.Categorias.AnyAsync(c => c.Id == produto.CategoriaId);
        if (!categoriaExiste)
        {
            throw new InvalidOperationException("A categoria informada não existe.");
        }

        bool fornecedorExiste = await contexto.Fornecedores.AnyAsync(f => f.Id == produto.FornecedorId);
        if (!fornecedorExiste)
        {
            throw new InvalidOperationException("O fornecedor informado não existe.");
        }

        // Garante que referências de navegação não tentem ser inseridas novamente pelo EF Core
        produto.Categoria = null;
        produto.Fornecedor = null;

        // Garante a existência do registro de estoque 1:1 associado ao produto
        if (produto.Estoque == null)
        {
            produto.Estoque = new Estoque
            {
                QuantidadeAtual = 0,
                EstoqueMinimo = 0,
                EstoqueMaximo = 9999,
                UltimaAtualizacao = DateTime.Now
            };
        }
        else
        {
            produto.Estoque.UltimaAtualizacao = DateTime.Now;
        }

        contexto.Produtos.Add(produto);
        await contexto.SaveChangesAsync();
        return produto.Id;
    }

    public async Task<bool> AlterarAsync(Produto produto)
    {
        await using EstoqueDbContext contexto = await _fabrica.CreateDbContextAsync();
        Produto? produtoExistente = await contexto.Produtos
            .Include(p => p.Estoque)
            .FirstOrDefaultAsync(p => p.Id == produto.Id);

        if (produtoExistente == null)
        {
            return false;
        }

        bool nomeEmUso = await contexto.Produtos.AnyAsync(p => p.Nome == produto.Nome && p.Id != produto.Id);
        if (nomeEmUso)
        {
            throw new InvalidOperationException($"Já existe um produto chamado {produto.Nome}");
        }

        if (!string.IsNullOrWhiteSpace(produto.CodigoBarras))
        {
            bool codigoBarrasEmUso = await contexto.Produtos.AnyAsync(p => p.CodigoBarras == produto.CodigoBarras && p.Id != produto.Id);
            if (codigoBarrasEmUso)
            {
                throw new InvalidOperationException($"Já existe um produto com o código de barras {produto.CodigoBarras}");
            }
        }

        bool categoriaExiste = await contexto.Categorias.AnyAsync(c => c.Id == produto.CategoriaId);
        if (!categoriaExiste)
        {
            throw new InvalidOperationException("A categoria informada não existe.");
        }

        bool fornecedorExiste = await contexto.Fornecedores.AnyAsync(f => f.Id == produto.FornecedorId);
        if (!fornecedorExiste)
        {
            throw new InvalidOperationException("O fornecedor informado não existe.");
        }

        produtoExistente.Nome = produto.Nome;
        produtoExistente.Descricao = produto.Descricao;
        produtoExistente.CodigoBarras = produto.CodigoBarras;
        produtoExistente.PrecoUnitario = produto.PrecoUnitario;
        produtoExistente.CategoriaId = produto.CategoriaId;
        produtoExistente.FornecedorId = produto.FornecedorId;
        produtoExistente.Ativo = produto.Ativo;

        if (produto.Estoque != null)
        {
            if (produtoExistente.Estoque != null)
            {
                produtoExistente.Estoque.EstoqueMinimo = produto.Estoque.EstoqueMinimo;
                produtoExistente.Estoque.EstoqueMaximo = produto.Estoque.EstoqueMaximo;
                produtoExistente.Estoque.Localizacao = produto.Estoque.Localizacao;
                produtoExistente.Estoque.UltimaAtualizacao = DateTime.Now;
            }
            else
            {
                produtoExistente.Estoque = new Estoque
                {
                    QuantidadeAtual = produto.Estoque.QuantidadeAtual,
                    EstoqueMinimo = produto.Estoque.EstoqueMinimo,
                    EstoqueMaximo = produto.Estoque.EstoqueMaximo,
                    Localizacao = produto.Estoque.Localizacao,
                    UltimaAtualizacao = DateTime.Now
                };
            }
        }

        await contexto.SaveChangesAsync();
        return true;
    }

    public async Task<bool> ExcluirAsync(int id)
    {
        await using EstoqueDbContext contexto = await _fabrica.CreateDbContextAsync();
        Produto? produtoExistente = await contexto.Produtos
            .Include(p => p.Estoque)
            .FirstOrDefaultAsync(p => p.Id == id);

        if (produtoExistente == null)
        {
            return false;
        }

        bool temMovimentacoes = await contexto.Movimentacoes.AnyAsync(m => m.ProdutoId == id);
        if (temMovimentacoes)
        {
            throw new InvalidOperationException("Este produto tem movimentações de estoque e não pode ser excluído. Exclua primeiro as movimentações relacionadas.");
        }

        contexto.Produtos.Remove(produtoExistente);
        await contexto.SaveChangesAsync();
        return true;
    }

    public async Task<IEnumerable<Produto>> ListarTodosAsync()
    {
        await using EstoqueDbContext contexto = await _fabrica.CreateDbContextAsync();
        return await contexto.Produtos
            .AsNoTracking()
            .Include(p => p.Categoria)
            .Include(p => p.Fornecedor)
            .Include(p => p.Estoque)
            .OrderBy(p => p.Nome)
            .ToListAsync();
    }

    public async Task<Produto?> ObterPorIdAsync(int id)
    {
        await using EstoqueDbContext contexto = await _fabrica.CreateDbContextAsync();
        return await contexto.Produtos
            .AsNoTracking()
            .Include(p => p.Categoria)
            .Include(p => p.Fornecedor)
            .Include(p => p.Estoque)
            .FirstOrDefaultAsync(p => p.Id == id);
    }
}
