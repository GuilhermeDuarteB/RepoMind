using System.ComponentModel.DataAnnotations;

namespace RepoMind.Application.Features.Auth.DTOs;

// Define os dados necessários para registar um novo utilizador
// e estabelece as regras de validação desses dados.
public class RegisterRequest //criar regras e validacoes
{
    [Required]
    [MaxLength(150)]
    public string FullName {get; set;} = string.Empty;


    [Required]
    [EmailAddress]
    [MaxLength(256)]
    public string Email {get; set;} = string.Empty;

    [Required]
    [MinLength(6)]
    [MaxLength(128)]
    public string Password {get; set;} = string.Empty;
}