using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace MamathaMetricsApi.Models
{
    public class ProdutoDto
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }
        public string Lote { get; set; } = null!;
        public string Nome { get; set; } = null!;
        public string Tipo { get; set; } = null!;
        public string Descricao { get; set; } = null!;
        public string Quantidade { get; set; } = null!;
        public string Unidade { get; set; } = null!;
        public DateTime Validade { get; set; }
        public DateTime DataRegistro { get; set; }

    }
}
