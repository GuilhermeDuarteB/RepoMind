import { Link } from "react-router-dom";

import styles from "./Navbar.module.css";

import LinkButton from "../buttons/LinkButton/LinkButton";
import UserMenu from "./UserMenu";

import { useAuth } from "../../features/auth/hooks/useAuth";

import RepoMind_Icon from "../../assets/RepoMind_icon.png";
import RepoMind_Nome from "../../assets/RepoMind_nome.png";

export default function Navbar() {

    const { isAuthenticated, loading, error } = useAuth();

    return (
        <header>
            <nav className={styles.navbar}>

                <Link to="/" className={styles.brand}>
                    <img
                        src={RepoMind_Icon}
                        alt="RepoMind"
                        className={styles.logo}
                    />

                    <img
                        src={RepoMind_Nome}
                        alt=""
                        className={styles.name}
                    />
                </Link>

                <div className={styles.navLink}>
                    <Link to="/#produto">Produto</Link>
                    <Link to="/#funcionalidades">Funcionalidades</Link>
                    <Link to="/#precos">Preços</Link>
                    <Link to="/#sobre">Sobre</Link>
                    <Link to="/#contacto">Contacto</Link>
                </div>

                <div className={styles.actions}>

                    {/* aguarda pela verificação da sessão */}
                    {loading ? (
                        <div
                            className={styles.skeleton}
                            role="status"
                            aria-label="A verificar sessão"
                        />
                    ) : error ? (
                        <span className={styles.sessionError}>
                            Sessão indisponível
                        </span>
                    ) : isAuthenticated ? (

                        <UserMenu />

                    ) : (
                        <>
                            <LinkButton to="/login" variant="outline">
                                Iniciar sessão
                            </LinkButton>

                            <LinkButton to="/register" variant="primary">
                                Criar conta
                            </LinkButton>
                        </>
                    )}

                </div>
            </nav>
        </header>
    );
}