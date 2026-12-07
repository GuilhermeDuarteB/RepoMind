
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../features/auth/services/authService";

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
            <h1>Create account</h1>

            <form onSubmit={handleRegister}>

                <input
                    type="text"
                    placeholder="Full name"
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

                <button type="submit" disabled={loading}>
                    {loading ? "Creating account..." : "Register"}
                </button>

            </form>

            <Link to="/login">
                Already have an account?
            </Link>
        </main>
    );
}
