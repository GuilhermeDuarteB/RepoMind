import { useEffect, useState } from "react";

import {
  Link,
  useNavigate,
  useOutletContext,
  useParams,
} from "react-router-dom";

import { ArrowLeft, Layers, Pencil, Trash2 } from "lucide-react";

import {
  getProjectById,
  deleteProject,
} from "../../../features/projects/services/projectService";

import type { ProjectResponse } from "../../../features/projects/types/project.types";

import type { WorkspaceResponse } from "../../../features/workspaces/types/workspace.types";

import styles from "./Projects.module.css";
import TaskList from "../../../features/tasks/components/TaskList";

export default function ProjectDetailsPage() {
  const workspace = useOutletContext<WorkspaceResponse>();

  const { projectId } = useParams();

  const navigate = useNavigate();

  const [project, setProject] = useState<ProjectResponse | null>(null);

  const [error, setError] = useState("");
  const [deleteError, setDeleteError] = useState("");

  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const baseUrl = `/app/${workspace.id}/projects`;

  const canEdit = workspace.role !== "Viewer";

  const canDelete = workspace.role === "Owner" || workspace.role === "Admin";

  // consulta os dados do projeto
  useEffect(() => {
    if (!projectId) {
      return;
    }

    const controller = new AbortController();

    getProjectById(workspace.id, projectId, controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) {
          setProject(result);
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setError(
            error instanceof Error
              ? error.message
              : "Não foi possível carregar o projeto.",
          );
        }
      });

    return () => controller.abort();
  }, [workspace.id, projectId]);

  // elimina o projeto após confirmação
  async function handleDelete() {
    if (!projectId || !canDelete) {
      return;
    }

    setDeleting(true);
    setDeleteError("");

    try {
      await deleteProject(workspace.id, projectId);

      navigate(baseUrl, { replace: true });
    } catch (error) {
      setDeleteError(
        error instanceof Error
          ? error.message
          : "Não foi possível eliminar o projeto.",
      );
    } finally {
      setDeleting(false);
    }
  }

  if (!projectId || error) {
    return (
      <section className={styles.page}>
        <p className={styles.error} role="alert">
          {error || "Projeto indisponível."}
        </p>

        <Link to={baseUrl}>Voltar aos projetos</Link>
      </section>
    );
  }

  if (project === null) {
    return <p role="status">A carregar projeto...</p>;
  }

  return (
    <section className={styles.page}>
      <title>{project.name} | RepoMind</title>

      <Link to={baseUrl} className={styles.backLink}>
        <ArrowLeft size={17} />
        Todos os projetos
      </Link>

      <div className={styles.header}>
        <div className={styles.projectHeading}>
          <div className={styles.projectIcon}>
            <Layers size={25} />
          </div>

          <div>
            <h1>{project.name}</h1>
            <p>{workspace.name}</p>
          </div>
        </div>

        <div className={styles.actions}>
          {canEdit && !project.archivedAt && (
            <Link
              to={`${baseUrl}/${project.id}/edit`}
              className={styles.secondaryButton}
            >
              <Pencil size={17} />
              Editar
            </Link>
          )}

          {canDelete && (
            <button
              type="button"
              className={styles.dangerButton}
              onClick={() => setConfirmDelete(true)}
            >
              <Trash2 size={17} />
              Eliminar
            </button>
          )}
        </div>
      </div>

      <div className={styles.panel}>
        <h2>Sobre o projeto</h2>

        <p className={styles.description}>
          {project.description || "Sem descrição."}
        </p>

        <div className={styles.metadata}>
          <div>
            <small>Estado</small>

            <strong>{project.archivedAt ? "Arquivado" : "Ativo"}</strong>
          </div>

          <div>
            <small>Data de criação</small>

            <strong>
              {new Date(project.createdAt).toLocaleDateString("pt-PT")}
            </strong>
          </div>

          <div>
            <small>Última atualização</small>

            <strong>
              {new Date(project.updatedAt).toLocaleDateString("pt-PT")}
            </strong>
          </div>
        </div>
      </div>

      {/* apresenta as tarefas associadas ao projeto */}
      <TaskList
        key={`${workspace.id}-${project.id}`}
        workspaceId={workspace.id}
        projectId={project.id}
        canCreate={canEdit && !project.archivedAt}
      />

      {confirmDelete && (
        <section className={styles.confirmation}>
          <h2>Eliminar projeto?</h2>

          <p>
            O projeto "{project.name}" deixará de estar disponível na aplicação.
          </p>

          {deleteError && (
            <p className={styles.error} role="alert">
              {deleteError}
            </p>
          )}

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.secondaryButton}
              disabled={deleting}
              onClick={() => {
                setConfirmDelete(false);
                setDeleteError("");
              }}
            >
              Cancelar
            </button>

            <button
              type="button"
              className={styles.dangerButton}
              disabled={deleting}
              onClick={handleDelete}
            >
              {deleting ? "A eliminar..." : "Confirmar eliminação"}
            </button>
          </div>
        </section>
      )}
    </section>
  );
}
