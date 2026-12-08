import { Link } from "react-router-dom";
import Navbar from "../../components/navigation/Navbar";

// Página principal e pública do RepoMind.
export default function HomePage() {
    return (    
        <main>
            <Navbar/>
            
             <title>Home Page - RepoMind</title>

             
            <h1>RepoMind</h1>
            <p>Build. Manage. Understand.</p>

            <Link to="/login">Sign in</Link>

            <Link to="/register">Get started</Link>
        </main>
    );
}