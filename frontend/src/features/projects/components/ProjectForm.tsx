import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";

import type { CreateProjectRequest } from "../types/project.types";

import styles from "../../../pages/dashboard/projects/Projects.module.css";

interface ProjectFormProps {
  initialName?: string;
  initialDescription?: string | null;
  submitLabel: string;
  cancelTo: string;

  onSave: (request: CreateProjectRequest) => Promise<void>;
}

// apresenta o formulário de criação e edição
export default function ProjectForm({
  initialName = "",
  initialDescription = null,
  submitLabel,
  cancelTo,
  onSave,
}: ProjectFormProps) {
  const [name, setName] = useState(initialName);

  const [description, setDescription] = useState(initialDescription ?? "");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // valida os dados e executa a operação recebida
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");

    if (!name.trim()) {
      setError("Introduz o nome do projeto.");
      return;
    }

    setLoading(true);

    try {
      await onSave({
        name: name.trim(),
        description: description.trim() || null,
      });
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Não foi possível guardar o projeto.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor="projectName">Nome do projeto</label>

        <input
          id="projectName"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Ex.: RepoMind"
          maxLength={120}
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="projectDescription">Descrição</label>

        <textarea
          id="projectDescription"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Descreve o objetivo do projeto..."
          maxLength={2000}
          rows={6}
        />

        <small>{description.length}/2000 caracteres</small>
      </div>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <div className={styles.actions}>
        <Link to={cancelTo} className={styles.secondaryButton}>
          Cancelar
        </Link>

        <button
          type="submit"
          className={styles.primaryButton}
          disabled={loading || !name.trim()}
        >
          {loading ? "A guardar..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
