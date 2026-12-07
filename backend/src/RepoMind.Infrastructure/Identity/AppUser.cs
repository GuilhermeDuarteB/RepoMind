using Microsoft.AspNetCore.Identity;

namespace RepoMind.Infrastructure.Identify;


//o ideentity user default da MS ja tem varias propriedads (nome, username etc)
public class AppUser : IdentityUser<Guid>
{
    public string FullName {get; set;} = string.Empty;

    public DateTime CreatedAt {get; set;} = DateTime.UtcNow;
}