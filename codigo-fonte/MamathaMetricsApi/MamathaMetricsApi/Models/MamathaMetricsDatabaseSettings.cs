namespace MamathaMetricsApi.Models
{
    public class MamathaMetricsDatabaseSettings
    {
        public string ConnectionString { get; set; } = null!;

        public string DatabaseName { get; set; } = null!;

        public string UsersCollectionName { get; set; } = null!;

        public string ProdutosCollectionName { get; set; } = null!;

        public string InsumosCollectionName { get; set; } = null!;

        public string FornecedoresCollectionName { get; set; } = null!;

        public string ClienteCollectionName { get; set; } = null!;

        public string VendasCollectionName { get; set; } = null!;

        public string TipoProdutosCollectionName { get; set; } = null!;

        public string UnidadeProdutosCollectionName { get; set; } = null!;

        public string DespesasCollectionName { get; set; } = null!;
        public string TipoInsumoCollectionName { get; set; } = null!;
        public string UnidadeInsumoCollectionName { get; set; } = null!;

    }
}
