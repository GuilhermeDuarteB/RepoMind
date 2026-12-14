using System.ComponentModel.DataAnnotations;

namespace RepoMind.Application.Features.Projects.DTOs;

//define dados que podem ser alterados
public class UpdateProjectRequest
{
    [Required]
    [MaxLength(120)]
    public string Name {get;set;} = string.Empty;

    [MaxLength(2000)]
    public string? Description {get;set;}
}