
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import HomePage from "./pages/public/HomePage";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";

import WelcomePage from "./pages/onbording/WelcomePage"
import CreateWorkspacePage from "./pages/onbording/CreateWorkspacePage";
import SelectWorkspacePage from "./pages/onbording/SelectWorkspacePage";

import DashboardPage from "./pages/dashboard/DashboardPage";

import ProtectedRoute from "./routes/ProtectedRoute";
import OnboardingLayout from "./layouts/OnboardingLayout";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* rotas públicas */}

                <Route
                    path="/"
                    element={<HomePage />}
                />

                <Route
                    path="/login"
                    element={<LoginPage />}
                />

                <Route
                    path="/register"
                    element={<RegisterPage />}
                />


                {/* rotas que exigem autenticação */}

                <Route element={<ProtectedRoute />}>

                    <Route
                        path="/welcome"
                        element={<WelcomePage />}
                    />

                    {/* páginas com o layout de onboarding */}

                    <Route element={<OnboardingLayout />}>

                        <Route
                            path="/workspaces"
                            element={<SelectWorkspacePage />}
                        />

                        <Route
                            path="/onboarding/workspace"
                            element={<CreateWorkspacePage />}
                        />

                        <Route
                            path="/app/:workspaceId"
                            element={<DashboardPage />}
                        />

                    </Route>

                </Route>


                {/* encaminha os urls desconhecidos para a página inicial */}

                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />

            </Routes>
        </BrowserRouter>
    );
}
