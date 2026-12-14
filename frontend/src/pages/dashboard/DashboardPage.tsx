
import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";

import { getWorkspaceById } from "../../features/workspaces/services/workspaceService";

import type {
    WorkspaceResponse
} from "../../features/workspaces/types/workspace.types";

// consulta e apresenta os dados do workspace selecionado
function WorkspaceOverview({ workspaceId }: { workspaceId: string }) {
    const [workspace, setWorkspace] =
        useState<WorkspaceResponse | null>(null);

    const [error, setError] = useState("");

    // carrega os dados do workspace através do seu id
    useEffect(() => {
        const controller = new AbortController();

        getWorkspaceById(workspaceId, controller.signal)
            .then((result) => {
                if (!controller.signal.aborted) {
                    setWorkspace(result);
                }
            })
            .catch((error) => {
                if (!controller.signal.aborted) {
                    setError(
                        error instanceof Error
                            ? error.message
                            : "Não foi possível carregar o workspace."
                    );
                }
            });

        return () => controller.abort();
    }, [workspaceId]);

    if (error) {
        return (
            <section>
                <p role="alert">{error}</p>

                <Link to="/workspaces">
                    Voltar aos workspaces
                </Link>
            </section>
        );
    }

    if (!workspace) {
        return <p role="status">A carregar workspace...</p>;
    }

    return (
        <section>
            <h1>{workspace.name}</h1>

            <p>Bem-vindo ao teu workspace.</p>

            <p>Identificador: {workspace.id}</p>

            <p>Papel: {workspace.role}</p>

            <p>
                Criado em:{" "}
                {new Date(workspace.createdAt)
                    .toLocaleDateString("pt-PT")}
            </p>

            <Link to="/workspaces">
                Trocar de workspace
            </Link>
        </section>
    );
}

// obtém o identificador do workspace através do url
export default function DashboardPage() {
    const { workspaceId } = useParams();

    if (!workspaceId) {
        return <Navigate to="/workspaces" replace />;
    }

    return (
        <WorkspaceOverview
            key={workspaceId}
            workspaceId={workspaceId}
        />
    );
}
