import { apiRequest } from "../../../lib/apiClient";

import type {
  CreateProjectRequest,
  UpdateProjectRequest,
  ProjectResponse,
} from "../types/project.types";

//define link da base dos projetos
function getBaseUrl(workspaceId: string): string {
  return `/api/workspaces/${workspaceId}/projects`;
}

//consulta todos os projects do workspace
export function getProjects(
  workspaceId: string,
  signal?: AbortSignal,
): Promise<ProjectResponse[]> {
  return apiRequest<ProjectResponse[]>(getBaseUrl(workspaceId), { signal });
}

// consulta um projeto específico
export function getProjectById(
  workspaceId: string,
  projectId: string,
  signal?: AbortSignal,
): Promise<ProjectResponse> {
  return apiRequest<ProjectResponse>(
    `${getBaseUrl(workspaceId)}/${projectId}`,
    { signal },
  );
}

// cria um projeto
export function createProject(
  workspaceId: string,
  request: CreateProjectRequest,
): Promise<ProjectResponse> {
  return apiRequest<ProjectResponse>(getBaseUrl(workspaceId), {
    method: "POST",
    body: request,
  });
}

// atualiza um projeto
export function updateProject(
  workspaceId: string,
  projectId: string,
  request: UpdateProjectRequest,
): Promise<ProjectResponse> {
  return apiRequest<ProjectResponse>(
    `${getBaseUrl(workspaceId)}/${projectId}`,
    {
      method: "PUT",
      body: request,
    },
  );
}

// elimina um projeto
export function deleteProject(
  workspaceId: string,
  projectId: string,
): Promise<void> {
  return apiRequest<void>(`${getBaseUrl(workspaceId)}/${projectId}`, {
    method: "DELETE",
  });
}
