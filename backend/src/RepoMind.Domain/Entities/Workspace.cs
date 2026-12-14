namespace RepoMind.Domain.Entities;

// representa um workspace no projeto
public class Workspace
{
    public Guid Id {get; set;} = Guid.NewGuid();
    public string Name {get;set;} = string.Empty;
    public string Slug {get; set;} = string.Empty; //parte final do link

    public DateTimeOffset CreatedAt {get; set;} = DateTimeOffset.UtcNow;

}