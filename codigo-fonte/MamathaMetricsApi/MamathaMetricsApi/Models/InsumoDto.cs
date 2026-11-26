using MongoDB.Bson.Serialization.Attributes;
using MongoDB.Bson;
using System; 

namespace MamathaMetricsApi.Models
{
    public class InsumoDto
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }

        public string Nome { get; set; } = null!;
        public string Tipo { get; set; } = null!;
        public string Unidade { get; set; } = null!;
        public string Descricao { get; set; } = null!;

      
        public double Quantidade { get; set; }
        

        public string Fornecedor { get; set; } = null!;

        [BsonRepresentation(BsonType.Decimal128)]
        public decimal Valor { get; set; } 

        public DateTime Validade { get; set; }
        public DateTime DataRegistro { get; set; }
    }
}