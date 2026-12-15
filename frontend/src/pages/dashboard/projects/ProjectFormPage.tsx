import { useEffect, useState } from "react";

import {
  Link,
  useNavigate,
  useOutletContext,
  useParams,
} from "react-router-dom";

import ProjectForm from "../../../features/projects/components/ProjectForm";

import {
  createProject,
  updateProject,
  getProjectById,
} from "../../../features/projects/services/projectService";

import type {
  CreateProjectRequest,
  ProjectResponse,
} from "../../../features/projects/types/project.types";

import type { WorkspaceResponse } from "../../../features/workspaces/types/workspace.types";

import styles from "./Projects.module.css";

export default function ProjectFormPage() {
  const workspace = useOutletContext<WorkspaceResponse>();

  const { projectId } = useParams();

  const navigate = useNavigate();

  const [project, setProject] = useState<ProjectResponse | null>(null);

  const [error, setError] = useState("");

  const baseUrl = `/app/${workspace.id}/projects`;

  // verifica se estamos a criar ou editar
  const isEditing = projectId !== undefined;

  // consulta os dados existentes quando estamos a editar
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

  // cria ou atualiza o projeto através da api
  async function handleSave(request: CreateProjectRequest) {
    const result = projectId
      ? await updateProject(workspace.id, projectId, request)
      : await createProject(workspace.id, request);

    navigate(`${baseUrl}/${result.id}`, { replace: true });
  }

  if (workspace.role === "Viewer") {
    return (
      <section className={styles.page}>
        <h1>Sem permissões</h1>

        <p>Não tens autorização para alterar projetos.</p>

        <Link to={baseUrl}>Voltar aos projetos</Link>
      </section>
    );
  }

  if (error) {
    return (
      <section className={styles.page}>
        <p className={styles.error} role="alert">
          {error}
        </p>

        <Link to={baseUrl}>Voltar aos projetos</Link>
      </section>
    );
  }

  if (isEditing && project === null) {
    return <p role="status">A carregar projeto...</p>;
  }

  if (project?.archivedAt) {
    return (
      <section className={styles.page}>
        <h1>Projeto arquivado</h1>

        <p>Este projeto não pode ser editado.</p>

        <Link to={baseUrl}>Voltar aos projetos</Link>
      </section>
    );
  }

  return (
    <section className={styles.page}>
      <title>
        {isEditing ? "Editar projeto | RepoMind" : "Criar projeto | RepoMind"}
      </title>

      <div className={styles.header}>
        <div>
          <h1>{isEditing ? "Editar projeto" : "Novo projeto"}</h1>

          <p>
            {isEditing
              ? "Atualiza os dados do projeto."
              : "Cria um projeto no teu workspace."}
          </p>
        </div>
      </div>

      <ProjectForm
        key={project?.id ?? "new"}
        initialName={project?.name}
        initialDescription={project?.description}
        submitLabel={isEditing ? "Guardar alterações" : "Criar projeto"}
        cancelTo={isEditing ? `${baseUrl}/${projectId}` : baseUrl}
        onSave={handleSave}
      />
    </section>
  );
}
