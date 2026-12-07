
using RepoMind.Application.Features.Auth.DTOs;

namespace RepoMind.Application.Features.Auth.Interfaces;

// Define o contrato das operações de autenticação
// que deverão ser implementadas pelo AuthService.

public interface IAuthService
{
    Task<AuthResult> RegisterAsync(RegisterRequest request);

    Task<AuthResult> LoginAsync(LoginRequest request);

    Task LogoutAsync();

    Task<UserResponse?> GetUserAsync(Guid userId);
}
