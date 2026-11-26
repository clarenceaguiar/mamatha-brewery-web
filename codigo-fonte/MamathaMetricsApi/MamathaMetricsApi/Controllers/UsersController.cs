using MamathaMetricsApi.Models;
using MamathaMetricsApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace MamathaMetricsApi.Controllers;

[Authorize(Roles = "Admin")]
[ApiController]
[Route("api/[controller]")]
public class UsersController : ControllerBase
{
    private readonly UsersService _usersService;
    private readonly IWebHostEnvironment _env;

    public UsersController(UsersService usersService, IWebHostEnvironment env)
    {
        _env = env;
        _usersService = usersService;
    }

    [Authorize(Roles = "Admin")]
    [HttpGet]
    public async Task<ActionResult<List<UserResponseDto>>> GetAll()
    {
        var users = await _usersService.GetAllAsync();
        return users.Select(u => new UserResponseDto
        {
            Id = u.Id!,
            Name = u.Name,
            Email = u.Email,
            Phone = u.Phone,
            Role = u.Role
        }).ToList();
    }

    [Authorize(Roles = "Admin")]
    [HttpGet("{id:length(24)}")]
    public async Task<ActionResult<UserResponseDto>> GetById(string id)
    {
        var user = await _usersService.GetByIdAsync(id);
        if (user == null) return NotFound();

        return new UserResponseDto
        {
            Id = user.Id!,
            Name = user.Name,
            Email = user.Email,
            Phone = user.Phone,
            Role = user.Role
        };
    }

    public class UpdateUserRequest
    {
        public string? Name { get; set; }
        public string? Email { get; set; }
        public string? Phone { get; set; }
        public UserRole? Role { get; set; }
        public string? Password { get; set; }
    }

    [Authorize(Roles = "Admin")]
    [HttpPut("{id:length(24)}")]
    public async Task<IActionResult> Update(string id, [FromBody] UpdateUserRequest request)
    {
        var user = await _usersService.GetByIdAsync(id);
        if (user == null) return NotFound();

        var updatedUser = new UserDto
        {
            Id = id,
            Name = request.Name ?? user.Name,
            Email = request.Email ?? user.Email,
            Phone = request.Phone ?? user.Phone,
            Role = request.Role ?? user.Role,
            PasswordHash = request.Password
        };

        await _usersService.UpdateAsync(id, updatedUser);
        return NoContent();
    }

    [Authorize(Roles = "Admin")]
    [HttpDelete("{id:length(24)}")]
    public async Task<IActionResult> Delete(string id)
    {
        var user = await _usersService.GetByIdAsync(id);

        if (user == null)
            return NotFound($"Usuário com ID {id} não encontrado.");

        await _usersService.RemoveAsync(id);

        return NoContent();
    }

    [AllowAnonymous]
    [HttpPost("register")]
    public async Task<ActionResult<UserResponseDto>> Register([FromBody] RegisterUserDto model)
    {
        var user = await _usersService.CreateAsync(model);
        return CreatedAtAction(nameof(GetById), new { id = user.Id }, new UserResponseDto
        {
            Id = user.Id!,
            Name = user.Name,
            Email = user.Email,
            Phone = user.Phone,
            Role = user.Role
        });
    }

    [AllowAnonymous]
    [HttpPost("authenticate")]
    public async Task<IActionResult> Authenticate([FromBody] AuthenticateDto model)
    {
        var tokenResponse = await _usersService.AuthenticateAsync(model.Email, model.Password);
        if (tokenResponse == null) return Unauthorized();

        var refreshToken = tokenResponse.RefreshToken;

        var cookieOptions = new CookieOptions
        {
            HttpOnly = true,
            Secure = true,
            SameSite = SameSiteMode.None,
            Expires = DateTime.UtcNow.AddDays(1)
        };

        Response.Cookies.Append("refreshToken", refreshToken, cookieOptions);

        return Ok(new { jwtToken = tokenResponse.JwtToken });
    }

    [AllowAnonymous]
    [HttpPost("refresh-token")]
    public async Task<IActionResult> RefreshToken()
    {
        if (!Request.Cookies.TryGetValue("refreshToken", out var refreshToken) || string.IsNullOrWhiteSpace(refreshToken))
            return Unauthorized("Refresh token not found");

        var tokenResponse = await _usersService.RefreshTokenAsync(refreshToken);
        if (tokenResponse == null) return Unauthorized("Invalid refresh token");

        var cookieOptions = new CookieOptions
        {
            HttpOnly = true,
            Secure = true,
            SameSite = SameSiteMode.None,
            Expires = DateTime.UtcNow.AddDays(1)
        };
        Response.Cookies.Append("refreshToken", tokenResponse.RefreshToken, cookieOptions);

        return Ok(new { jwtToken = tokenResponse.JwtToken });
    }

    [AllowAnonymous]
    [HttpPost("logout")]
    public async Task<IActionResult> Logout()
    {
        if (!Request.Cookies.TryGetValue("refreshToken", out var refreshToken) || string.IsNullOrWhiteSpace(refreshToken))
        {
            return BadRequest("No refresh token found");
        }

        var revoked = await _usersService.RevokeRefreshTokenAsync(refreshToken);
        Response.Cookies.Delete("refreshToken");

        if (!revoked)
            return NotFound("Refresh token not found");

        return NoContent();
    }

}