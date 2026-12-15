using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;
using RepoMind.Domain.Enums;

namespace RepoMind.Application.Features.Tasks.DTOs;

// define os dados necessários para criar uma tarefa
public class CreateTaskRequest
{
    [Required]
    [MaxLength(160)]
    public string Title { get; set; } = string.Empty;

    [MaxLength(2000)]
    public string? Description { get; set; }

    [EnumDataType(typeof(TaskPriority))]
    [JsonConverter(typeof(JsonStringEnumConverter<TaskPriority>))]
    public TaskPriority Priority { get; set; }
        = TaskPriority.Medium;

    public DateTimeOffset? DueAt { get; set; }
}