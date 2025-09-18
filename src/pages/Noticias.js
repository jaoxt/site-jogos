import React from "react";
import { noticias } from "../dados/dados";

function Noticias() {
  return (
    <div>
      <h1>Notícias</h1>
      {noticias.map(n => (
        <article key={n.id} style={{background:"var(--card)",padding:"1rem",marginBottom:"1rem",borderRadius:"10px"}}>
          <h3>{n.titulo}</h3>
          <p style={{color:"var(--muted)"}}>{new Date(n.data).toLocaleDateString()}</p>
          <p>{n.resumo}</p>
        </article>
      ))}
    </div>
  );
}

export default Noticias;
