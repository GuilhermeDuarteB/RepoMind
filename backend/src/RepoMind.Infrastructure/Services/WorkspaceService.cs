using System.Text.RegularExpressions;
using Microsoft.EntityFrameworkCore;
using RepoMind.Application.Features.Workspaces.DTOs;
using RepoMind.Application.Features.Workspaces.Interfaces;
using RepoMind.Domain.Entities;
using RepoMind.Domain.Enums;
using RepoMind.Infrastructure.Persistence;

namespace RepoMind.Infrastructure.Services;

//gestao dos workspace
public class WorkspaceService : IWorkspaceService
{

    private readonly RepoMindDbContext _context;

    //receber o db context
    public WorkspaceService(RepoMindDbContext context)
    {
        _context = context;
    }

    // cria o workspace e da ao user inicial Owner
    public async Task<WorkspaceResponse> CreateAsync(
        Guid userId,
        CreateWorkspaceRequest request)
    {
     var workspace = new Workspace //cria o workspace, define se logo id e createdAt
     {
        Name = request.Name.Trim()
     };

     workspace.Slug = GenerateSlug(
        workspace.Name,
        workspace.Id
     );

     var member = new WorkspaceMember //associa o user ao workspace
     {
         WorkspaceId = workspace.Id,
         UserId = userId,
         Role = WorkspaceRole.Owner,
     };

     //associacao entre Workspace e user
     _context.Workspaces.Add(workspace);
     _context.WorkspaceMembers.Add(member);

    //guarda os registos
     await _context.SaveChangesAsync();

     return new WorkspaceResponse
     {
         Id = workspace.Id,
         Name = workspace.Name,
         Slug = workspace.Slug,
         CreatedAt = workspace.CreatedAt,
         Role = member.Role
     };
    }

    //devolve todos os workspace do user
    public async Task<List<WorkspaceResponse>> GetAllAsync(
        Guid userId
    )
    {
        return await GetUserWorkspaces(userId)
            .OrderBy(workspace => workspace.Name)
            .ToListAsync();
    }

    //procura um workspace especifico pelo ID para o uyser
    public async Task<WorkspaceResponse?>GetByIdAsync(
        Guid userId,
        Guid workspaceId
    )
    {
        return await GetUserWorkspaces(userId)
            .FirstOrDefaultAsync(
                workspace => workspace.Id == workspaceId
            );
    }

   // retorna os workspaces do utilizador, incluindo role em cada
   private IQueryable<WorkspaceResponse> GetUserWorkspaces(
    Guid userId
   )
    {
        return from workspace in _context.Workspaces.AsNoTracking()
            join member in _context.WorkspaceMembers.AsNoTracking()
                on workspace.Id equals member.WorkspaceId
            where member.UserId == userId
            select new WorkspaceResponse
            {
                Id = workspace.Id,
                Name = workspace.Name,
                Slug = workspace.Slug,
                CreatedAt = workspace.CreatedAt,
                Role = member.Role
            };
    }

    //gera o slug unico para o workspace
    private static string GenerateSlug(string name, Guid id)
    {
        var slug = Regex.Replace(
            name.ToLowerInvariant(),
            @"[^a-z0-9]+",
            "-"
        ).Trim('-');

        if (string.IsNullOrEmpty(slug))
        {
            slug = "workspace";
        }

        if(slug.Length > 47)
        {
            slug = slug[..47].TrimEnd('-');
        }

        return $"{slug}-{id:N}";
    }
}