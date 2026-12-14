using System.ComponentModel.DataAnnotations;

namespace RepoMind.Application.Features.Projects.DTOs;

//dados para criar um project
public class CreateProjectRequest
{
    [Required]
    [MaxLength(120)]
    public string Name {get; set;} = string.Empty;

    [MaxLength(2000)]
    public string? Description {get;set;}
}