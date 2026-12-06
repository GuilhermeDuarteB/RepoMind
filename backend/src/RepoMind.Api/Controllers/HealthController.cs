
using Microsoft.AspNetCore.Mvc;
using RepoMind.Infrastructure.Persistence;

namespace RepoMind.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class HealthController : ControllerBase
{
    private readonly RepoMindDbContext _context;

    public HealthController(RepoMindDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetHealth(
        CancellationToken cancellationToken)
    {
        var databaseConnected =
            await _context.Database.CanConnectAsync(cancellationToken);

        var response = new
        {
            application = "RepoMind",
            status = databaseConnected ? "Healthy" : "Degraded",
            database = databaseConnected ? "Connected" : "Disconnected",
            timestamp = DateTime.UtcNow
        };

        if (!databaseConnected)
        {
            return StatusCode(503, response);
        }

        return Ok(response);
    }
}
