# RepoMind

RepoMind is a web app for organising software projects. Create a workspace, add a project and keep its tasks, priorities and deadlines together.

I’m building RepoMind as my final project for the Software Development course at ISTEC. The interface is in Portuguese.

## What works today

- Register, sign in with email and password, and sign out.
- Create workspaces and switch between them. The creator becomes the owner.
- Create, search, view, edit and soft-delete projects.
- Create and list tasks. Each task starts in `Backlog` with a priority and can include a description and due date.

The API checks workspace permissions. Viewers have read-only access. Members can create and edit projects and add tasks. Owners and admins can also delete projects.

## Run locally

Use PowerShell from the repository root. You’ll need the .NET 10 SDK, Node.js 24 with npm, and Docker Desktop with Docker Compose. Docker runs PostgreSQL 18. The API and frontend run in separate terminals.

### 1. Set up PostgreSQL

Start Docker Desktop and create the local configuration file if it is missing.

```powershell
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

For a new database, replace `your_local_password` in `.env` with a long random password using letters and numbers. For an existing volume, use the original password. Never commit `.env`.

```powershell
docker compose up -d --wait
$dbPassword = (Get-Content .env -Raw | ConvertFrom-StringData).POSTGRES_PASSWORD
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Host=127.0.0.1;Port=5433;Database=repomind;Username=repomind;Password=$dbPassword" --project backend/src/RepoMind.Api
Remove-Variable dbPassword
```

### 2. Apply migrations and start the API

Use the same PowerShell terminal.

```powershell
$env:ASPNETCORE_ENVIRONMENT = "Development"
dotnet tool restore
dotnet ef database update --project backend/src/RepoMind.Infrastructure --startup-project backend/src/RepoMind.Api
dotnet run --project backend/src/RepoMind.Api --no-launch-profile -- --urls http://localhost:5000
```

Open [the health endpoint](http://localhost:5000/api/health). Look for `Healthy` and `Connected`. Leave this terminal running.

### 3. Start the frontend

Open a second terminal at the repository root.

```powershell
cd frontend
npm ci
npm run dev
```

Open [RepoMind](http://localhost:5173). Register and sign in, then create your first workspace. Select **Projetos** → **Novo projeto**, save the project and choose **Nova tarefa**. Refresh the page to check that the task was saved. No seed data or shared account is required.

### Returning to the project

Start Docker Desktop, run `docker compose up -d --wait` and repeat steps 2 and 3. This also applies new migrations after a `git pull`. Skip `npm ci` if the dependencies are already installed and unchanged.

If Vite reports `ECONNREFUSED` for `/api/auth/me`, check the API terminal and the health endpoint. Vite forwards `/api` requests to port `5000`.

On case-sensitive systems, the stylesheet import in [TopBar.tsx](frontend/src/components/navigation/TopBar.tsx) must match `./TopBar.module.css` exactly.

## Code structure

- The [frontend](frontend/src) uses React, TypeScript, Vite, React Router and CSS Modules.
- The [backend](backend/src) uses C#, ASP.NET Core Identity, Entity Framework Core and PostgreSQL. The four projects separate API controllers, application contracts, domain entities and infrastructure.
- [Database migrations](backend/src/RepoMind.Infrastructure/Persistence/Migrations) define the schema. [Docker Compose](docker-compose.yml) maps local port `5433` to PostgreSQL port `5432`.

## Roadmap

- Edit, delete and move tasks through a Kanban board.
- Invite members, manage roles and assign tasks.
- Add email confirmation and password recovery. Accounts need a confirmed email outside development.
- Optionally link a GitHub repository to each project and show its recent activity.
- Add workspace metrics, project documentation and email reports.
- Explore architecture diagrams and an optional AI assistant for code and documentation.
- Automate tests and builds before deployment.

## Author and license

[Guilherme Duarte](https://github.com/GuilhermeDuarteB) · [MIT License](LICENSE)
