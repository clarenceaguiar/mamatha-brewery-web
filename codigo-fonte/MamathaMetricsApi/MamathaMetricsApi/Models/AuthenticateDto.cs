using System.ComponentModel.DataAnnotations;

namespace MamathaMetricsApi.Models
{
    public class AuthenticateDto
    {
        public string Email { get; set; } = null!;
        public string Password { get; set; } = null!;
    }
}