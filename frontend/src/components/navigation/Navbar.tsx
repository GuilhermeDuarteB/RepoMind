import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";
import LinkButton from "../buttons/LinkButton/LinkButton";
import RepoMind_Icon from "../../assets/RepoMind_icon.png";
import RepoMind_Nome from "../../assets/RepoMind_nome.png";

export default function Navbar() {
  return (
    <header>
      <nav>
        <Link to={"/"}>
            <img src={RepoMind_Icon} alt="Logo do RepoMind" className={styles.logo} />
            <img src={RepoMind_Nome} alt="Logo do RepoMind" className={styles.name} />
        </Link>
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
