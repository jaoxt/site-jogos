import React from "react";
import { jogos } from "../dados/dados";
import CardJogo from "../components/jogos/CardJogo";

function Jogos() {
  return (
    <div>
      <h1>Todos os Jogos</h1>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:"1rem",marginTop:"1rem"}}>
        {jogos.map(j => <CardJogo key={j.id} jogo={j} />)}
      </div>
    </div>
  );
}

export default Jogos;
