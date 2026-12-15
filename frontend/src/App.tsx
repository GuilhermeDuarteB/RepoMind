import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import HomePage from "./pages/public/HomePage";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";

import WelcomePage from "./pages/onbording/WelcomePage";
import CreateWorkspacePage from "./pages/onbording/CreateWorkspacePage";
import SelectWorkspacePage from "./pages/onbording/SelectWorkspacePage";

import DashboardPage from "./pages/dashboard/DashboardPage";

import ProjectsPage from "./pages/dashboard/projects/ProjectsPage";
import ProjectDetailsPage from "./pages/dashboard/projects/ProjectDetailPage";
import ProjectFormPage from "./pages/dashboard/projects/ProjectFormPage";

import PageTransition from "./components/animations/PageTransition";

import GuestRoute from "./routes/GuestRoute";
import ProtectedRoute from "./routes/ProtectedRoute";

import OnboardingLayout from "./layouts/OnboardingLayout";
import DashboardLayout from "./layouts/DashboardLayout";

export default function App() {
    return (
        <BrowserRouter>

            <Routes>

                {/* rotas públicas */}
                <Route
                    path="/"
                    element={
                        <PageTransition>
                            <HomePage />
                        </PageTransition>
                    }
                />

                {/* rotas exclusivas para visitantes */}
                <Route element={<GuestRoute />}>

                    <Route
                        path="/login"
                        element={
                            <PageTransition>
                                <LoginPage />
                            </PageTransition>
                        }
                    />

                    <Route
                        path="/register"
                        element={
                            <PageTransition>
                                <RegisterPage />
                            </PageTransition>
                        }
                    />

                </Route>

                {/* rotas que exigem autenticação */}
                <Route element={<ProtectedRoute />}>

                    <Route
                        path="/welcome"
                        element={<WelcomePage />}
                    />

                    {/* páginas de onboarding */}
                    <Route element={
                        <PageTransition>
                            <OnboardingLayout />
                        </PageTransition>
                    }>

                        <Route
                            path="/workspaces"
                            element={<SelectWorkspacePage />}
                        />

                        <Route
                            path="/onboarding/workspace"
                            element={<CreateWorkspacePage />}
                        />

                    </Route>

                    {/* páginas internas do workspace */}
                    <Route
                        path="/app/:workspaceId"
                        element={<DashboardLayout />}
                    >

                        {/* visão geral */}
                        <Route
                            index
                            element={<DashboardPage />}
                        />

                        {/* listagem dos projetos */}
                        <Route
                            path="projects"
                            element={<ProjectsPage />}
                        />

                        {/* criação de um projeto */}
                        <Route
                            path="projects/new"
                            element={<ProjectFormPage />}
                        />

                        {/* consulta de um projeto */}
                        <Route
                            path="projects/:projectId"
                            element={<ProjectDetailsPage />}
                        />

                        {/* edição de um projeto */}
                        <Route
                            path="projects/:projectId/edit"
                            element={<ProjectFormPage />}
                        />

                    </Route>

                </Route>

                {/* encaminha os endereços desconhecidos */}
                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />

            </Routes>

        </BrowserRouter>
    );
}