import { useEffect, useState } from "react";

import {
    Link,
    Outlet,
    useParams
} from "react-router-dom";

import Sidebar from "../components/navigation/Sidebar";
import Topbar from "../components/navigation/TopBar";
import PageTransition from "../components/animations/PageTransition";

import { getWorkspaces } from "../features/workspaces/services/workspaceService";

import type {
    WorkspaceResponse
} from "../features/workspaces/types/workspace.types";

import styles from "./DashboardLayout.module.css";

export default function DashboardLayout() {

    const { workspaceId } = useParams();

    const [workspaces, setWorkspaces] =
        useState<WorkspaceResponse[] | null>(null);

    const [error, setError] = useState("");

    // consulta os workspaces do utilizador
    useEffect(() => {

        const controller = new AbortController();

        getWorkspaces(controller.signal)
            .then((result) => {
                if (!controller.signal.aborted) {
                    setWorkspaces(result);
                }
            })
            .catch(() => {
                if (!controller.signal.aborted) {
                    setError(
                        "Não foi possível carregar os workspaces."
                    );
                }
            });

        return () => controller.abort();

    }, []);

    if (error) {
        return <p role="alert">{error}</p>;
    }

    if (workspaces === null) {
        return <p role="status">A carregar workspace...</p>;
    }

    // procura o workspace correspondente ao endereço
    const workspace = workspaces.find(
        item => item.id === workspaceId
    );

    // impede a apresentação de um workspace indisponível
    if (!workspace) {
        return (
            <section className={styles.error}>
                <h1>Workspace indisponível</h1>

                <p>
                    Este workspace não existe ou não tens acesso.
                </p>

                <Link to="/workspaces">
                    Voltar aos meus workspaces
                </Link>
            </section>
        );
    }

    return (
        <div className={styles.layout}>

            <Sidebar
                workspace={workspace}
                workspaces={workspaces}
            />

            <div className={styles.main}>

                <Topbar workspaceName={workspace.name} />

                <main className={styles.content}>

                    <PageTransition>
                        <Outlet context={workspace} />
                    </PageTransition>

                </main>

            </div>

        </div>
    );
}