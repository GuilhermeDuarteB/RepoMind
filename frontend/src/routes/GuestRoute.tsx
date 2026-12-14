import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../features/auth/hooks/useAuth";

// permite o acesso apenas a utilizadores não autenticados
export default function GuestRoute() {

    const { isAuthenticated, loading, error } = useAuth();

    if (loading) {
        return <p>A verificar sessão...</p>;
    }

    if (error) {
        return <p role="alert">{error}</p>;
    }

    if (isAuthenticated) {
        return <Navigate to="/workspaces" replace />;
    }

    return <Outlet />;
}