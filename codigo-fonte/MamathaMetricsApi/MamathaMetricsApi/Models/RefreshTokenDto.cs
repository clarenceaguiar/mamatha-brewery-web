using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace MamathaMetricsApi.Models
{
    public class RefreshTokenDto
    {

        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }

        public string UserId { get; set; } = null!;
        public string Token { get; set; } = null!;
        public DateTime ExpiryDate { get; set; }
        public bool IsRevoked { get; set; } = false;

    }
}
