
<div align="center">

# RepoMind

### Build. Manage. Understand.

**Your entire software development workflow, in one intelligent workspace.**

[![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![.NET](https://img.shields.io/badge/.NET-10-512BD4?style=flat-square&logo=dotnet&logoColor=white)](https://dotnet.microsoft.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)](https://www.docker.com/)
![Status](https://img.shields.io/badge/Status-In%20Development-orange?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

[About](#about) •
[Features](#planned-features) •
[Technology Stack](#technology-stack) •
[Architecture](#architecture) •
[Roadmap](#development-roadmap)

</div>

---

## About

**RepoMind** is a modern Software as a Service (SaaS) platform designed to simplify the management, organization, and understanding of software development projects.

The platform aims to bring repositories, project management, technical documentation, team collaboration, and development analytics together in a single workspace.

By combining traditional software development tools with optional artificial intelligence capabilities, RepoMind helps developers spend less time managing information and more time building software.

This project is being developed as a university final project, with a strong focus on modern software engineering practices, scalable architecture, user experience, and practical AI integration.

## Our Vision

Software development should not require constant switching between disconnected tools.

RepoMind is built around five core principles:

- **Organize** — Manage projects, repositories, tasks, and milestones.
- **Collaborate** — Bring developers and teams into shared workspaces.
- **Understand** — Explore codebases, dependencies, and software architecture.
- **Document** — Create and maintain accessible technical documentation.
- **Improve** — Use development analytics and AI-powered insights to support better decisions.

Artificial intelligence is designed to enhance the platform, not replace its core functionality.

## Planned Features

### Workspaces & Authentication

- User registration and authentication.
- Personal and collaborative workspaces.
- Team invitations and member management.
- Role-based access control.
- Workspace-level data isolation.
- User profiles and preferences.

### Project Management

- Project creation and management.
- Interactive Kanban boards.
- Task priorities, labels, and deadlines.
- Task assignments and comments.
- Milestones and project progress tracking.
- Activity history.
- Bug and issue tracking.

### GitHub Integration

- Secure GitHub account integration.
- Repository import and synchronization.
- Repository file exploration.
- Commit and branch history.
- Pull request and issue visualization.
- Programming language statistics.
- GitHub webhook integration.

### Documentation Hub

- Project-specific documentation.
- Markdown editor.
- Technical documentation organization.
- Architecture Decision Records (ADRs).
- Installation and configuration guides.
- Documentation history and revisions.

### Architecture Explorer

- Interactive software architecture diagrams.
- Component and module visualization.
- Dependency relationships.
- Technology stack identification.
- Architecture documentation.

### Development Analytics

- Project progress overview.
- Commit activity statistics.
- Task completion metrics.
- Repository language distribution.
- Milestone progress.
- Development activity reports.

### AI-Powered Features

- Context-aware repository assistant.
- Code explanation.
- Intelligent project insights.
- Task recommendations.
- Technical documentation generation.
- Release notes generation.
- Semantic search across project information.

AI-generated content will be presented for user review before being applied to project data.

### SaaS Features

- Multi-tenant architecture.
- Workspace-based permissions.
- Subscription plans.
- Feature usage limits.
- Administrative dashboard.
- Audit logs.
- Usage monitoring.

## Technology Stack

The following technologies represent the initial planned stack.

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| UI & Styling | Tailwind CSS, shadcn/ui, Lucide Icons |
| Routing | React Router |
| Server State | TanStack Query |
| Forms & Validation | React Hook Form, Zod |
| Backend | C#, ASP.NET Core Web API, .NET 10 |
| ORM | Entity Framework Core |
| Database | PostgreSQL |
| Database Provider | Npgsql |
| Authentication | ASP.NET Core Identity |
| API Documentation | OpenAPI, Scalar |
| Real-time Communication | SignalR |
| GitHub Integration | GitHub REST API, GitHub Apps |
| Artificial Intelligence | Microsoft.Extensions.AI |
| Semantic Search | PostgreSQL, pgvector |
| Background Processing | .NET Hosted Services |
| Data Visualization | Recharts |
| Architecture Visualization | React Flow |
| Kanban Interactions | dnd-kit |
| Code Visualization | Monaco Editor |
| Documentation | Markdown |
| Backend Testing | xUnit |
| Frontend Testing | Vitest, React Testing Library |
| End-to-End Testing | Playwright |
| Infrastructure | Docker, Docker Compose |
| CI/CD | GitHub Actions |
| UI/UX Design | Figma |
| Version Control | Git, GitHub |

## Architecture

RepoMind will initially follow a modular monolith architecture with a clear separation of responsibilities.

The backend will be organized into independent application modules, while the frontend will use a feature-based structure.

```text
React Frontend
       |
       | HTTPS / REST API
       |
ASP.NET Core Web API
       |
       +-- Authentication
       +-- Workspaces
       +-- Projects
       +-- Tasks
       +-- Repositories
       +-- Documentation
       +-- Analytics
       +-- AI Integration
       |
PostgreSQL Database
```

### Planned Repository Structure

```text
RepoMind/
|
|-- .github/
|   `-- workflows/
|
|-- backend/
|   |-- src/
|   |   |-- RepoMind.Api/
|   |   |-- RepoMind.Application/
|   |   |-- RepoMind.Domain/
|   |   `-- RepoMind.Infrastructure/
|   |
|   |-- tests/
|   |   |-- RepoMind.UnitTests/
|   |   `-- RepoMind.IntegrationTests/
|   |
|   `-- RepoMind.slnx
|
|-- frontend/
|
|-- docs/
|   |-- architecture/
|   |-- design/
|   |-- database/
|   `-- screenshots/
|
|-- docker-compose.yml
|-- .env.example
|-- .gitignore
|-- LICENSE
`-- README.md
```

## Development Roadmap

### Phase 1 — Project Foundation

- [ ] Initialize repository.
- [ ] Configure React and TypeScript.
- [ ] Initialize ASP.NET Core Web API.
- [ ] Configure PostgreSQL.
- [ ] Configure Docker Compose.
- [ ] Establish application architecture.
- [ ] Create the initial design system.

### Phase 2 — Authentication & Workspaces

- [ ] User registration and login.
- [ ] User profiles.
- [ ] Workspace management.
- [ ] Team invitations.
- [ ] Roles and permissions.

### Phase 3 — Project Management

- [ ] Project CRUD.
- [ ] Task management.
- [ ] Kanban boards.
- [ ] Comments and labels.
- [ ] Milestones.
- [ ] Project dashboard.

### Phase 4 — GitHub Integration

- [ ] GitHub App authentication.
- [ ] Repository import.
- [ ] Repository synchronization.
- [ ] File explorer.
- [ ] Commit and branch history.
- [ ] Webhook processing.

### Phase 5 — Documentation & Analytics

- [ ] Markdown documentation editor.
- [ ] Architecture explorer.
- [ ] Project analytics.
- [ ] Development activity reports.

### Phase 6 — Artificial Intelligence

- [ ] AI service abstraction.
- [ ] Context-aware repository assistant.
- [ ] Code explanation.
- [ ] Documentation generation.
- [ ] Intelligent task recommendations.
- [ ] Semantic search.

### Phase 7 — SaaS & Production

- [ ] Subscription plan simulation.
- [ ] Administrative dashboard.
- [ ] Automated testing.
- [ ] Security and performance improvements.
- [ ] CI/CD pipelines.
- [ ] Deployment.
- [ ] Final project documentation.

## Getting Started

RepoMind is currently in its initial development stage.

Installation instructions, environment configuration, and deployment documentation will be added as the application evolves.

## Security & Privacy

RepoMind aims to follow secure software development practices, including:

- Secure authentication.
- Workspace-level authorization.
- Tenant data isolation.
- Least-privilege GitHub permissions.
- Protected API credentials.
- Input validation.
- Audit logging.
- Explicit authorization before processing private repository content with external AI services.

Sensitive credentials must never be committed to the repository.

## Project Status

RepoMind is currently under active development as a university final project.

Features, architecture, and technology choices may evolve throughout the development process.

## Author

**Guilherme Duarte**

[GitHub](https://github.com/GuilhermeDuarteB)

## License

This project is licensed under the MIT License.

See the [LICENSE](LICENSE) file for more information.

---

<div align="center">

**RepoMind — Build better software, together.**

Developed with curiosity, dedication, and a passion for software engineering.

</div>
