using System.ComponentModel.DataAnnotations;

namespace RepoMind.Application.Features.Workspaces.DTOs;


//define dados necessarios para criar workspace
public class CreateWorkspaceRequest
{
    [Required]
    [MaxLength(120)]
    public string Name{get;set;} = string.Empty;
}