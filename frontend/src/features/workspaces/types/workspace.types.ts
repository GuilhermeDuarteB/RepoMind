// define roles disponíveis num workspace
export type WorkspaceRole =
    | "Owner"
    | "Admin"
    | "Member"
    | "Viewer";

// define os dados enviados para criar um workspace
export interface CreateWorkspaceRequest {
    name: string;
}

// define os dados do workspace recebidos da api
export interface WorkspaceResponse {
    id: string;
    name: string;
    slug: string;
    createdAt: string;
    role: WorkspaceRole;
}
