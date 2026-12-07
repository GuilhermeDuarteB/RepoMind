using System.ComponentModel.DataAnnotations;

namespace RepoMind.Application.Features.Auth.DTOs;

// Define os dados necessários para iniciar sessão,
// as respetivas regras de validação e a opção de
// manter a sessão iniciada através do RememberMe.
public class LoginRequest
{
    [Required]
    [EmailAddress]
    [MaxLength(256)]
    public string Email {get; set;} = string.Empty;

    [Required]
    [MaxLength(128)]
    public string Password {get; set;} = string.Empty;

    public bool RememberMe {get; set;}
}