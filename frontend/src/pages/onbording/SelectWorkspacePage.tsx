
import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { ChevronRight, Plus } from "lucide-react";

import { getWorkspaces } from "../../features/workspaces/services/workspaceService";

import type {
    WorkspaceResponse
} from "../../features/workspaces/types/workspace.types";

import styles from "./SelectWorkspacePage.module.css";

// apresenta os workspaces do utilizador autenticado
export default function SelectWorkspacePage() {
    const [workspaces, setWorkspaces] =
        useState<WorkspaceResponse[] | null>(null);

    const [error, setError] = useState("");

    // consulta os workspaces quando a página é carregada
    useEffect(() => {
        const controller = new AbortController();

        getWorkspaces(controller.signal)
            .then((result) => {
                if (!controller.signal.aborted) {
                    setWorkspaces(result);
                }
            })
            .catch((error) => {
                if (!controller.signal.aborted) {
                    setError(
                        error instanceof Error
                            ? error.message
                            : "Não foi possível carregar os workspaces."
                    );
                }
            });

        return () => controller.abort();
    }, []);

    if (error) {
        return (
            <section className={styles.container}>
                <p className={styles.error} role="alert">
                    {error}
                </p>

                <button
                    type="button"
                    className={styles.retry}
                    onClick={() => window.location.reload()}
                >
                    Tentar novamente
                </button>
            </section>
        );
    }

    if (workspaces === null) {
        return <p role="status">A carregar workspaces...</p>;
    }

    // encaminha para a criação quando ainda não existem workspaces
    if (workspaces.length === 0) {
        return <Navigate to="/onboarding/workspace" replace />;
    }

    return (
        <section className={styles.container}>
            <div className={styles.header}>
                <h1>Os teus workspaces</h1>

                <p>
                    Seleciona o espaço em que pretendes trabalhar.
                </p>
            </div>

            <div className={styles.list}>
                {workspaces.map((workspace) => (
                    <Link
                        key={workspace.id}
                        to={`/app/${workspace.id}`}
                        className={styles.workspace}
                    >
                        <div className={styles.avatar}>
                            {workspace.name.slice(0, 2).toUpperCase()}
                        </div>

                        <div className={styles.workspaceInfo}>
                            <strong>{workspace.name}</strong>

                            <span>{workspace.role}</span>
                        </div>

                        <ChevronRight
                            size={20}
                            className={styles.arrow}
                        />
                    </Link>
                ))}

                <Link
                    to="/onboarding/workspace"
                    state={{ fromWorkspaces: true }}
                    className={styles.create}
                >
                    <Plus size={20} />
                    Criar novo workspace
                </Link>
            </div>
        </section>
    );
}
