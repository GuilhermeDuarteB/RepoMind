import { useState, type FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../features/auth/hooks/useAuth";
import Button from "../../components/buttons/LinkButton/Button";
import LinkButton from "../../components/buttons/LinkButton/LinkButton";
import stylesLogin from "./LoginPage.module.css";
import styles from "./RegisterPage.module.css";
import RepoMind_icon from "../../assets/RepoMind_icon.png";

const ACTIVITY_BARS = [
  { height: 22, variant: "violet" },
  { height: 34, variant: "blue" },
  { height: 30, variant: "blue" },
  { height: 48, variant: "blue" },
  { height: 42, variant: "violet" },
  { height: 100, variant: "blue" },
  { height: 52, variant: "blue" },
  { height: 68, variant: "blue" },
  { height: 56, variant: "violet" },
  { height: 74, variant: "blue" },
  { height: 64, variant: "blue" },
  { height: 92, variant: "blue" },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const {login} = useAuth()
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login({
        email,
        password,
        rememberMe,
      });

      navigate("/welcome", { replace: true });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Erro ao iniciar sessão."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className={styles.container}>
      <title>Iniciar Sessão - RepoMind</title>

      {/* COLUNA DA ESQUERDA */}
      <section className={styles.leftSide}>
        <div className={styles.formWrapper}>
          <Link to="/" className={styles.brand}>
            <img
              src={RepoMind_icon}
              alt="Logo do RepoMind"
              className={styles.logo}
            />
            <span className={styles.brandName}>RepoMind</span>
          </Link>

          {/* Título */}
          <div className={styles.header}>
            <h1>Bem-vindo de volta</h1>
            <p>Inicia sessão para acederes ao teu workspace.</p>
          </div>

          {/* Formulário */}
          <form onSubmit={handleLogin} className={styles.form}>
            <div className={styles.inputGroup}>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="nome@exemplo.pt"
                autoComplete="email"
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
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                maxLength={128}
              />
            </div>

            <label className={stylesLogin.checkboxGroup}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Manter sessão iniciada</span>
            </label>

            {error && (
              <p role="alert" className={styles.error}>
                {error}
              </p>
            )}

            <div className={styles.actions}>
              <Button type="submit" variant="primary" loading={loading}>
                {loading ? "A entrar..." : "Iniciar sessão"}
              </Button>

              <LinkButton to="/register" variant="outline">
                Criar conta
              </LinkButton>
            </div>
          </form>

          <div className={styles.plannedSection} />
        </div>
      </section>

      {/* COLUNA DA DIREITA */}
      <aside className={styles.rightSide}>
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
                <img
                  src={RepoMind_icon}
                  alt="Dev Studio"
                  className={stylesLogin.logoSmall}
                />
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