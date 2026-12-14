
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using RepoMind.Infrastructure.Identity;
using RepoMind.Domain.Entities;

namespace RepoMind.Infrastructure.Persistence;

// representa a ligação entre a aplicação e a base de dados
public class RepoMindDbContext
    : IdentityDbContext<AppUser, IdentityRole<Guid>, Guid>
{
    // recebe as configurações da base de dados
    public RepoMindDbContext(
        DbContextOptions<RepoMindDbContext> options)
        : base(options)
    {
    }

    // permite consultar e manipular os workspaces
    public DbSet<Workspace> Workspaces => Set<Workspace>();

    // permite gerir os membros dos workspaces
    public DbSet<WorkspaceMember> WorkspaceMembers
        => Set<WorkspaceMember>();

    // configura as tabelas, colunas e relações da base de dados
    protected override void OnModelCreating(ModelBuilder builder)
    {
        // mantém as configurações originais do identity
        base.OnModelCreating(builder);

        // define o nome do utilizador como obrigatório e com um máximo de 150 caracteres
        builder.Entity<AppUser>()
            .Property(user => user.FullName)
            .HasMaxLength(150)
            .IsRequired();


        // configuração da entidade workspace
        builder.Entity<Workspace>(entity =>
        {
            // define o nome da tabela
            entity.ToTable("workspaces");

            // define a chave primária
            entity.HasKey(w => w.Id);

            // configura a coluna do identificador
            entity.Property(w => w.Id)
                .HasColumnName("id");

            // configura o nome como obrigatório e com um máximo de 120 caracteres
            entity.Property(w => w.Name)
                .HasColumnName("name")
                .HasMaxLength(120)
                .IsRequired();

            // configura o identificador utilizado nos urls
            entity.Property(w => w.Slug)
                .HasColumnName("slug")
                .HasMaxLength(80)
                .IsRequired();

            // guarda a data de criação do workspace
            entity.Property(w => w.CreatedAt)
                .HasColumnName("created_at");

            // impede a existência de workspaces com o mesmo slug
            entity.HasIndex(w => w.Slug)
                .IsUnique();
        });


        // configuração da associação entre utilizadores e workspaces
        builder.Entity<WorkspaceMember>(entity =>
        {
            // define o nome da tabela
            entity.ToTable("workspace_members");

            // cria uma chave primária composta para impedir associações duplicadas
            entity.HasKey(m => new
            {
                m.WorkspaceId,
                m.UserId
            });

            // configura o identificador do workspace
            entity.Property(m => m.WorkspaceId)
                .HasColumnName("workspace_id");

            // configura o identificador do utilizador
            entity.Property(m => m.UserId)
                .HasColumnName("user_id");

            // guarda o enum das permissões como um valor numérico smallint
            entity.Property(m => m.Role)
                .HasColumnName("role")
                .HasConversion<short>();

            // guarda a data de entrada do utilizador no workspace
            entity.Property(m => m.JoinedAt)
                .HasColumnName("joined_at");

            // relação 1:n em que um workspace pode ter vários membros
            entity.HasOne<Workspace>()
                .WithMany()
                .HasForeignKey(m => m.WorkspaceId)
                .OnDelete(DeleteBehavior.Cascade);

            // relação 1:n em que um utilizador pode pertencer a vários workspaces
            entity.HasOne<AppUser>()
                .WithMany()
                .HasForeignKey(m => m.UserId)
                .OnDelete(DeleteBehavior.Restrict);
        });
    }
}
