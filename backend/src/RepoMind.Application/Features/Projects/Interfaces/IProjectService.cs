using RepoMind.Application.Features.Projects.DTOs;

namespace RepoMind.Application.Features.Projects.Interfaces;

// define as operações de gestão dos projetos
public interface IProjectService
{
    // cria um projeto
    Task<ProjectResult<ProjectResponse>> CreateAsync(
        Guid userId,
        Guid workspaceId,
        CreateProjectRequest request
    );

    // lista os projetos de um workspace
    Task<ProjectResult<List<ProjectResponse>>> GetAllAsync(
        Guid userId,
        Guid workspaceId
    );

    // consulta um projeto específico
    Task<ProjectResult<ProjectResponse>> GetByIdAsync(
        Guid userId,
        Guid workspaceId,
        Guid projectId
    );

    // atualiza um projeto
    Task<ProjectResult<ProjectResponse>> UpdateAsync(
        Guid userId,
        Guid workspaceId,
        Guid projectId,
        UpdateProjectRequest request
    );

    // elimina um projeto
    Task<ProjectResultStatus> DeleteAsync(
        Guid userId,
        Guid workspaceId,
        Guid projectId
    );
}