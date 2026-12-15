using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

using RepoMind.Application.Features.Tasks.DTOs;
using RepoMind.Application.Features.Tasks.Interfaces;

namespace RepoMind.Api.Controllers;

// disponibiliza os endpoints de gestão das tarefas
[ApiController]
[Authorize]
[Route("api/workspaces/{workspaceId:guid}/projects/{projectId:guid}/tasks")]
public class TasksController : ControllerBase
{
    private readonly ITaskService _taskService;

    public TasksController(ITaskService taskService)
    {
        _taskService = taskService;
    }

    // cria uma tarefa dentro de um projeto
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Create(
        Guid workspaceId,
        Guid projectId,
        CreateTaskRequest request)
    {
        if (!TryGetUserId(out var userId))
        {
            return Unauthorized();
        }

        var result = await _taskService.CreateAsync(
            userId,
            workspaceId,
            projectId,
            request
        );

        if (result.Status != TaskResultStatus.Success)
        {
            return Failure(result.Status);
        }

        return StatusCode(
            StatusCodes.Status201Created,
            result.Value
        );
    }

    // lista as tarefas de um projeto
    [HttpGet]
    public async Task<IActionResult> GetAll(
        Guid workspaceId,
        Guid projectId)
    {
        if (!TryGetUserId(out var userId))
        {
            return Unauthorized();
        }

        var result = await _taskService.GetAllAsync(
            userId,
            workspaceId,
            projectId
        );

        if (result.Status != TaskResultStatus.Success)
        {
            return Failure(result.Status);
        }

        return Ok(result.Value);
    }

    // obtém o identificador do utilizador autenticado
    private bool TryGetUserId(out Guid userId)
    {
        return Guid.TryParse(
            User.FindFirstValue(ClaimTypes.NameIdentifier),
            out userId
        );
    }

    // converte os resultados em respostas http
    private IActionResult Failure(TaskResultStatus status)
    {
        return status switch
        {
            TaskResultStatus.NotFound =>
                NotFound(),

            TaskResultStatus.Forbidden =>
                StatusCode(StatusCodes.Status403Forbidden),

            TaskResultStatus.Conflict =>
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