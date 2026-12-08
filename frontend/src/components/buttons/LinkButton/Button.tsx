import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./LinkButton.module.css"; // Reutiliza o mesmo CSS

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "outline" | "secondary";
  loading?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  loading = false,
  disabled,
  className = "",
  ...props // Apanha automaticamente type="submit", onClick, etc.
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={`${styles.button} ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}