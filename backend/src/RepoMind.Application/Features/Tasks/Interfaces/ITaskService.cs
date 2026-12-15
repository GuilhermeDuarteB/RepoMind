using RepoMind.Application.Features.Tasks.DTOs;

namespace RepoMind.Application.Features.Tasks.Interfaces;

// define as operações de gestão das tarefas
public interface ITaskService
{
    // cria uma tarefa dentro de um projeto
    Task<TaskResult<TaskResponse>> CreateAsync(
        Guid userId,
        Guid workspaceId,
        Guid projectId,
        CreateTaskRequest request
    );

    // lista as tarefas de um projeto
    Task<TaskResult<List<TaskResponse>>> GetAllAsync(
        Guid userId,
        Guid workspaceId,
        Guid projectId
    );
}