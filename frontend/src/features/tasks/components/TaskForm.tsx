import { useState, type FormEvent } from "react";

import type { CreateTaskRequest, TaskPriority } from "../types/task.types";

import styles from "./Tasks.module.css";

interface TaskFormProps {
  onSave: (request: CreateTaskRequest) => Promise<void>;
  onCancel: () => void;
}

// apresenta o formulário de criação de tarefas
export default function TaskForm({ onSave, onCancel }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [priority, setPriority] = useState<TaskPriority>("Medium");

  const [dueAt, setDueAt] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // valida e envia os dados da tarefa
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");

    if (!title.trim()) {
      setError("Introduz o título da tarefa.");
      return;
    }

    setLoading(true);

    try {
      await onSave({
        title: title.trim(),
        description: description.trim() || null,
        priority,
        dueAt: dueAt ? new Date(dueAt).toISOString() : null,
      });
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Não foi possível criar a tarefa.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h3>Nova tarefa</h3>

      <div className={styles.field}>
        <label htmlFor="taskTitle">Título</label>

        <input
          id="taskTitle"
          type="text"
          placeholder="Ex.: Criar página de login"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          maxLength={160}
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="taskDescription">Descrição</label>

        <textarea
          id="taskDescription"
          placeholder="Descreve a tarefa..."
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          maxLength={2000}
          rows={4}
        />
      </div>

      <div className={styles.formGrid}>
        <div className={styles.field}>
          <label htmlFor="taskPriority">Prioridade</label>

          <select
            id="taskPriority"
            value={priority}
            onChange={(event) =>
              setPriority(event.target.value as TaskPriority)
            }
          >
            <option value="Low">Baixa</option>
            <option value="Medium">Média</option>
            <option value="High">Alta</option>
            <option value="Urgent">Urgente</option>
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="taskDueAt">Prazo (opcional)</label>

          <input
            id="taskDueAt"
            type="datetime-local"
            value={dueAt}
            onChange={(event) => setDueAt(event.target.value)}
          />
        </div>
      </div>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.secondaryButton}
          disabled={loading}
          onClick={onCancel}
        >
          Cancelar
        </button>

        <button
          type="submit"
          className={styles.primaryButton}
          disabled={loading || !title.trim()}
        >
          {loading ? "A criar..." : "Criar tarefa"}
        </button>
      </div>
    </form>
  );
}
