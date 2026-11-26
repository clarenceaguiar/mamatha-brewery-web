namespace MamathaMetricsApi.Models
{
    public class ItemVenda
    {
        public string ProdutoId { get; set; } = null!;
        public string Produto { get; set; } = null!;
        public int Quantidade { get; set; }
        public decimal PrecoUnit { get; set; }
        public decimal Desconto { get; set; }
        public decimal Total { get; set; }
        public string UnidadeMedida { get; set; } = null!;
    }
}
