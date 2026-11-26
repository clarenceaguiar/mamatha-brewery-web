using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;
using System.ComponentModel.DataAnnotations;

namespace MamathaMetricsApi.Models
{
    public class FornecedorDto
    {
        [BsonId]
        [BsonRepresentation(BsonType.ObjectId)]
        public string? Id { get; set; }
        [Required]
        public string RazaoSocial { get; set; } = null!;
        public string NomeFantasia { get; set; } = null!;
        [Required]
        public string Cnpj { get; set; } = null!;
        public string InscricaoMunicipal { get; set; } = null!;
        [Required]
        public string Endereco { get; set; } = null!;
        public string Telefone { get; set; } = null!;
        public string Email { get; set; } = null!;
        public string Representante { get; set; } = null!;
        public string CpfRepresentante { get; set; } = null!;
        public string TelefoneRepresentante { get; set; } = null!;
        public string EmailRepresentante { get; set; } = null!;
        public TipoFornecimento Tipo { get; set; }
        [Required]
        public DateTime DataRegistro { get; set; }
    }

    public enum TipoFornecimento
    {
        MateriaPrima,
        Equipamentos,
        Serviços,
        Outros
    }
}
