import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";

interface PageTransitionProps {
    children: ReactNode;
}

// aplica uma animação quando muda a página
export default function PageTransition({
    children
}: PageTransitionProps) {

    const location = useLocation();

    return (
        <div
            key={location.pathname}
            className="page-transition"
        >
            {children}
        </div>
    );
}