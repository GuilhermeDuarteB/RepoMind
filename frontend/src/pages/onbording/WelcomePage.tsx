
import { Navigate } from "react-router-dom";

// encaminha o utilizador para a seleção de workspaces
export default function WelcomePage() {
    return <Navigate to="/workspaces" replace />;
}
