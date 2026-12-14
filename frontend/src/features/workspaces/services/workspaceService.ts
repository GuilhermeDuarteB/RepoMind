
import { apiRequest } from "../../../lib/apiClient";

import type {
    CreateWorkspaceRequest,
    WorkspaceResponse
} from "../types/workspace.types";

const BASE_URL = "/api/workspaces";

// lista os workspaces do utilizador autenticado
export async function getWorkspaces(
    signal?: AbortSignal
): Promise<WorkspaceResponse[]> {
    return apiRequest<WorkspaceResponse[]>(BASE_URL, {
        signal
    });
}

// consulta um workspace específico
export async function getWorkspaceById(
    workspaceId: string,
    signal?: AbortSignal
): Promise<WorkspaceResponse> {
    return apiRequest<WorkspaceResponse>(
        `${BASE_URL}/${workspaceId}`,
        { signal }
    );
}

// envia os dados necessários para criar um workspace
export async function createWorkspace(
    request: CreateWorkspaceRequest
): Promise<WorkspaceResponse> {
    return apiRequest<WorkspaceResponse>(BASE_URL, {
        method: "POST",
        body: request
    });
}
