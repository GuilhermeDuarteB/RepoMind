
using Microsoft.EntityFrameworkCore;

namespace RepoMind.Infrastructure.Persistence;

public class RepoMindDbContext : DbContext
{
    public RepoMindDbContext(
        DbContextOptions<RepoMindDbContext> options
    ) : base(options)
    {
    }
}
