
import { useState } from "react";
import {
    Link,
    Outlet,
    useNavigate,
    useOutletContext
} from "react-router-dom";

import type { UserResponse } from "../features/auth/types/auth.types";
import { logout } from "../features/auth/services/authService";

import logo from "../assets/RepoMind_icon.png";
import styles from "./OnboardingLayout.module.css";

// define o layout comum das páginas de onboarding
export default function OnboardingLayout() {
    const user = useOutletContext<UserResponse>();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // termina a sessão e encaminha para o login
    async function handleLogout() {
        setLoading(true);
        setError("");

        try {
            await logout();
            navigate("/login", { replace: true });
        } catch {
            setError("Não foi possível terminar a sessão.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className={styles.layout}>
            <header className={styles.header}>
                <Link to="/workspaces" className={styles.brand}>
                    <img src={logo} alt="RepoMind" />
                    <span>RepoMind</span>
                </Link>

                <div className={styles.account}>
                    <div className={styles.user}>
                        <strong>{user.fullName}</strong>
                        <span>{user.email}</span>
                    </div>

                    <button
                        type="button"
                        className={styles.logout}
                        onClick={handleLogout}
                        disabled={loading}
                    >
                        {loading ? "A sair..." : "Terminar sessão"}
                    </button>
                </div>
            </header>

            {error && (
                <p className={styles.error} role="alert">
                    {error}
                </p>
            )}

            <main className={styles.content}>
                <Outlet context={user} />
            </main>
        </div>
    );
}
