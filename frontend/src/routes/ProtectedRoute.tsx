import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../features/auth/hooks/useAuth";

// protege as páginas que exigem autenticação
export default function ProtectedRoute() {

    const { user, loading, error } = useAuth();

    // apresenta um erro quando não é possível verificar a sessão
    if (error) {
        return <p role="alert">{error}</p>;
    }

    // aguarda pela verificação da sessão
    if (loading) {
        return <p>A verificar sessão...</p>;
    }

    // encaminha utilizadores não autenticados
    if (user === null) {
        return <Navigate to="/login" replace />;
    }

    // permite o acesso às páginas protegidas
    return <Outlet context={user} />;
}