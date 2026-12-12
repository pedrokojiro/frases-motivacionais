using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MudBlazorEstoque.Models
{
    public class Categoria
    {
        [Key]
        public int Id { get; set; }
        [Required, MaxLength(100)]
        public string Nome { get; set; } = "";
        [MaxLength(500)]
        public string? Descricao {  get; set; }
        // No script SQL a coluna se chama "Ativa"
        [Column("Ativa")]
        public bool Ativo { get; set; } = true;

        // Lado "um" do 1:N: não vira coluna
        public ICollection<Produto> Produtos
        { get; set; } = [];
    }
}
