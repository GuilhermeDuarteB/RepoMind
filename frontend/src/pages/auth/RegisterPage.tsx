
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../../features/auth/services/authService";
import Button from "../../components/buttons/LinkButton/Button";

export default function RegisterPage() {

    const navigate = useNavigate();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleRegister(
        event: FormEvent<HTMLFormElement>
    ) {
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
        <main>
            <title>Criar Conta - RepoMind</title>

            <h1>Criar Conta </h1>
            <p>Cria uma conta para começares o teu primeiro projeto!</p>

            <form onSubmit={handleRegister}>

                <input
                    type="text"
                    placeholder="Escreva o seu Nome"
                    aria-label="Full name"
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    required
                    maxLength={150}
                />

                <input
                    type="email"
                    placeholder="Email"
                    aria-label="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    maxLength={256}
                />

                <input
                    type="password"
                    placeholder="Password"
                    aria-label="Password"
                    autoComplete="new-password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    minLength={6}
                    maxLength={128}
                />

                {error && <p role="alert">{error}</p>}

                <Button type="submit" variant="primary" loading = {loading}>
                    {loading ? "A Criar Conta..." : "Criar Conta"}
                </Button>

            </form>

            <Link to="/login">
                Already have an account?
            </Link>
        </main>
    );
}
