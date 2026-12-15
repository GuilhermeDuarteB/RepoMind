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

    // permite consultar e manipular os projetos
    public DbSet<Project> Projects => Set<Project>();

    // permite consultar e manipular as tarefas
    public DbSet<ProjectTask> ProjectTasks => Set<ProjectTask>();

    // configura as tabelas, colunas e relações
    protected override void OnModelCreating(ModelBuilder builder)
    {
        // mantém as configurações originais do identity
        base.OnModelCreating(builder);

        // configuração do utilizador
        builder.Entity<AppUser>()
            .Property(user => user.FullName)
            .HasMaxLength(150)
            .IsRequired();


        //workspaces

        builder.Entity<Workspace>(entity =>
        {
            // define o nome da tabela
            entity.ToTable("workspaces");

            // define a chave primária
            entity.HasKey(w => w.Id);

            entity.Property(w => w.Id)
                .HasColumnName("id");

            // define o nome como obrigatório
            entity.Property(w => w.Name)
                .HasColumnName("name")
                .HasMaxLength(120)
                .IsRequired();

            // configura o identificador utilizado nos urls
            entity.Property(w => w.Slug)
                .HasColumnName("slug")
                .HasMaxLength(80)
                .IsRequired();

            // guarda a data de criação
            entity.Property(w => w.CreatedAt)
                .HasColumnName("created_at");

            // impede a existência de slugs duplicados
            entity.HasIndex(w => w.Slug)
                .IsUnique();
        });


        //workspoace members
        builder.Entity<WorkspaceMember>(entity =>
        {
            // define o nome da tabela
            entity.ToTable("workspace_members");

            // cria uma chave primária composta
            entity.HasKey(m => new
            {
                m.WorkspaceId,
                m.UserId
            });

            entity.Property(m => m.WorkspaceId)
                .HasColumnName("workspace_id");

            entity.Property(m => m.UserId)
                .HasColumnName("user_id");

            // guarda o enum das permissões como smallint
            entity.Property(m => m.Role)
                .HasColumnName("role")
                .HasConversion<short>();

            // guarda a data de entrada no workspace
            entity.Property(m => m.JoinedAt)
                .HasColumnName("joined_at");

            // relação entre workspace e membros
            entity.HasOne<Workspace>()
                .WithMany()
                .HasForeignKey(m => m.WorkspaceId)
                .OnDelete(DeleteBehavior.Cascade);

            // relação entre utilizador e membros
            entity.HasOne<AppUser>()
                .WithMany()
                .HasForeignKey(m => m.UserId)
                .OnDelete(DeleteBehavior.Restrict);
        });


        //projects

        builder.Entity<Project>(entity =>
        {
            // define o nome da tabela
            entity.ToTable("projects");

            // define a chave primária
            entity.HasKey(p => p.Id);

            entity.Property(p => p.Id)
                .HasColumnName("id");

            // identificador do workspace associado
            entity.Property(p => p.WorkspaceId)
                .HasColumnName("workspace_id");

            // define o nome como obrigatório
            entity.Property(p => p.Name)
                .HasColumnName("name")
                .HasMaxLength(120)
                .IsRequired();

            // configura a descrição opcional
            entity.Property(p => p.Description)
                .HasColumnName("description")
                .HasMaxLength(2000);

            // guarda a data de criação
            entity.Property(p => p.CreatedAt)
                .HasColumnName("created_at");

            // guarda a data da última alteração
            entity.Property(p => p.UpdatedAt)
                .HasColumnName("updated_at");

            // guarda a data de arquivamento
            entity.Property(p => p.ArchivedAt)
                .HasColumnName("archived_at");

            // guarda a data de eliminação lógica
            entity.Property(p => p.DeletedAt)
                .HasColumnName("deleted_at");

            // relação entre workspace e projetos
            entity.HasOne<Workspace>()
                .WithMany()
                .HasForeignKey(p => p.WorkspaceId)
                .OnDelete(DeleteBehavior.Cascade);

            // cria uma chave alternativa para relacionar tarefas
            entity.HasAlternateKey(p => new
            {
                p.WorkspaceId,
                p.Id
            });

            // facilita a consulta dos projetos não eliminados
            entity.HasIndex(p => new
            {
                p.WorkspaceId,
                p.DeletedAt
            });
        });
        //tasks
        // configura a entidade project task
        builder.Entity<ProjectTask>(entity =>
        {
            entity.ToTable("project_tasks");

            entity.HasKey(t => t.Id);

            entity.Property(t => t.Id)
                .HasColumnName("id");

            entity.Property(t => t.WorkspaceId)
                .HasColumnName("workspace_id");

            entity.Property(t => t.ProjectId)
                .HasColumnName("project_id");

            entity.Property(t => t.Title)
                .HasColumnName("title")
                .HasMaxLength(160)
                .IsRequired();

            entity.Property(t => t.Description)
                .HasColumnName("description")
                .HasMaxLength(2000);

            entity.Property(t => t.Status)
                .HasColumnName("status")
                .HasConversion<short>();

            entity.Property(t => t.Priority)
                .HasColumnName("priority")
                .HasConversion<short>();

            entity.Property(t => t.DueAt)
                .HasColumnName("due_at");

            entity.Property(t => t.CreatedAt)
                .HasColumnName("created_at");

            entity.Property(t => t.UpdatedAt)
                .HasColumnName("updated_at");

            entity.Property(t => t.DeletedAt)
                .HasColumnName("deleted_at");

            // garante que a tarefa pertence ao projeto e workspace corretos
            entity.HasOne<Project>()
                .WithMany()
                .HasForeignKey(t => new
                {
                    t.WorkspaceId,
                    t.ProjectId
                })
                .HasPrincipalKey(p => new
                {
                    p.WorkspaceId,
                    p.Id
                })
                .OnDelete(DeleteBehavior.Cascade);

            // facilita a listagem das tarefas de um projeto
            entity.HasIndex(t => new
            {
                t.WorkspaceId,
                t.ProjectId,
                t.DeletedAt
            });
        });
    }
}