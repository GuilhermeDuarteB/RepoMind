using RepoMind.Application.Features.Workspaces.DTOs;

namespace RepoMind.Application.Features.Workspaces.Interfaces;


//operacoes workspace
public interface IWorkspaceService
{
    //criar workspace
    Task<WorkspaceResponse> CreateAsync(
        Guid userId,
        CreateWorkspaceRequest request
    );

//mostrar TODOS os que o user tem
    Task<List<WorkspaceResponse>> GetAllAsync(
        Guid userId
    );

//consultar UM workspace que user pertence
    Task<WorkspaceResponse?> GetByIdAsync( //null caso Workspace n exista ou user n tenha acdesso
        Guid userId,
        Guid workspaceId
    );
}