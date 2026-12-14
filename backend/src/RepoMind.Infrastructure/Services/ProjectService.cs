using Microsoft.EntityFrameworkCore;

using RepoMind.Application.Features.Projects.DTOs;
using RepoMind.Application.Features.Projects.Interfaces;
using RepoMind.Domain.Entities;
using RepoMind.Domain.Enums;
using RepoMind.Infrastructure.Persistence;

namespace RepoMind.Infrastructure.Services;

// implementa a gestão dos projetos
public class ProjectService : IProjectService
{
    private readonly RepoMindDbContext _context;

    // define os papéis que podem consultar projetos
    private static readonly WorkspaceRole[] ReadRoles =
    [
        WorkspaceRole.Owner,
        WorkspaceRole.Admin,
        WorkspaceRole.Member,
        WorkspaceRole.Viewer
    ];

    // define os papéis que podem criar e editar projetos
    private static readonly WorkspaceRole[] WriteRoles =
    [
        WorkspaceRole.Owner,
        WorkspaceRole.Admin,
        WorkspaceRole.Member
    ];

    // define os papéis que podem eliminar projetos
    private static readonly WorkspaceRole[] DeleteRoles =
    [
        WorkspaceRole.Owner,
        WorkspaceRole.Admin
    ];

    public ProjectService(RepoMindDbContext context)
    {
        _context = context;
    }

    // cria um projeto
    public async Task<ProjectResult<ProjectResponse>> CreateAsync(
        Guid userId,
        Guid workspaceId,
        CreateProjectRequest request)
    {
        var access = await CheckAccessAsync(
            userId,
            workspaceId,
            WriteRoles
        );

        if (access != ProjectResultStatus.Success)
        {
            return new(access);
        }

        var project = new Project
        {
            WorkspaceId = workspaceId,
            Name = request.Name.Trim(),
            Description = request.Description?.Trim()
        };

        _context.Projects.Add(project);

        await _context.SaveChangesAsync();

        return new(
            ProjectResultStatus.Success,
            ToResponse(project)
        );
    }

    // lista os projetos não eliminados
    public async Task<ProjectResult<List<ProjectResponse>>> GetAllAsync(
        Guid userId,
        Guid workspaceId)
    {
        var access = await CheckAccessAsync(
            userId,
            workspaceId,
            ReadRoles
        );

        if (access != ProjectResultStatus.Success)
        {
            return new(access);
        }

        var projects = await _context.Projects
            .AsNoTracking()
            .Where(p =>
                p.WorkspaceId == workspaceId &&
                p.DeletedAt == null
            )
            .OrderByDescending(p => p.CreatedAt)
            .ToListAsync();

        return new(
            ProjectResultStatus.Success,
            projects.Select(ToResponse).ToList()
        );
    }

    // consulta um projeto específico
    public async Task<ProjectResult<ProjectResponse>> GetByIdAsync(
        Guid userId,
        Guid workspaceId,
        Guid projectId)
    {
        var access = await CheckAccessAsync(
            userId,
            workspaceId,
            ReadRoles
        );

        if (access != ProjectResultStatus.Success)
        {
            return new(access);
        }

        var project = await FindProjectAsync(
            workspaceId,
            projectId
        );

        if (project == null)
        {
            return new(ProjectResultStatus.NotFound);
        }

        return new(
            ProjectResultStatus.Success,
            ToResponse(project)
        );
    }

    // atualiza os dados de um projeto
    public async Task<ProjectResult<ProjectResponse>> UpdateAsync(
        Guid userId,
        Guid workspaceId,
        Guid projectId,
        UpdateProjectRequest request)
    {
        var access = await CheckAccessAsync(
            userId,
            workspaceId,
            WriteRoles
        );

        if (access != ProjectResultStatus.Success)
        {
            return new(access);
        }

        var project = await FindProjectAsync(
            workspaceId,
            projectId
        );

        if (project == null)
        {
            return new(ProjectResultStatus.NotFound);
        }

        if (project.ArchivedAt != null)
        {
            return new(ProjectResultStatus.Conflict);
        }

        project.Name = request.Name.Trim();
        project.Description = request.Description?.Trim();
        project.UpdatedAt = DateTimeOffset.UtcNow;

        await _context.SaveChangesAsync();

        return new(
            ProjectResultStatus.Success,
            ToResponse(project)
        );
    }

    // elimina logicamente um projeto
    public async Task<ProjectResultStatus> DeleteAsync(
        Guid userId,
        Guid workspaceId,
        Guid projectId)
    {
        var access = await CheckAccessAsync(
            userId,
            workspaceId,
            DeleteRoles
        );

        if (access != ProjectResultStatus.Success)
        {
            return access;
        }

        var project = await FindProjectAsync(
            workspaceId,
            projectId
        );

        if (project == null)
        {
            return ProjectResultStatus.NotFound;
        }

        project.DeletedAt = DateTimeOffset.UtcNow;
        project.UpdatedAt = DateTimeOffset.UtcNow;

        await _context.SaveChangesAsync();

        return ProjectResultStatus.Success;
    }

    // verifica se o utilizador pertence ao workspace e tem permissão
    private async Task<ProjectResultStatus> CheckAccessAsync(
        Guid userId,
        Guid workspaceId,
        WorkspaceRole[] allowedRoles)
    {
        var member = await _context.WorkspaceMembers
            .AsNoTracking()
            .FirstOrDefaultAsync(m =>
                m.UserId == userId &&
                m.WorkspaceId == workspaceId
            );

        if (member == null)
        {
            return ProjectResultStatus.NotFound;
        }

        if (!allowedRoles.Contains(member.Role))
        {
            return ProjectResultStatus.Forbidden;
        }

        return ProjectResultStatus.Success;
    }

    // procura um projeto pertencente ao workspace
    private async Task<Project?> FindProjectAsync(
        Guid workspaceId,
        Guid projectId)
    {
        return await _context.Projects
            .FirstOrDefaultAsync(p =>
                p.Id == projectId &&
                p.WorkspaceId == workspaceId &&
                p.DeletedAt == null
            );
    }

    // converte a entidade no dto devolvido ao frontend
    private static ProjectResponse ToResponse(Project project)
    {
        return new ProjectResponse
        {
            Id = project.Id,
            WorkspaceId = project.WorkspaceId,
            Name = project.Name,
            Description = project.Description,
            CreatedAt = project.CreatedAt,
            UpdatedAt = project.UpdatedAt,
            ArchivedAt = project.ArchivedAt
        };
    }
}