using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using SKID2.Server.Data;
using System.Text;
using Microsoft.IdentityModel.Tokens;

namespace SKID2.Server
{
    public class Program
    {
        public static async Task Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            builder.WebHost.UseUrls("http://localhost:5000");

            builder.Services.AddControllers();
            builder.Services.AddDbContext<AppDbContext>(options =>
                options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

            var jwtKey = builder.Configuration["Jwt:Key"]!;
            builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
                .AddJwtBearer(options =>
                {
                    options.TokenValidationParameters = new TokenValidationParameters
                    {
                        ValidateIssuer = true,
                        ValidateAudience = true,
                        ValidateLifetime = true,
                        ValidateIssuerSigningKey = true,
                        ValidIssuer = builder.Configuration["Jwt:Issuer"],
                        ValidAudience = builder.Configuration["Jwt:Audience"],
                        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey))
                    };
                });
            builder.Services.AddAuthorization();

            builder.Services.AddCors(o => o.AddPolicy("Next", p =>
                p.WithOrigins("http://localhost:3000")
                .AllowAnyHeader()
                .AllowAnyMethod()));

            builder.Services.AddScoped<ContractService>();

            var app = builder.Build();

            using (var scope = app.Services.CreateScope())
            {
                var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
                await DbSeeder.SeedAsync(db);
            }

            app.MapGet("/health", () => Results.Ok("ok"));
            app.MapGet("/info", (IWebHostEnvironment env) => Results.Ok(new
            {
                name = "SKID2.Server",
                environment = env.EnvironmentName,
                version = "ЛР7"
            }));

            app.UseExceptionHandler(errorApp =>
            {
                errorApp.Run(async context =>
                {
                    var ex = context.Features.Get<Microsoft.AspNetCore.Diagnostics.IExceptionHandlerFeature>()?.Error;
                    var logger = context.RequestServices.GetRequiredService<ILogger<Program>>();
                    logger.LogError(ex, "Unhandled error: {Path}", context.Request.Path);
                    context.Response.StatusCode = 500;
                    context.Response.ContentType = "application/problem+json";
                    await context.Response.WriteAsJsonAsync(new
                    {
                        type = "https://tools.ietf.org/html/rfc9110#section-15.6.1",
                        title = "Внутренняя ошибка сервера",
                        status = 500
                    });
                });
            });

            builder.Services.AddCors(o => o.AddPolicy("Next", p =>
            p.WithOrigins("http://localhost:5173")
            .AllowAnyHeader()
            .AllowAnyMethod()));

            app.UseCors("Next");
            app.UseAuthentication();
            app.UseAuthorization();
            app.MapControllers();

            app.UseExceptionHandler(errorApp =>
            {
                errorApp.Run(async context =>
                {
                    var ex = context.Features.Get<Microsoft.AspNetCore.Diagnostics.IExceptionHandlerFeature>()?.Error;
                    var logger = context.RequestServices.GetRequiredService<ILogger<Program>>();
                    logger.LogError(ex, "Unhandled error: {Path}", context.Request.Path);
                    context.Response.StatusCode = 500;
                    context.Response.ContentType = "application/problem+json";
                    await context.Response.WriteAsJsonAsync(new
                    {
                        type = "https://tools.ietf.org/html/rfc9110#section-15.6.1",
                        title = "Внутренняя ошибка сервера",
                        status = 500
                    });
                });
            });

            app.Run();
        }
    }
}
