
// Representa o resultado de uma operação de autenticação,
// indicando se foi bem-sucedida, os dados do utilizador
// e os possíveis erros ocorridos.

namespace RepoMind.Application.Features.Auth.DTOs;

public class AuthResult
{
    public bool Succeeded { get; set; }

    public UserResponse? User { get; set; }

    public List<string> Errors { get; set; } = new();
}
