using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using SKID2.Server.Data;
using SKID2.Server.Models;
using SKID2.Server.Models.Enums;

namespace SKID2.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _db;
        private readonly IConfiguration _config;
        private readonly PasswordHasher<Employee> _hasher = new PasswordHasher<Employee>();

        public AuthController(AppDbContext db, IConfiguration config)
        {
            _db = db;
            _config = config;
        }

        public record LoginRequest(string Login, string Password);

        public record RegisterRequest(
            string Login, string Password, string? Email, string? Phone,
            string? Position, DateTime? BirthDate,
            string? LastName, string? FirstName, string? MiddleName);

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest req)
        {
            var user = await _db.Employees.FirstOrDefaultAsync(e => e.Login == req.Login);
            if (user is null)
                return Unauthorized(new { message = "Неверный логин или пароль" });

            var verify = _hasher.VerifyHashedPassword(user, user.Password, req.Password);
            if (verify == PasswordVerificationResult.Failed)
                return Unauthorized(new { message = "Неверный логин или пароль" });

            return Ok(new { token = BuildToken(user), user = ToDto(user) });
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterRequest req)
        {
            if (await _db.Employees.AnyAsync(e => e.Login == req.Login))
                return BadRequest(new { message = "Логин уже занят" });

            var fullName = string.Join(" ", new[] { req.LastName, req.FirstName, req.MiddleName }
                .Where(s => !string.IsNullOrWhiteSpace(s)));

            var user = new Employee
            {
                Login = req.Login,
                Password = _hasher.HashPassword(new Employee(), req.Password),
                Role = UserRole.Employee,
                Email = req.Email,
                Phone = req.Phone,
                Position = req.Position ?? string.Empty,
                BirthDate = req.BirthDate,
                LastName = req.LastName,
                FirstName = req.FirstName,
                MiddleName = req.MiddleName,
                FullName = fullName
            };

            _db.Employees.Add(user);
            await _db.SaveChangesAsync();

            return Ok(new { token = BuildToken(user), user = ToDto(user) });
        }

        [Authorize]
        [HttpGet("me")]
        public async Task<IActionResult> Me()
        {
            var idClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (!long.TryParse(idClaim, out var id)) return Unauthorized();

            var user = await _db.Employees.FindAsync(id);
            return user is null ? Unauthorized() : Ok(ToDto(user));
        }

        private string BuildToken(Employee user)
        {
            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["Jwt:Key"]!));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var claims = new[]
            {
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(ClaimTypes.Name, user.Login),
            new Claim(ClaimTypes.Role, user.Role)
        };

            var token = new JwtSecurityToken(
                issuer: _config["Jwt:Issuer"],
                audience: _config["Jwt:Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddDays(7),
                signingCredentials: creds);

            return new JwtSecurityTokenHandler().WriteToken(token);
        }

        private static object ToDto(Employee u) => new
        {
            id = u.Id,
            login = u.Login,
            role = u.Role,
            fullName = u.FullName,
            position = u.Position,
            email = u.Email,
            phone = u.Phone,
            birthDate = u.BirthDate,
            firstName = u.FirstName,
            lastName = u.LastName,
            middleName = u.MiddleName
        };
    }
}
