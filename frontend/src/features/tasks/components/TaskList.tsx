import { useEffect, useState } from "react";
import { ListChecks, Plus } from "lucide-react";

import TaskForm from "./TaskForm";

import { createTask, getTasks } from "../services/taskService";

import type {
  CreateTaskRequest,
  TaskResponse,
  TaskStatus,
  TaskPriority,
} from "../types/task.types";

import styles from "./Tasks.module.css";

interface TaskListProps {
  workspaceId: string;
  projectId: string;
  canCreate: boolean;
}

// define os nomes apresentados para cada estado
const statusLabels: Record<TaskStatus, string> = {
  Backlog: "Backlog",
  Todo: "Por fazer",
  InProgress: "Em curso",
  InReview: "Em revisão",
  Done: "Concluída",
};

// define os nomes apresentados para cada prioridade
const priorityLabels: Record<TaskPriority, string> = {
  Low: "Baixa",
  Medium: "Média",
  High: "Alta",
  Urgent: "Urgente",
};

// apresenta as tarefas associadas a um projeto
export default function TaskList({
  workspaceId,
  projectId,
  canCreate,
}: TaskListProps) {
  const [tasks, setTasks] = useState<TaskResponse[] | null>(null);

  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);

  // consulta as tarefas quando o componente é carregado
  useEffect(() => {
    const controller = new AbortController();

    getTasks(workspaceId, projectId, controller.signal)
      .then((result) => {
        if (!controller.signal.aborted) {
          setTasks(result);
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setError(
            error instanceof Error
              ? error.message
              : "Não foi possível carregar as tarefas.",
          );
        }
      });

    return () => controller.abort();
  }, [workspaceId, projectId]);

  // cria uma tarefa e atualiza a listagem
  async function handleCreate(request: CreateTaskRequest) {
    const task = await createTask(workspaceId, projectId, request);

    setTasks((previous) => [task, ...(previous ?? [])]);

    setShowForm(false);
  }

  return (
    <section className={styles.panel}>
      <div className={styles.header}>
        <div className={styles.heading}>
          <ListChecks size={22} />
          <h2>Tarefas</h2>

          {tasks !== null && (
            <span className={styles.count}>{tasks.length}</span>
          )}
        </div>

        {canCreate && tasks !== null && !error && !showForm && (
          <button
            type="button"
            className={styles.primaryButton}
            onClick={() => setShowForm(true)}
          >
            <Plus size={18} />
            Nova tarefa
          </button>
        )}
      </div>

      {showForm && canCreate && (
        <TaskForm onSave={handleCreate} onCancel={() => setShowForm(false)} />
      )}

      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : tasks === null ? (
        <p role="status">A carregar tarefas...</p>
      ) : tasks.length === 0 ? (
        <div className={styles.empty}>
          <ListChecks size={32} />
          <p>Este projeto ainda não tem tarefas.</p>
        </div>
      ) : (
        <div className={styles.list}>
          {tasks.map((task) => (
            <article key={task.id} className={styles.task}>
              <div className={styles.taskTop}>
                <h3>{task.title}</h3>

                <div className={styles.badges}>
                  <span className={styles.status}>
                    {statusLabels[task.status]}
                  </span>

                  <span
                    className={`${styles.priority} ${styles[task.priority]}`}
                  >
                    {priorityLabels[task.priority]}
                  </span>
                </div>
              </div>

              {task.description && <p>{task.description}</p>}

              <div className={styles.metadata}>
                <small>
                  Criada em{" "}
                  {new Date(task.createdAt).toLocaleDateString("pt-PT")}
                </small>

                {task.dueAt && (
                  <small>
                    Prazo: {new Date(task.dueAt).toLocaleString("pt-PT")}
                  </small>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
