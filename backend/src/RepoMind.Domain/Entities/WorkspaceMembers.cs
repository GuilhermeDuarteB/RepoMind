using RepoMind.Domain.Enums;

namespace RepoMind.Domain.Entities;

//associar user-workspace com perms

public class WorkspaceMember
{
    public Guid WorkspaceId {get; set;}
    public Guid UserId {get;set;}
    public WorkspaceRole Role {get;set;} = WorkspaceRole.Viewer;

    public DateTimeOffset JoinedAt{get;set;} = DateTimeOffset.UtcNow;
}