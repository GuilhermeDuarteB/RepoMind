using System.Text.Json.Serialization;
using RepoMind.Domain.Enums;

namespace RepoMind.Application.Features.Workspaces.DTOs;

//define dados do workspace que vao ser entregues ao frontend - junta os dados do workspace(tudo) e do workspacemember (role)

public class WorkspaceResponse
{
    public Guid Id {get;set;}
    public string Name {get;set;} = string.Empty;
    public string Slug {get;set;}= string.Empty;
    public DateTimeOffset CreatedAt {get;set;}

    //converte number para a role 
    [JsonConverter(typeof(JsonStringEnumConverter))]
    public WorkspaceRole Role {get; set;}
}