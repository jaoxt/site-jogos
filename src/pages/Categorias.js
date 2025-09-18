import React, { useState } from "react";
import { jogos, categorias } from "../dados/dados";
import CardJogo from "../components/jogos/CardJogo";

function Categorias() {
  const [filtro, setFiltro] = useState("");

  const filtrados = filtro ? jogos.filter(j => j.genero === filtro) : jogos;

  return (
    <div>
      <h1>Categorias</h1>
      <div style={{marginBottom:"1rem"}}>
        {categorias.map(cat => (
          <button key={cat} className="btn" style={{margin:"0.2rem"}} onClick={()=>setFiltro(cat)}>
            {cat}
          </button>
        ))}
        <button className="btn" style={{margin:"0.2rem"}} onClick={()=>setFiltro("")}>
          Todas
        </button>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:"1rem"}}>
        {filtrados.map(j => <CardJogo key={j.id} jogo={j} />)}
      </div>
    </div>
  );
}

export default Categorias;
