using Microsoft.EntityFrameworkCore;

using RepoMind.Application.Features.Tasks.DTOs;
using RepoMind.Application.Features.Tasks.Interfaces;
using RepoMind.Domain.Entities;
using RepoMind.Domain.Enums;
using RepoMind.Infrastructure.Persistence;

namespace RepoMind.Infrastructure.Services;

// implementa a gestão das tarefas
public class TaskService : ITaskService
{
    private readonly RepoMindDbContext _context;

    public TaskService(RepoMindDbContext context)
    {
        _context = context;
    }

    // cria uma tarefa dentro de um projeto
    public async Task<TaskResult<TaskResponse>> CreateAsync(
        Guid userId,
        Guid workspaceId,
        Guid projectId,
        CreateTaskRequest request)
    {
        var access = await CheckAccessAsync(
            userId,
            workspaceId,
            true
        );

        if (access != TaskResultStatus.Success)
        {
            return new(access);
        }

        var project = await FindProjectAsync(
            workspaceId,
            projectId
        );

        if (project == null)
        {
            return new(TaskResultStatus.NotFound);
        }

        // impede alterações em projetos arquivados
        if (project.ArchivedAt != null)
        {
            return new(TaskResultStatus.Conflict);
        }

        var task = new ProjectTask
        {
            WorkspaceId = workspaceId,
            ProjectId = projectId,
            Title = request.Title.Trim(),
            Description = request.Description?.Trim(),
            Priority = request.Priority,
            Status = ProjectTaskStatus.Backlog,
            DueAt = request.DueAt?.ToUniversalTime()
        };

        _context.ProjectTasks.Add(task);

        await _context.SaveChangesAsync();

        return new(
            TaskResultStatus.Success,
            ToResponse(task)
        );
    }

    // lista as tarefas não eliminadas de um projeto
    public async Task<TaskResult<List<TaskResponse>>> GetAllAsync(
        Guid userId,
        Guid workspaceId,
        Guid projectId)
    {
        var access = await CheckAccessAsync(
            userId,
            workspaceId,
            false
        );

        if (access != TaskResultStatus.Success)
        {
            return new(access);
        }

        var project = await FindProjectAsync(
            workspaceId,
            projectId
        );

        if (project == null)
        {
            return new(TaskResultStatus.NotFound);
        }

        var tasks = await _context.ProjectTasks
            .AsNoTracking()
            .Where(t =>
                t.WorkspaceId == workspaceId &&
                t.ProjectId == projectId &&
                t.DeletedAt == null
            )
            .OrderByDescending(t => t.CreatedAt)
            .ToListAsync();

        return new(
            TaskResultStatus.Success,
            tasks.Select(ToResponse).ToList()
        );
    }

    // verifica a pertença ao workspace e as permissões
    private async Task<TaskResultStatus> CheckAccessAsync(
        Guid userId,
        Guid workspaceId,
        bool requireWrite)
    {
        var member = await _context.WorkspaceMembers
            .AsNoTracking()
            .FirstOrDefaultAsync(m =>
                m.UserId == userId &&
                m.WorkspaceId == workspaceId
            );

        if (member == null)
        {
            return TaskResultStatus.NotFound;
        }

        bool canWrite = member.Role is
            WorkspaceRole.Owner or
            WorkspaceRole.Admin or
            WorkspaceRole.Member;

        bool canRead =
            canWrite || member.Role == WorkspaceRole.Viewer;

        if (!canRead || (requireWrite && !canWrite))
        {
            return TaskResultStatus.Forbidden;
        }

        return TaskResultStatus.Success;
    }

    // procura um projeto pertencente ao workspace
    private async Task<Project?> FindProjectAsync(
        Guid workspaceId,
        Guid projectId)
    {
        return await _context.Projects
            .AsNoTracking()
            .FirstOrDefaultAsync(p =>
                p.Id == projectId &&
                p.WorkspaceId == workspaceId &&
                p.DeletedAt == null
            );
    }

    // converte a entidade no dto devolvido ao frontend
    private static TaskResponse ToResponse(ProjectTask task)
    {
        return new TaskResponse
        {
            Id = task.Id,
            WorkspaceId = task.WorkspaceId,
            ProjectId = task.ProjectId,
            Title = task.Title,
            Description = task.Description,
            Status = task.Status,
            Priority = task.Priority,
            DueAt = task.DueAt,
            CreatedAt = task.CreatedAt,
            UpdatedAt = task.UpdatedAt
        };
    }
}