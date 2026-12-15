
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using RepoMind.Infrastructure.Persistence;
using RepoMind.Infrastructure.Identity;
using RepoMind.Infrastructure.Services;
using RepoMind.Application.Features.Auth.Interfaces;
using RepoMind.Application.Features.Workspaces.Interfaces;
using RepoMind.Application.Features.Projects.Interfaces;
using RepoMind.Application.Features.Tasks.Interfaces;

namespace RepoMind.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(
        this IServiceCollection services,
        string connectionString)
    {
        // regista a ligação ao postgresql
        services.AddDbContext<RepoMindDbContext>(options =>
            options.UseNpgsql(connectionString));

        // regista o serviço de autenticação
        services.AddScoped<IAuthService, AuthService>();

        // regista o serviço de gestão de workspaces
        services.AddScoped<IWorkspaceService, WorkspaceService>();

        //regista servico de gestao de projetos
        services.AddScoped<IProjectService, ProjectService>();

        // regista o serviço de gestão das tasks
        services.AddScoped<ITaskService, TaskService>();
        return services;
    }
}
