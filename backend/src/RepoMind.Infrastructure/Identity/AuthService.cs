using Microsoft.AspNetCore.Identity;
using RepoMind.Application.Features.Auth.DTOs;
using RepoMind.Application.Features.Auth.Interfaces;

namespace RepoMind.Infrastructure.Identity;

// Implementa as operações de autenticação definidas
// no IAuthService, utilizando o ASP.NET Core Identity.

public class AuthService : IAuthService
{
    private readonly UserManager<AppUser> _userManager;

    private readonly SignInManager<AppUser> _signInManager;

    public AuthService(UserManager<AppUser> userManager,
    SignInManager<AppUser> signInManager)
    {
        _userManager = userManager;
        _signInManager = signInManager;
    }


    // Cria uma nova conta utilizando o Identity,
    // que valida e guarda o utilizador na base de dados.

    public async Task<AuthResult> RegisterAsync(
        RegisterRequest request)
    {
        var user = new AppUser
        {
            Id = Guid.NewGuid(),
            FullName = request.FullName.Trim(),
            Email = request.Email.Trim(),
            UserName = request.Email.Trim(),
            CreatedAt = DateTime.UtcNow
        };

        var result = await _userManager.CreateAsync(
            user, request.Password);

        if (!result.Succeeded)
        {
            return new AuthResult
            {
                Succeeded = false,
                Errors = result.Errors
                    .Select(error => error.Description)
                    .ToList()
            };
        }

        return new AuthResult
        {
            Succeeded = true,
            User = MapUser(user)
        };
    }


    // Procura o utilizador pelo email, verifica as credenciais
    // e inicia uma sessão através do cookie de autenticação.

    public async Task<AuthResult> LoginAsync(
        LoginRequest request)
    {
        var user = await _userManager.FindByEmailAsync(
            request.Email.Trim());

        if (user == null)
        {
            return new AuthResult
            {
                Succeeded = false,
                Errors = new List<string>
            {
                "Invalid email or password."
            }
            };
        }

        var result = await _signInManager.PasswordSignInAsync(
            user,
            request.Password,
            request.RememberMe,
            lockoutOnFailure: true
        );

        if (!result.Succeeded)
        {
            return new AuthResult
            {
                Succeeded = false,
                Errors = new List<string>
            {
                "Invalid email or password."
            }
            };
        }

        return new AuthResult
        {
            Succeeded = true,
            User = MapUser(user)
        };
    }

    // Termina a sessão atual e remove o cookie
    // de autenticação do navegador.

    public async Task LogoutAsync()
    {
        await _signInManager.SignOutAsync();
    }


    // Procura um utilizador através do seu identificador
    // e devolve apenas os dados necessários ao frontend.

    public async Task<UserResponse?> GetUserAsync(Guid userId)
    {
        var user = await _userManager.FindByIdAsync(
            userId.ToString());

        if (user == null)
        {
            return null;
        }

        return MapUser(user);
    }

    // Converte o modelo interno AppUser num UserResponse,
    // devolvendo apenas os dados públicos necessários.

    private static UserResponse MapUser(AppUser user)
    {
        return new UserResponse
        {
            Id = user.Id,
            FullName = user.FullName,
            Email = user.Email ?? string.Empty
        };
    }
}