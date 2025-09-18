import React from "react";
import { FaTwitter, FaTwitch, FaYoutube } from "react-icons/fa";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© 2025 GameWorld - Todos os direitos reservados</p>
      <div className={styles.social}>
        <a href="#"><FaTwitter/></a>
        <a href="#"><FaTwitch/></a>
        <a href="#"><FaYoutube/></a>
      </div>
    </footer>
  );
}

export default Footer;
