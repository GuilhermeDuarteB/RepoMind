using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

using RepoMind.Application.Features.Projects.DTOs;
using RepoMind.Application.Features.Projects.Interfaces;

namespace RepoMind.Api.Controllers;

// disponibiliza os endpoints de gestão de projetos
[ApiController]
[Authorize]
[Route("api/workspaces/{workspaceId:guid}/projects")]
public class ProjectsController : ControllerBase
{
    private readonly IProjectService _projectService;

    public ProjectsController(IProjectService projectService)
    {
        _projectService = projectService;
    }

    // cria um projeto
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Create(
        Guid workspaceId,
        CreateProjectRequest request)
    {
        if (!TryGetUserId(out var userId))
        {
            return Unauthorized();
        }

        var result = await _projectService.CreateAsync(
            userId,
            workspaceId,
            request
        );

        if (result.Status != ProjectResultStatus.Success)
        {
            return Failure(result.Status);
        }

        var project = result.Value!;

        return CreatedAtAction(
            nameof(GetById),
            new
            {
                workspaceId,
                projectId = project.Id
            },
            project
        );
    }

    // lista os projetos de um workspace
    [HttpGet]
    public async Task<IActionResult> GetAll(
        Guid workspaceId)
    {
        if (!TryGetUserId(out var userId))
        {
            return Unauthorized();
        }

        var result = await _projectService.GetAllAsync(
            userId,
            workspaceId
        );

        if (result.Status != ProjectResultStatus.Success)
        {
            return Failure(result.Status);
        }

        return Ok(result.Value);
    }

    // consulta um projeto específico
    [HttpGet("{projectId:guid}")]
    public async Task<IActionResult> GetById(
        Guid workspaceId,
        Guid projectId)
    {
        if (!TryGetUserId(out var userId))
        {
            return Unauthorized();
        }

        var result = await _projectService.GetByIdAsync(
            userId,
            workspaceId,
            projectId
        );

        if (result.Status != ProjectResultStatus.Success)
        {
            return Failure(result.Status);
        }

        return Ok(result.Value);
    }

    // atualiza um projeto
    [HttpPut("{projectId:guid}")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Update(
        Guid workspaceId,
        Guid projectId,
        UpdateProjectRequest request)
    {
        if (!TryGetUserId(out var userId))
        {
            return Unauthorized();
        }

        var result = await _projectService.UpdateAsync(
            userId,
            workspaceId,
            projectId,
            request
        );

        if (result.Status != ProjectResultStatus.Success)
        {
            return Failure(result.Status);
        }

        return Ok(result.Value);
    }

    // elimina um projeto
    [HttpDelete("{projectId:guid}")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Delete(
        Guid workspaceId,
        Guid projectId)
    {
        if (!TryGetUserId(out var userId))
        {
            return Unauthorized();
        }

        var result = await _projectService.DeleteAsync(
            userId,
            workspaceId,
            projectId
        );

        if (result != ProjectResultStatus.Success)
        {
            return Failure(result);
        }

        return NoContent();
    }

    // obtém o identificador do utilizador autenticado
    private bool TryGetUserId(out Guid userId)
    {
        return Guid.TryParse(
            User.FindFirstValue(ClaimTypes.NameIdentifier),
            out userId
        );
    }

    // converte os erros do serviço em respostas http
    private IActionResult Failure(ProjectResultStatus status)
    {
        return status switch
        {
            ProjectResultStatus.NotFound =>
                NotFound(),

            ProjectResultStatus.Forbidden =>
                StatusCode(StatusCodes.Status403Forbidden),

            ProjectResultStatus.Conflict =>
                Conflict(new
                {
                    title = "O projeto está arquivado."
                }),

            _ => StatusCode(
                StatusCodes.Status500InternalServerError
            )
        };
    }
}