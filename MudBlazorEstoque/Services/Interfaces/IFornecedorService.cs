using MudBlazorEstoque.Models;

namespace MudBlazorEstoque.Services.Interfaces
{
    public interface IFornecedorService
    {
        // Lista todas os fornecedores em ordem alfabética
        Task<IEnumerable<Fornecedor>> ListarTodosAsync();

        // Busca uma fornecedor pelo Id; devolve null quando não existe
        Task<Fornecedor?> ObterPorIdAsync(int id);

        // Inclui a fornecedor e devolve o Id gerado pelo banco
        Task<int> AdicionarAsync(Fornecedor fornecedor);

        // Altera a fornecedor; devolve false quando o Id não existe
        Task<bool> AlterarAsync(Fornecedor fornecedor);

        // Exclui a fornecedor; devolve false quando o Id não existe
        Task<bool> ExcluirAsync(int id);
    }
}
