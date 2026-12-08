
import { useState } from "react";
import {
    useNavigate,
    useOutletContext
} from "react-router-dom";

import type { UserResponse } from "../../features/auth/types/auth.types";
import { logout } from "../../features/auth/services/authService";

export default function WelcomePage() {

    const navigate = useNavigate();

    const user = useOutletContext<UserResponse>();

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleLogout() {
        setLoading(true);
        setError("");

        try {
            await logout();

            navigate("/login", { replace: true });

        } catch {
            setError("Unable to sign out.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main>
            <h1>Olá, {user.fullName}!</h1>

            <p>{user.email}</p>

            {error && <p role="alert">{error}</p>}

            <button
                onClick={handleLogout}
                disabled={loading}
            >
                {loading ? "Signing out..." : "Logout"}
            </button>
        </main>
    );
}
