import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { register } from "../../features/auth/services/authService";
import Button from "../../components/buttons/LinkButton/Button";
import LinkButton from "../../components/buttons/LinkButton/LinkButton";
import styles from "./RegisterPage.module.css";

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
            await register({
                fullName,
                email,
                password
            });

            navigate("/login", { replace: true });
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Registration failed."
            );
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
                    <div className={styles.header}>
                        <h1>Criar conta</h1>
                        <p>Cria uma conta para começares o teu primeiro projeto.</p>
                    </div>

                    <form onSubmit={handleRegister} className={styles.form}>
                        <div className={styles.inputGroup}>
                            <label htmlFor="fullName">Nome</label>
                            <input
                                id="fullName"
                                type="text"
                                placeholder="Escreve o seu Nome"
                                value={fullName}
                                onChange={e => setFullName(e.target.value)}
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
                                onChange={e => setEmail(e.target.value)}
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
                                onChange={e => setPassword(e.target.value)}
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

                        <Button type="submit" variant="primary" loading={loading}>
                            {loading ? "A Criar Conta..." : "Criar Conta"}
                        </Button>
                    </form>

                    <LinkButton to="/login" variant="outline">
                        Já tenho conta
                    </LinkButton>
                </div>
            </section>

            {/* COLUNA DA DIREITA */}
            <aside className={styles.rightSide}>
                <div className={styles.brand}>RepoMind</div>

                <div className={styles.heroText}>
                    <h2>Build. Manage. Understand.</h2>
                    <p>Planeia trabalho, explora código e partilha decisões no teu workspace.</p>
                </div>

                <div />
            </aside>
        </main>
    );
}