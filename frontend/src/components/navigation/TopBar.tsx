import UserMenu from "./UserMenu";

import styles from "./Topbar.module.css";

interface TopbarProps {
    workspaceName: string;
}

export default function Topbar({
    workspaceName
}: TopbarProps) {

    return (
        <header className={styles.topbar}>

            <div className={styles.workspaceName}>
                {workspaceName}
            </div>

            <div className={styles.actions}>
                <UserMenu />
            </div>

        </header>
    );
}