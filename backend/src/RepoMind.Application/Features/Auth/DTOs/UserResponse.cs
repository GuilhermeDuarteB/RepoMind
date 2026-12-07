// Define os dados do utilizador que o backend devolve
// ao frontend, evitando expor informações sensíveis,
// como o hash da palavra-passe.

namespace RepoMind.Application.Features.Auth.DTOs;

public class UserResponse
{
    public Guid Id {get; set;}

    public string FullName {get; set;} = string.Empty;

    public string Email {get; set;} = string.Empty;
}