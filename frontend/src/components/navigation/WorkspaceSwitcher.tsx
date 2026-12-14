import { useNavigate } from "react-router-dom";

import Avatar from "../avatars/Avatar";

import type {
    WorkspaceResponse
} from "../../features/workspaces/types/workspace.types";

import styles from "./WorkspaceSwitcher.module.css";

interface WorkspaceSwitcherProps {
    workspace: WorkspaceResponse;
    workspaces: WorkspaceResponse[];
}

export default function WorkspaceSwitcher({
    workspace,
    workspaces
}: WorkspaceSwitcherProps) {

    const navigate = useNavigate();

    return (
        <div className={styles.switcher}>

            <Avatar
                name={workspace.name}
                variant="workspace"
                size={38}
            />

            <div className={styles.info}>

                {/* permite selecionar outro workspace */}
                <select
                    className={styles.select}
                    value={workspace.id}
                    aria-label="Selecionar workspace"
                    onChange={(event) =>
                        navigate(`/app/${event.target.value}`)
                    }
                >
                    {workspaces.map((item) => (
                        <option
                            key={item.id}
                            value={item.id}
                        >
                            {item.name}
                        </option>
                    ))}
                </select>

                <span className={styles.role}>
                    {workspace.role}
                </span>

            </div>

        </div>
    );
}