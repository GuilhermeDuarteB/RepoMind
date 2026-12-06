
using RepoMind.Infrastructure;
using Scalar.AspNetCore;

var builder = WebApplication.CreateBuilder(args);

// Register controllers
builder.Services.AddControllers();

// Register OpenAPI documentation
builder.Services.AddOpenApi();

// Retrieve the database connection string
var connectionString =
    builder.Configuration.GetConnectionString("DefaultConnection")
    ?? throw new InvalidOperationException(
        "Database connection string is missing."
    );

// Register infrastructure services
builder.Services.AddInfrastructure(connectionString);

var app = builder.Build();

// Enable API documentation in development
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapScalarApiReference();
}

// Map controller endpoints
app.MapControllers();

// Start the application
app.Run();
