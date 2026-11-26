using MamathaMetricsApi.Models;
using MamathaMetricsApi.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.Configure<MamathaMetricsDatabaseSettings>(
    builder.Configuration.GetSection("MamathaMetricsDatabaseSettings"));

builder.Services.AddSingleton<UsersService>();
builder.Services.AddScoped<ProdutosService>();
builder.Services.AddScoped<InsumosService>();
builder.Services.AddScoped<FornecedoresService>();
builder.Services.AddSingleton<ClienteService>();
builder.Services.AddScoped<VendasService>();
builder.Services.AddScoped<TipoProdutosService>();
builder.Services.AddScoped<UnidadeProdutosService>();
builder.Services.AddScoped<DespesasService>();
builder.Services.AddScoped<TipoInsumoService>();
builder.Services.AddScoped<UnidadeInsumoService>();



builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter());
        options.JsonSerializerOptions.PropertyNameCaseInsensitive = true;
    });
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var key = Encoding.ASCII.GetBytes(builder.Configuration["Jwt:Secret"]);

builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.RequireHttpsMetadata = false;
    options.SaveToken = true;
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = false,
        ValidateAudience = false,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        IssuerSigningKey = new SymmetricSecurityKey(key)
    };
});

var MyAllowSpecificOrigins = "_myAllowSpecificOrigins";

builder.Services.AddCors(options =>
{
    options.AddPolicy(name: MyAllowSpecificOrigins,
        policy =>
        {
            policy.WithOrigins(
                "https://localhost:5173",
                "https://mamathametrics-hml.onrender.com" 
            )
            .AllowAnyMethod()
            .AllowAnyHeader()
            .AllowCredentials();
        });
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseRouting();

app.UseCors(MyAllowSpecificOrigins);

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.MapMethods("/health", new[] { "GET", "HEAD" }, () => Results.Ok("Healthy"));

app.Run();
