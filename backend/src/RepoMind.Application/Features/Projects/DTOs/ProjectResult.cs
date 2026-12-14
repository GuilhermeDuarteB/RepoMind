namespace RepoMind.Application.Features.Projects.DTOs;

//definir resultados das operacoes

public enum ProjectResultStatus
{
    Success,
    NotFound,
    Forbidden,
    Conflict
}

// representa o resultado e os dados de uma operação
public record ProjectResult<T>(
    ProjectResultStatus Status,
    T? Value = null
) where T : class;