namespace RepoMind.Application.Features.Tasks.DTOs;

// define os resultados possíveis das operações
public enum TaskResultStatus
{
    Success,
    NotFound,
    Forbidden,
    Conflict
}

// representa o resultado e os dados da operação
public record TaskResult<T>(
    TaskResultStatus Status,
    T? Value = null
) where T : class;