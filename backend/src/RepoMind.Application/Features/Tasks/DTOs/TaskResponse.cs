using System.Text.Json.Serialization;
using RepoMind.Domain.Enums;

namespace RepoMind.Application.Features.Tasks.DTOs;

// define os dados das tarefas devolvidos ao frontend
public class TaskResponse
{
    public Guid Id { get; set; }

    public Guid WorkspaceId { get; set; }

    public Guid ProjectId { get; set; }

    public string Title { get; set; } = string.Empty;

    public string? Description { get; set; }

    [JsonConverter(typeof(JsonStringEnumConverter<ProjectTaskStatus>))]
    public ProjectTaskStatus Status { get; set; }

    [JsonConverter(typeof(JsonStringEnumConverter<TaskPriority>))]
    public TaskPriority Priority { get; set; }

    public DateTimeOffset? DueAt { get; set; }

    public DateTimeOffset CreatedAt { get; set; }

    public DateTimeOffset UpdatedAt { get; set; }
}