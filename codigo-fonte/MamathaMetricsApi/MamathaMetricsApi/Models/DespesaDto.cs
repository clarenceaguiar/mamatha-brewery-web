using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace MamathaMetricsApi.Models
{
    public class DespesaDto
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }
        public string Tipo { get; set; } = null!;
        public string Valor { get; set; } = null!;
        public DateTime? DataDespesa { get; set; }
        public string Fornecedor { get; set; } = null!;
        public string FormaPagamento { get; set; } = null!;
        public string StatusPagamento { get; set; } = null!;
        public DateTime? DataVencimento { get; set; }
        public DateTime? DataPagamento { get; set; }
        public string Observacoes { get; set; } = null!;
        public string NumeroNota { get; set; } = null!;
        public string ChaveNota { get; set; } = null!;




    }
}
