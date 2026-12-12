using MudBlazorEstoque.Models;

namespace MudBlazorEstoque.Services.Interfaces
{
    public interface IProdutoService
    {
        // Lista todas as Produtos em ordem alfabética
        Task<IEnumerable<Produto>> ListarTodosAsync();

        // Busca uma Produto pelo Id; devolve null quando não existe
        Task<Produto?> ObterPorIdAsync(int id);

        // Inclui a Produto e devolve o Id gerado pelo banco
        Task<int> AdicionarAsync(Produto produto);

        // Altera a Produto; devolve false quando o Id não existe
        Task<bool> AlterarAsync(Produto produto);

        // Exclui a Produto; devolve false quando o Id não existe
        Task<bool> ExcluirAsync(int id);
    }
}
