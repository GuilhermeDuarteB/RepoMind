
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using RepoMind.Infrastructure.Persistence;
using RepoMind.Infrastructure.Identity;
using RepoMind.Application.Features.Auth.Interfaces;

namespace RepoMind.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(
        this IServiceCollection services,
        string connectionString)
    {
        // Regista a ligação ao PostgreSQL.
        services.AddDbContext<RepoMindDbContext>(options =>
            options.UseNpgsql(connectionString));

        // Regista a implementação do serviço de autenticação.
        services.AddScoped<IAuthService, AuthService>();

        return services;
    }
}
