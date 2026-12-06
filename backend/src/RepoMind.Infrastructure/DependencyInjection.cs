
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using RepoMind.Infrastructure.Persistence;

namespace RepoMind.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(
        this IServiceCollection services,
        string connectionString)
    {
        services.AddDbContext<RepoMindDbContext>(options =>
            options.UseNpgsql(connectionString));

        return services;
    }
}
