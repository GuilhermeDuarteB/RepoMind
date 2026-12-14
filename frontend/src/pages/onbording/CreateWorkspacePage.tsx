
import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Layers } from "lucide-react";

import { createWorkspace } from "../../features/workspaces/services/workspaceService";

import styles from "./CreateWorkspacePage.module.css";

// apresenta o formulário de criação de um workspace
export default function CreateWorkspacePage() {
    const navigate = useNavigate();
    const location = useLocation();

    const [name, setName] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // envia o formulário para a api
    async function handleCreate(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError("");

        if (!name.trim()) {
            setError("Introduz o nome do workspace.");
            return;
        }

        setLoading(true);

        try {
            const workspace = await createWorkspace({
                name: name.trim()
            });

            // encaminha para o workspace criado
            navigate(`/app/${workspace.id}`, {
                replace: true
            });
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Não foi possível criar o workspace."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className={styles.card}>
            <title>Cria o teu Workspace | RepoMind</title>
            <div className={styles.icon}>
                <Layers size={26} />
            </div>

            <div className={styles.header}>
                <h1>Cria o teu workspace</h1>

                <p>
                    Organiza os teus projetos e acompanha o
                    desenvolvimento num único espaço.
                </p>
            </div>

            <form
                onSubmit={handleCreate}
                className={styles.form}
            >
                <div className={styles.inputGroup}>
                    <label htmlFor="workspaceName">
                        Nome do workspace
                    </label>

                    <input
                        id="workspaceName"
                        type="text"
                        placeholder="Ex.: Dev Studio"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        maxLength={120}
                        required
                        autoFocus
                    />

                    <span>
                        Poderás convidar membros mais tarde.
                    </span>
                </div>

                {error && (
                    <p className={styles.error} role="alert">
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    className={styles.primaryButton}
                    disabled={loading || !name.trim()}
                >
                    {loading
                        ? "A criar workspace..."
                        : "Criar workspace"}
                </button>

                {location.state?.fromWorkspaces && (
                    <Link
                        to="/workspaces"
                        className={styles.backLink}
                    >
                        Cancelar
                    </Link>
                )}
            </form>
        </section>
    );
}
