using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace MamathaMetricsApi.Models
{
    public class TipoProdutoDto
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }
        public string Tipo { get; set; } = null!;


    }
}
