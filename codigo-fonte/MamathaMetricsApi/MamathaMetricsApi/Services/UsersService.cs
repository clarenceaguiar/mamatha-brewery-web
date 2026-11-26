using BCrypt.Net;
using MamathaMetricsApi.Models;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using MongoDB.Driver;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;

namespace MamathaMetricsApi.Services;

public class UsersService
{
    private readonly IMongoCollection<UserDto> _usersCollection;
    private readonly IMongoCollection<RefreshTokenDto> _refreshTokensCollection;
    private readonly IConfiguration _configuration;

    public UsersService(
    IOptions<MamathaMetricsDatabaseSettings> settings,
    IConfiguration configuration)
    {
        var client = new MongoClient(settings.Value.ConnectionString);
        var database = client.GetDatabase(settings.Value.DatabaseName);
        _usersCollection = database.GetCollection<UserDto>(settings.Value.UsersCollectionName);
        _refreshTokensCollection = database.GetCollection<RefreshTokenDto>("RefreshTokens");
        _configuration = configuration;

        CreateTtlIndex();
    }

    private void CreateTtlIndex()
    {
        var indexKeysDefinition = Builders<RefreshTokenDto>.IndexKeys.Ascending(x => x.ExpiryDate);
        var indexOptions = new CreateIndexOptions
        {
            ExpireAfter = TimeSpan.Zero
        };

        _refreshTokensCollection.Indexes.CreateOne(
            new CreateIndexModel<RefreshTokenDto>(indexKeysDefinition, indexOptions));
    }
    public async Task<List<UserDto>> GetAllAsync() =>
        await _usersCollection.Find(_ => true).ToListAsync();

    public async Task<UserDto?> GetByIdAsync(string id) =>
        await _usersCollection.Find(x => x.Id == id).FirstOrDefaultAsync();

    public async Task<UserDto> CreateAsync(RegisterUserDto dto)
    {
        var passwordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password);

        var newUser = new UserDto
        {
            Name = dto.Name,
            Email = dto.Email,
            PasswordHash = passwordHash,
            Phone = dto.Phone,
            Role = dto.Role
        };

        await _usersCollection.InsertOneAsync(newUser);
        return newUser;
    }

    public async Task UpdateAsync(string id, UserDto updatedUser)
    {
        var existingUser = await _usersCollection.Find(x => x.Id == id).FirstOrDefaultAsync();
        if (existingUser == null)
            return;

        existingUser.Name = updatedUser.Name ?? existingUser.Name;
        existingUser.Email = updatedUser.Email ?? existingUser.Email;
        existingUser.Phone = updatedUser.Phone ?? existingUser.Phone;
        existingUser.Role = updatedUser.Role;

        if (!string.IsNullOrWhiteSpace(updatedUser.PasswordHash))
        {
            existingUser.PasswordHash = BCrypt.Net.BCrypt.HashPassword(updatedUser.PasswordHash);
        }

        await _usersCollection.ReplaceOneAsync(x => x.Id == id, existingUser);
    }

    public async Task RemoveAsync(string id)
    {
        await _usersCollection.DeleteOneAsync(x => x.Id == id);
        await _refreshTokensCollection.DeleteManyAsync(x => x.UserId == id);
    }

    public async Task<TokenResponseDto?> AuthenticateAsync(string email, string password)
    {
        var user = await _usersCollection.Find(x => x.Email == email).FirstOrDefaultAsync();
        if (user == null || !BCrypt.Net.BCrypt.Verify(password, user.PasswordHash))
            return null;

        var jwt = GenerateJwtToken(user);
        var refresh = await GenerateRefreshTokenAsync(user.Id!);

        return new TokenResponseDto
        {
            JwtToken = jwt,
            RefreshToken = refresh
        };
    }

    private string GenerateJwtToken(UserDto user)
    {
        var tokenHandler = new JwtSecurityTokenHandler();
        var key = Encoding.ASCII.GetBytes(_configuration["Jwt:Secret"]);

        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, user.Id!),
            new Claim(ClaimTypes.Email, user.Email),
            new Claim(ClaimTypes.Role, user.Role.ToString())
        };

        var tokenDescriptor = new SecurityTokenDescriptor
        {
            Subject = new ClaimsIdentity(claims),
            Expires = DateTime.UtcNow.AddMinutes(15),
            SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
        };

        var token = tokenHandler.CreateToken(tokenDescriptor);
        return tokenHandler.WriteToken(token);
    }

    private async Task<string> GenerateRefreshTokenAsync(string userId)
    {
        var refreshToken = new RefreshTokenDto
        {
            UserId = userId,
            Token = Convert.ToBase64String(RandomNumberGenerator.GetBytes(64)),
            ExpiryDate = DateTime.UtcNow.AddDays(1)
        };

        await _refreshTokensCollection.InsertOneAsync(refreshToken);
        return refreshToken.Token;
    }

    public async Task<TokenResponseDto?> RefreshTokenAsync(string refreshToken)
    {
        var storedToken = await _refreshTokensCollection.Find(x => x.Token == refreshToken && !x.IsRevoked).FirstOrDefaultAsync();
        if (storedToken == null || storedToken.ExpiryDate < DateTime.UtcNow)
            return null;

        var user = await _usersCollection.Find(x => x.Id == storedToken.UserId).FirstOrDefaultAsync();
        if (user == null)
            return null;

        var newJwt = GenerateJwtToken(user);

        return new TokenResponseDto
        {
            JwtToken = newJwt,
            RefreshToken = refreshToken
        };
    }

    public async Task<bool> RevokeRefreshTokenAsync(string refreshToken)
    {
        var token = await _refreshTokensCollection.Find(x => x.Token == refreshToken).FirstOrDefaultAsync();
        if (token == null)
            return false;

        var deleteResult = await _refreshTokensCollection.DeleteOneAsync(x => x.Token == refreshToken);
        return deleteResult.DeletedCount > 0;
    }
}