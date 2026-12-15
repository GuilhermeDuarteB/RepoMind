//define o que e necessario para criar projeto
export interface CreateProjectRequest {
  name: string;
  description: string | null;
}

//define dados necessaroios para editar projeto
export interface UpdateProjectRequest {
  name: string;
  description: string | null;
}

//define dados recebidos do backend
export interface ProjectResponse {
  id: string;
  workspaceId: string;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
  archivedAt: string | null;
}
