import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaGamepad } from "react-icons/fa";
import styles from "./Navbar.module.css";

function Navbar() {
  const location = useLocation();
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}><FaGamepad/> GameWorld</Link>
        <nav>
          <ul className={styles.menu}>
            <li className={location.pathname === "/" ? styles.active : ""}><Link to="/">Home</Link></li>
            <li className={location.pathname === "/jogos" ? styles.active : ""}><Link to="/jogos">Jogos</Link></li>
            <li className={location.pathname === "/noticias" ? styles.active : ""}><Link to="/noticias">Notícias</Link></li>
            <li className={location.pathname === "/categorias" ? styles.active : ""}><Link to="/categorias">Categorias</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
