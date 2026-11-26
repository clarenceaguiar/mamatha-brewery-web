namespace MamathaMetricsApi.Models
{
    public class UserResponseDto
    {

        public string Id { get; set; } = null!;
        public string Name { get; set; } = null!;
        public string Email { get; set; } = null!;
        public string Phone { get; set; } = null!;
        public UserRole Role { get; set; }

    }
}
