import { apiRequest } from "../../../lib/apiClient";

import type { CreateTaskRequest, TaskResponse } from "../types/task.types";

// define o endereço base das tarefas de um projeto
function getBaseUrl(workspaceId: string, projectId: string): string {
  return `/api/workspaces/${workspaceId}/projects/${projectId}/tasks`;
}

// consulta as tarefas de um projeto
export function getTasks(
  workspaceId: string,
  projectId: string,
  signal?: AbortSignal,
): Promise<TaskResponse[]> {
  return apiRequest<TaskResponse[]>(getBaseUrl(workspaceId, projectId), {
    signal,
  });
}

// cria uma tarefa dentro de um projeto
export function createTask(
  workspaceId: string,
  projectId: string,
  request: CreateTaskRequest,
): Promise<TaskResponse> {
  return apiRequest<TaskResponse>(getBaseUrl(workspaceId, projectId), {
    method: "POST",
    body: request,
  });
}
