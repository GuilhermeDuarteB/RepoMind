import Navbar from "../../components/navigation/Navbar";
import LinkButton from "../../components/buttons/LinkButton/LinkButton";

import { useAuth } from "../../features/auth/hooks/useAuth";

// apresenta a página pública do repomind
export default function HomePage() {

    const { isAuthenticated, loading, error } = useAuth();

    return (
        <>
            <Navbar />

            <main>
                <title>Home Page - RepoMind</title>

                <h1>RepoMind</h1>

                <p>Build. Manage. Understand.</p>

                {!loading && !error && (
                    isAuthenticated ? (
                        <LinkButton to="/workspaces" variant="primary">
                            Abrir RepoMind
                        </LinkButton>
                    ) : (
                        <>
                            <LinkButton to="/login" variant="outline">
                                Iniciar sessão
                            </LinkButton>

                            <LinkButton to="/register" variant="primary">
                                Começar
                            </LinkButton>
                        </>
                    )
                )}
            </main>
        </>
    );
}