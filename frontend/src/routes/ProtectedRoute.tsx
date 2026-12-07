
import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";

import { getCurrentUser } from "../features/auth/services/authService";
import type { UserResponse } from "../features/auth/types/auth.types";

// Verifica se existe uma sessão válida antes de
// permitir o acesso às páginas protegidas.

export default function ProtectedRoute() {

    const [user, setUser] =
        useState<UserResponse | null | undefined>(undefined);

    const [error, setError] = useState("");

    useEffect(() => {

        let active = true;

        getCurrentUser()
            .then(result => {
                if (active) {
                    setUser(result);
                }
            })
            .catch(() => {
                if (active) {
                    setError("Unable to verify your session.");
                }
            });

        return () => {
            active = false;
        };

    }, []);

    if (error) {
        return <p role="alert">{error}</p>;
    }

    if (user === undefined) {
        return <p>Loading...</p>;
    }

    if (user === null) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet context={user} />;
}
