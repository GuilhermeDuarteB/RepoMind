import { useEffect, useId, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronDown, Layers, LogOut } from "lucide-react";

import { useAuth } from "../../features/auth/hooks/useAuth";
import Avatar from "../avatars/Avatar";
import styles from "./UserMenu.module.css";

export default function UserMenu() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  //fechar dropdown

  useEffect(() => {
    if (!open) return;

    function handleClick(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !menuRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handleClick);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.addEventListener("pointerdown", handleClick);
      document.addEventListener("keydown", handleKey);
    };
  }, [open]);

  //terminar sessao
  async function handleLogout() {
    setLoading(true);
    setError("");

    try {
      await logout();
      navigate("/login", { replace: true });
    } catch {
      setError("Não foi possivel terminar sessão");
    } finally {
      setLoading(false);
    }
  }

  //nao mostra menu quando nao existe user auth
  if (!user) return null;

  const firstName = user.fullName.trim().split(/\s+/)[0];

  return (
    <div className={styles.container} ref={menuRef}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.trigger}
        onClick={() => setOpen((previous) => !previous)}
        aria-label="Abrir menu de utilizador"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
      >
        <Avatar name={user.fullName} size={36} />

        <span className={styles.firstName}>{firstName}</span>

        <ChevronDown size={16} className={open ? styles.rotated : undefined} />
      </button>

      {open && (
        <div id={menuId} className={styles.dropdown}>
          <div className={styles.profile}>
            <Avatar name={user.fullName} size={44} />

            <div className={styles.userInfo}>
              <strong>{user.fullName}</strong>
              <span>{user.email}</span>
            </div>
          </div>
          <div className={styles.divider} />
          <Link
            to={"/workspaces"}
            className={styles.item}
            onClick={() => setOpen(false)}
          >
            <Layers size={18} />
            Os meus Workspaces
          </Link>

          <div className={styles.divider} />

          <button
            type="button"
            className={`${styles.item} ${styles.danger}`}
            onClick={handleLogout}
            disabled={loading}
          >
            <LogOut size={18} />
            {loading ? "A sair..." : "Terminar sessão"}
          </button>
          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
