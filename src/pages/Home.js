import React from "react";
import { jogos } from "../dados/dados";
import CardJogo from "../components/jogos/CardJogo";

function Home() {
  const destaques = jogos.slice(0,3);
  return (
    <div>
      <h1>Bem-vindo ao GameWorld 🎮</h1>
      <p style={{color:"var(--muted)"}}>Fique por dentro das novidades do mundo gamer!</p>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:"1rem",marginTop:"1rem"}}>
        {destaques.map(j => <CardJogo key={j.id} jogo={j} />)}
      </div>
    </div>
  );
}

export default Home;
