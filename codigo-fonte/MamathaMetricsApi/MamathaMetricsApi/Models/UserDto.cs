using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace MamathaMetricsApi.Models
{
    public enum UserRole
    {
        Admin,
        Vendas,
        Operacao
    }

    public class UserDto
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }

        public string Name { get; set; } = null!;
        public string Email { get; set; } = null!;
        public string PasswordHash { get; set; } = null!;
        public string Phone { get; set; } = null!;
        public UserRole Role { get; set; } = UserRole.Admin;
    }

}