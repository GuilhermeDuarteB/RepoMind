using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Antiforgery;
using System.Security.Claims;
using RepoMind.Application.Features.Auth.DTOs;
using RepoMind.Application.Features.Auth.Interfaces;

namespace RepoMind.Api.Controllers;

// Recebe os pedidos HTTP relacionados com a autenticação,
// chama o AuthService e devolve as respetivas respostas.

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;
    private readonly IAntiforgery _antiforgery;

    public AuthController(
        IAuthService authService,
        IAntiforgery antiforgery)
    {
        _authService = authService;
        _antiforgery = antiforgery;
    }

    // Gera um token de segurança que o frontend
    // utilizará nos pedidos que alteram dados ou sessões.

    [AllowAnonymous]
    [HttpGet("csrf")]
    public IActionResult GetCsrfToken()
    {
        var tokens = _antiforgery.GetAndStoreTokens(HttpContext);

        return Ok(new
        {
            token = tokens.RequestToken
        });
    }

    // Recebe os dados de registo, chama o AuthService
    // para criar a conta e devolve o resultado da operação.

    [AllowAnonymous]
    [HttpPost("register")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Register(
        RegisterRequest request)
    {
        var result = await _authService.RegisterAsync(request);

        if (!result.Succeeded)
        {
            return BadRequest(result.Errors);
        }

        return StatusCode(201, result.User);
    }

    // Recebe as credenciais do utilizador,
    // tenta iniciar sessão e devolve o resultado.

    [AllowAnonymous]
    [HttpPost("login")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Login(
        LoginRequest request)
    {
        var result = await _authService.LoginAsync(request);

        if (!result.Succeeded)
        {
            return Unauthorized(result.Errors);
        }

        return Ok(result.User);
    }

    // Identifica o utilizador através da sessão atual
    // e devolve os seus dados ao frontend.

    [Authorize]
    [HttpGet("me")]
    public async Task<IActionResult> Me()
    {
        var userId = User.FindFirstValue(
            ClaimTypes.NameIdentifier);

        if (!Guid.TryParse(userId, out var id))
        {
            return Unauthorized();
        }

        var user = await _authService.GetUserAsync(id);

        if (user == null)
        {
            return Unauthorized();
        }

        return Ok(user);
    }

    // Termina a sessão do utilizador autenticado
    // e remove o respetivo cookie de autenticação.

    [Authorize]
    [HttpPost("logout")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Logout()
    {
        await _authService.LogoutAsync();

        return NoContent();
    }
}