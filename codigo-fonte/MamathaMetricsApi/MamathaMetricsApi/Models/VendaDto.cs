using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace MamathaMetricsApi.Models
{
    public class VendaDto
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }

        public DateTime DataVenda { get; set; }

        public string NomeCliente { get; set; } = null!;
        public List<ItemVenda> Itens { get; set; } = new List<ItemVenda>();

        public string FormaDePgto { get; set; } = null!;

        public decimal Total { get; set; }

        public string Vendedor { get; set; } = null!;
        public string Transportadora { get; set; } = null!;
        public string Status { get; set; } = null!;
    }
}
