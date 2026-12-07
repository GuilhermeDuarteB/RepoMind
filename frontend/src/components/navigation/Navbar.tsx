import { Link } from "react-router-dom";
import styles from "./Navbar.module.css"

export default function Navbar(){
    return(
        <main>
            <nav>
                <h1>testado2</h1>
                <Link to={"/login"} className={styles.navLink}>Login</Link>
            </nav>
        </main>
    )
}