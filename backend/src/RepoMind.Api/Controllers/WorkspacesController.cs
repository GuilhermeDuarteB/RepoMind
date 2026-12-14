using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authentication;
using System.Security.Claims;
using RepoMind.Application.Features.Workspaces.DTOs;
using RepoMind.Application.Features.Workspaces.Interfaces;
using Microsoft.AspNetCore.Authorization;
using RepoMind.Infrastructure.Services;

namespace RepoMind.Api.Controllers;

//endpoints da gestao de workspaces
[ApiController]
[Authorize]
[Route("api/[controller]")]
public class WorkspacesController : ControllerBase
{
    private readonly IWorkspaceService _workspaceService;

    //recebe o service
    public WorkspacesController(
        IWorkspaceService workspaceService
    )
    {
        _workspaceService = workspaceService;
    }

    //cria um worspace para user
    [HttpPost]
    [ValidateAntiForgeryToken] //valida se token e valido
    public async Task<IActionResult> Create(
        CreateWorkspaceRequest request
    )
    {
        if(!Guid.TryParse(
            User.FindFirstValue(ClaimTypes.NameIdentifier),
        out var userId))
        {
            return Unauthorized();
        }

        var workspace = await _workspaceService.CreateAsync(
            userId,
            request
        );

        return CreatedAtAction(
            nameof(GetById),
            new {workspaceId = workspace.Id},
            workspace
        );
    }

    //lista todos os workspaces do user
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        if (!Guid.TryParse(
            User.FindFirstValue(ClaimTypes.NameIdentifier),
            out var userId
        ))
        {
            return Unauthorized();
        }
        var workspaces = await _workspaceService.GetAllAsync(userId);

        return Ok(workspaces);
    }

    // vai ao workspace mas apenas volta dados se o user tiver acesso
    [HttpGet("{workspaceId:guid}")]
    public async Task<IActionResult> GetById(
        Guid workspaceId)
    {
        if (!Guid.TryParse(
            User.FindFirstValue(ClaimTypes.NameIdentifier),
            out var userId))
        {
            return Unauthorized();
        }

        var workspace = await _workspaceService.GetByIdAsync(
            userId,
            workspaceId
        );

        if (workspace == null)
        {
            return NotFound();
        }

        return Ok(workspace);
    }
}