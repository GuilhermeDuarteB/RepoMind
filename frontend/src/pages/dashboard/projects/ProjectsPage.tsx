import { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { Layers, Plus, Search } from "lucide-react";

import { getProjects } from "../../../features/projects/services/projectService";

import type { ProjectResponse } from "../../../features/projects/types/project.types";
import type { WorkspaceResponse } from "../../../features/workspaces/types/workspace.types";

import styles from "./Projects.module.css";

export default function ProjectsPage() {
  const workspace = useOutletContext<WorkspaceResponse>();

  const [projects, setProjects] = useState<ProjectResponse[] | null>(null);

  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const baseUrl = `/app/${workspace.id}/projects`;

  const canCreate = workspace.role !== "Viewer";

  // consulta os projetos quando a página é carregada
  useEffect(() => {
    const controller = new AbortController();

    getProjects(workspace.id, controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) {
          setProjects(result);
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setError(
            error instanceof Error
              ? error.message
              : "Não foi possível carregar os projetos.",
          );
        }
      });

    return () => controller.abort();
  }, [workspace.id]);

  // filtra os projetos através da pesquisa
  const filteredProjects = (projects ?? []).filter((project) =>
    project.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <section className={styles.page}>
      <title>Projetos | RepoMind</title>

      <div className={styles.header}>
        <div>
          <h1>Projetos</h1>

          <p>Gere os projetos de {workspace.name}.</p>
        </div>

        {canCreate && (
          <Link to={`${baseUrl}/new`} className={styles.primaryButton}>
            <Plus size={18} />
            Novo projeto
          </Link>
        )}
      </div>

      <div className={styles.search}>
        <Search size={19} />

        <input
          type="search"
          placeholder="Pesquisar projetos..."
          aria-label="Pesquisar projetos"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : projects === null ? (
        <p role="status">A carregar projetos...</p>
      ) : filteredProjects.length === 0 ? (
        <div className={styles.empty}>
          <Layers size={42} />

          <h2>
            {search.trim() ? "Nenhum resultado" : "Ainda não existem projetos"}
          </h2>

          <p>
            {search.trim()
              ? "Experimenta pesquisar outro nome."
              : "Os projetos deste workspace aparecerão aqui."}
          </p>
        </div>
      ) : (
        <div className={styles.grid}>
          {filteredProjects.map((project) => (
            <article key={project.id} className={styles.card}>
              <div className={styles.cardTop}>
                <div className={styles.projectIcon}>
                  <Layers size={23} />
                </div>

                <span className={styles.status}>
                  {project.archivedAt ? "Arquivado" : "Ativo"}
                </span>
              </div>

              <h2>{project.name}</h2>

              <p>{project.description || "Sem descrição."}</p>

              <small>
                Criado em{" "}
                {new Date(project.createdAt).toLocaleDateString("pt-PT")}
              </small>

              <Link
                to={`${baseUrl}/${project.id}`}
                className={styles.secondaryButton}
              >
                Ver projeto
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
