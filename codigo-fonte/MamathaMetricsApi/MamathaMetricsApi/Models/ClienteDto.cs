using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using System.ComponentModel.DataAnnotations;

namespace MamathaMetricsApi.Models
{
    public class ClienteDto
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }

        [Required(ErrorMessage = "O campo Nome é obrigatório.")]
        public string Nome { get; set; } = null!;

        [Required(ErrorMessage = "O campo CPF/CNPJ é obrigatório.")]
        public string CpfCnpj { get; set; } = null!;

        public string Endereco { get; set; } = null!;

        [Required(ErrorMessage = "O campo Telefone é obrigatório.")]
        public string Telefone { get; set; } = null!;

        public DateTime DataRegistro { get; set; }
    }
}
