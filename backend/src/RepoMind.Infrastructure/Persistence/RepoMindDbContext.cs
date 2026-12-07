using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using RepoMind.Infrastructure.Identity;

namespace RepoMind.Infrastructure.Persistence;

public class RepoMindDbContext : IdentityDbContext<AppUser, IdentityRole<Guid>, Guid> //representa a comunicacao entre framkework e DB
{
    public RepoMindDbContext(DbContextOptions<RepoMindDbContext> options) : base(options)
    {
        
    }

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        //configuramos várias coisas, por ex o nome completo e req e no max 150
        builder.Entity<AppUser>()
        .Property(user => user.FullName)
        .HasMaxLength(150)
        .IsRequired();
    }
}