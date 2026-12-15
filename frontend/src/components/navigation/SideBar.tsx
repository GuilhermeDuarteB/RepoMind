import { Link, NavLink } from "react-router-dom";

import {
    LayoutDashboard,
    Layers,
    ListChecks,
    GitBranch,
    BookOpen,
    Network,
    Sparkles,
    ChartColumn,
    Settings
} from "lucide-react";

import type {
    WorkspaceResponse
} from "../../features/workspaces/types/workspace.types";

import WorkspaceSwitcher from "./WorkspaceSwitcher";

import logo from "../../assets/RepoMind_icon.png";
import styles from "./SideBar.module.css";

interface SidebarProps {
    workspace: WorkspaceResponse;
    workspaces: WorkspaceResponse[];
}

// define as opções de navegação futuras
const mainItems = [
    { label: "Tarefas e issues", icon: ListChecks },
    { label: "Repositórios", icon: GitBranch },
    { label: "Documentação", icon: BookOpen },
    { label: "Arquitetura", icon: Network }
];

const secondaryItems = [
    { label: "Assistente IA", icon: Sparkles },
    { label: "Analytics", icon: ChartColumn },
    { label: "Definições", icon: Settings }
];

export default function Sidebar({
    workspace,
    workspaces
}: SidebarProps) {

    return (
        <aside className={styles.sidebar}>

            {/* identidade do repomind */}
            <Link to="/" className={styles.brand}>
                <img src={logo} alt="" />
                <span>RepoMind</span>
            </Link>

            <div className={styles.divider} />

            <WorkspaceSwitcher
                workspace={workspace}
                workspaces={workspaces}
            />

            {/* navegação principal */}
            <nav
                className={styles.navigation}
                aria-label="Navegação do workspace"
            >

                {/* visão geral */}
                <NavLink
                    to={`/app/${workspace.id}`}
                    end
                    className={({ isActive }) =>
                        `${styles.link} ${
                            isActive ? styles.active : ""
                        }`
                    }
                >
                    <LayoutDashboard size={19} />
                    <span>Visão geral</span>
                </NavLink>

                {/* gestão dos projetos */}
                <NavLink
                    to={`/app/${workspace.id}/projects`}
                    className={({ isActive }) =>
                        `${styles.link} ${
                            isActive ? styles.active : ""
                        }`
                    }
                >
                    <Layers size={19} />
                    <span>Projetos</span>
                </NavLink>

                {/* apresenta as opções ainda indisponíveis */}
                {mainItems.map(({ label, icon: Icon }) => (
                    <button
                        key={label}
                        type="button"
                        className={styles.link}
                        disabled
                        title="Disponível em breve"
                    >
                        <Icon size={19} />
                        <span>{label}</span>
                    </button>
                ))}

                <div className={styles.divider} />

                {/* navegação secundária */}
                {secondaryItems.map(({ label, icon: Icon }) => (
                    <button
                        key={label}
                        type="button"
                        className={styles.link}
                        disabled
                        title="Disponível em breve"
                    >
                        <Icon size={19} />
                        <span>{label}</span>
                    </button>
                ))}

            </nav>

        </aside>
    );
}