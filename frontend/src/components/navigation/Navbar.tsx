import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";
import LinkButton from "../buttons/LinkButton/LinkButton";

export default function Navbar() {
  return (
    <header>
      <nav>
        <h1>testado2</h1>
        <div className={styles.navLink}>
          <Link to={"/#"}>Produto</Link>
          <Link to={"/#"}>Funcionabilidades</Link>
          <Link to={"/#"}>Preços</Link>
          <Link to={"/#"}>Sobre</Link>
          <Link to={"/#"}>Contacto</Link>
          <LinkButton to="/login" variant="outline">
            Iniciar Sessão
          </LinkButton>
          
          <LinkButton to="/register" variant="primary">
          Criar Conta
          </LinkButton>
        </div>
      </nav>
    </header>
  );
}
