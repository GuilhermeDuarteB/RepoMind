using Microsoft.AspNetCore.Identity;

namespace RepoMind.Infrastructure.Identity;


//o ideentity user default da MS ja tem varias propriedads (nome, username etc)
public class AppUser : IdentityUser<Guid> // appUser herda o Identity | Guid = identificador 128 bits
{
    public string FullName {get; set;} = string.Empty; //get = consultar; set = alterar valor

    public DateTime CreatedAt {get; set;} = DateTime.UtcNow;
}