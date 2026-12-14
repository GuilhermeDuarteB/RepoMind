import { Link, Outlet, useOutletContext } from "react-router-dom";

import type { UserResponse } from "../features/auth/types/auth.types";

import UserMenu from "../components/navigation/UserMenu";

import logo from "../assets/RepoMind_icon.png";
import styles from "./OnboardingLayout.module.css";

// define o layout comum das páginas de onboarding
export default function OnboardingLayout() {

    const user = useOutletContext<UserResponse>();

    return (
        <div className={styles.layout}>

            <header className={styles.header}>

                <Link to="/" className={styles.brand}>
                    <img src={logo} alt="RepoMind" />
                    <span>RepoMind</span>
                </Link>

                <UserMenu />

            </header>

            <main className={styles.content}>
                <Outlet context={user} />
            </main>

        </div>
    );
}