import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../../features/auth/services/authService";
import Button from "../../components/buttons/LinkButton/Button";
import LinkButton from "../../components/buttons/LinkButton/LinkButton";
import styles from "./RegisterPage.module.css";

const ACTIVITY_BARS = [
  { height: 22, variant: "violet" },
  { height: 34, variant: "blue" },
  { height: 30, variant: "blue" },
  { height: 48, variant: "blue" },
  { height: 42, variant: "violet" },
  { height: 58, variant: "blue" },
  { height: 52, variant: "blue" },
  { height: 68, variant: "blue" },
  { height: 56, variant: "violet" },
  { height: 74, variant: "blue" },
  { height: 64, variant: "blue" },
  { height: 92, variant: "blue" },
];

export default function RegisterPage() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register({ fullName, email, password });
      navigate("/login", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao criar conta.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className={styles.container}>
      <title>Criar Conta - RepoMind</title>

      {/* COLUNA DA ESQUERDA */}
      <section className={styles.leftSide}>
        <div className={styles.formWrapper}>

          {/* Título */}
          <div className={styles.header}>
            <h1>Criar conta</h1>
            <p>Cria uma conta para começares o teu primeiro projeto.</p>
          </div>

          {/* Formulário */}
          <form onSubmit={handleRegister} className={styles.form}>
            <div className={styles.inputGroup}>
              <label htmlFor="fullName">Nome</label>
              <input
                id="fullName"
                type="text"
                placeholder="Escreve um nome"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                maxLength={150}
              />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="nome@exemplo.pt"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                maxLength={256}
              />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="password">Palavra-passe</label>
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                maxLength={128}
              />
            </div>

            {error && (
              <p role="alert" className={styles.error}>
                {error}
              </p>
            )}

            <div className={styles.actions}>
              <Button type="submit" variant="primary" loading={loading}>
                {loading ? "A criar conta..." : "Criar conta"}
              </Button>

              <LinkButton to="/login" variant="outline">
                Já tenho conta
              </LinkButton>
            </div>
          </form>

          {/* Divisor e OAuth planeado */}
          <div className={styles.plannedSection}>
            <p className={styles.plannedLabel}>
              Outras opções de acesso · Planeadas
            </p>
            <div className={styles.plannedBadges}>
              <span className={styles.oauthBadge}>GitHub</span>
              <span className={styles.oauthBadge}>Google</span>
            </div>
          </div>
        </div>
      </section>

      {/* COLUNA DA DIREITA */}
      <aside className={styles.rightSide}>
        <div className={styles.brand}>
        </div>

        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h2>
              Build. Manage.
              <br />
              <span>Understand.</span>
            </h2>
            <p>
              Planeia trabalho, explora código e partilha decisões no teu
              workspace.
            </p>
          </div>

          {/* Cartão Dev Studio */}
          <div className={styles.previewCard}>
            <div className={styles.cardHeader}>
              <div className={styles.cardTitle}>
                <span className={styles.logoBadgeSmall}>rm</span>
                <span>Dev Studio</span>
              </div>
              <span className={styles.workspaceTag}>Workspace</span>
            </div>

            <div className={styles.statsGrid}>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>Projetos</span>
                <strong className={styles.statValue}>4</strong>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>Pendentes</span>
                <strong className={styles.statValue}>12</strong>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>Concluídas</span>
                <strong className={styles.statValue}>28</strong>
              </div>
            </div>

            <div className={styles.chartSection}>
              <span className={styles.chartTitle}>
                Atividade de desenvolvimento
              </span>
              <div className={styles.chartBars}>
                {ACTIVITY_BARS.map((bar, index) => (
                  <div
                    key={index}
                    className={`${styles.bar} ${
                      bar.variant === "violet"
                        ? styles.barViolet
                        : styles.barBlue
                    }`}
                    style={{ height: `${bar.height}px` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div />
      </aside>
    </main>
  );
}