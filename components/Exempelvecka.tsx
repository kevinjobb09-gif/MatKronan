import { BASVAROR, EXEMPEL } from "@/lib/exempel";
import type { Kost } from "@/lib/waitlist";

export default function Exempelvecka({ kost, kedja }: { kost: Kost; kedja: string | null }) {
  const vecka = EXEMPEL.find((e) => e.profil === kost) ?? EXEMPEL[0];

  return (
    <div className="exempel">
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
        listan utifrån din veckobudget
        {kedja && kedja !== "Annan" ? ` och priserna på ${kedja}` : " och din butik"}, och visar
        pris, källa och datum för varje vara.
      </p>
    </div>
  );
}
