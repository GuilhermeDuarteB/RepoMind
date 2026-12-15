using RepoMind.Domain.Enums;

namespace RepoMind.Domain.Entities;

// representa uma tarefa associada a um projeto
public class ProjectTask
{
    public Guid Id { get; set; } = Guid.NewGuid();

    public Guid WorkspaceId { get; set; }

    public Guid ProjectId { get; set; }

    public string Title { get; set; } = string.Empty;

    public string? Description { get; set; }

    public ProjectTaskStatus Status { get; set; }
        = ProjectTaskStatus.Backlog;

    public TaskPriority Priority { get; set; }
        = TaskPriority.Medium;

    public DateTimeOffset? DueAt { get; set; }

    public DateTimeOffset CreatedAt { get; set; }
        = DateTimeOffset.UtcNow;

    public DateTimeOffset UpdatedAt { get; set; }
        = DateTimeOffset.UtcNow;

    public DateTimeOffset? DeletedAt { get; set; }
}