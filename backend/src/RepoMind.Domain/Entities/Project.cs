namespace RepoMind.Domain.Entities;

//representa um projeto dentro de um workspace
public class Project
{
    public Guid Id {get;set;} = Guid.NewGuid();
    public Guid WorkspaceId{get;set;} //chave estrangeira Workspace
    public string Name {get;set;} = string.Empty;
    public string? Description {get;set;} = string.Empty;
    public DateTimeOffset CreatedAt{get;set;} = DateTimeOffset.UtcNow;
    public DateTimeOffset UpdatedAt {get;set;} = DateTimeOffset.UtcNow;
    public DateTimeOffset? ArchivedAt{get;set;}
    public DateTimeOffset? DeletedAt {get;set;}

}