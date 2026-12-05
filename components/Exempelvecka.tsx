"use client";

import { useState } from "react";
import { BASVAROR, EXEMPEL } from "@/lib/exempel";

export default function Exempelvecka() {
  const [valt, setValt] = useState(0);
  const vecka = EXEMPEL[valt];

  return (
    <div className="exempel">
      <div className="flikar" role="group" aria-label="Välj hur du vill äta">
        {EXEMPEL.map((e, i) => (
          <button
            key={e.profil}
            type="button"
            className={`flik${i === valt ? " vald" : ""}`}
            aria-pressed={i === valt}
            onClick={() => setValt(i)}
          >
            {e.profil}
          </button>
        ))}
      </div>

      <div className="exempel-grid">
        <div className="kort">
          <h3>Inköpslista</h3>
          <ul className="lista">
            {vecka.lista.map((v) => (
              <li key={v}>
                <label>
                  <input type="checkbox" /> {v}
                </label>
              </li>
            ))}
          </ul>
          <p className="liten">Basvaror du redan har hemma: {BASVAROR}.</p>
        </div>

        <div className="kort">
          <h3>Veckans recept</h3>
          {vecka.recept.map((r) => (
            <details key={r.namn} className="recept">
              <summary>{r.namn}</summary>
              <p className="liten">Använder: {r.anvander.join(", ")}</p>
              <p>{r.gor}</p>
            </details>
          ))}
        </div>
      </div>

      <p className="forklaring">
        Det här är ett exempel för en person, utan priser. När MatKronan öppnar räknar den fram
        listan utifrån din veckobudget och din butik, och visar pris, källa och datum för varje vara.
      </p>
    </div>
  );
}
