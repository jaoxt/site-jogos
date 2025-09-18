import React from "react";
import styles from "./CardJogo.module.css";

function CardJogo({ jogo }) {
  return (
    <div className={styles.card}>
      <img src={jogo.capa} alt={jogo.nome} />
      <div className={styles.info}>
        <h3>{jogo.nome}</h3>
        <p>{jogo.genero}</p>
        <button className="btn">Detalhes</button>
      </div>
    </div>
  );
}

export default CardJogo;
