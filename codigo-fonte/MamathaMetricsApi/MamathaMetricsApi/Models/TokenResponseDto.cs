namespace MamathaMetricsApi.Models
{
    public class TokenResponseDto
    {

        public string JwtToken { get; set; } = null!;
        public string RefreshToken { get; set; } = null!;

    }
}
