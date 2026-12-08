import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import styles from "./LinkButton.module.css"

interface LinkButtonProps{
    to: string;
    children: ReactNode;
    variant?: "primary" | "outline" | "secondary";
}

export default function LinkButton({
 to, 
 children, 
 variant="primary"
} : LinkButtonProps){
    return(
        <Link to={to}
        className={`${styles.button} ${styles[variant]}`}
        >
            {children}
        </Link>
    )
}