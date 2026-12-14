namespace RepoMind.Application.Features.Projects.DTOs;

//define dados que vao para o front
public class ProjectResponse
{
    public Guid Id {get;set;}
    public Guid WorkspaceId{get;set;}
    public string Name{get;set;} = string.Empty;
    public string? Description {get;set;} = string.Empty;
    public DateTimeOffset CreatedAt {get;set;}
    public DateTimeOffset UpdatedAt{get;set;}
    public DateTimeOffset? ArchivedAt {get;set;}
}