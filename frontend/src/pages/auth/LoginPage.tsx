
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../../features/auth/services/authService";

export default function LoginPage() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleLogin(
        event: FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {
            await login({
                email,
                password,
                rememberMe
            });

            navigate("/welcome", { replace: true });

        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Login failed."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <main>
            <h1>Welcome back</h1>

            <form onSubmit={handleLogin}>

                <input
                    type="email"
                    placeholder="Email"
                    aria-label="Email"
                    autoComplete="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    maxLength={256}
                />

                <input
                    type="password"
                    placeholder="Password"
                    aria-label="Password"
                    autoComplete="current-password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    maxLength={128}
                />

                <label>
                    <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={e =>
                            setRememberMe(e.target.checked)
                        }
                    />
                    Remember me
                </label>

                {error && <p role="alert">{error}</p>}

                <button type="submit" disabled={loading}>
                    {loading ? "Signing in..." : "Login"}
                </button>

            </form>

            <Link to="/register">
                Create account
            </Link>
        </main>
    );
}
