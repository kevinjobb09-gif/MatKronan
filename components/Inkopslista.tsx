"use client";

import { useState } from "react";
import type { Roll } from "@/lib/varor";
import { VARA } from "@/lib/varor";
import { bytesForslag, inkopText, type Inkopsrad } from "@/lib/vecka";
import { useVal } from "./Val";

// Inköpslistan i butiksordning. Det man bockar av sparas i mobilen, så att listan
// ser likadan ut när man öppnar sidan igen i butiken.

const AVDELNINGAR: { namn: string; roller: Roll[] }[] = [
  { namn: "🥦 Frukt och grönt", roller: ["gronsak", "frukt"] },
  { namn: "🍗 Protein: kött, fisk och vego", roller: ["protein"] },
  { namn: "🧀 Mejeri", roller: ["mejeri"] },
  { namn: "🍝 Pasta, ris och bröd", roller: ["kolhydrat"] },
  { namn: "🥫 Skafferi och såser", roller: ["sas", "fett", "ovrigt"] },
  { namn: "🧂 Kryddor", roller: ["krydda"] },
];

function Rad({ r, kanAndra }: { r: Inkopsrad; kanAndra: boolean }) {
  const { bockat, bocka, plan, setPlan, allergier } = useVal();
  const [oppen, setOppen] = useState(false);
  const klar = bockat.includes(r.vara.id);
  const byten = kanAndra ? bytesForslag(r.vara.id, { ata: plan.ata, allergier, undvik: plan.undvik }) : [];
  return (
    <li className={klar ? "klar" : ""}>
      <label>
        <input type="checkbox" checked={klar} onChange={() => bocka(r.vara.id)} />
        <span>
          <strong>{r.vara.namn}</strong>
          <small>{inkopText(r)}</small>
        </span>
      </label>
      {kanAndra && !klar && (
        <button type="button" className="lank liten" aria-expanded={oppen} onClick={() => setOppen(!oppen)}>
          Ändra
        </button>
      )}
      {oppen && (
        <div className="bytesval">
          {byten.length > 0 && <span className="liten">Byt mot:</span>}
          {byten.map((b) => (
            <button
              key={b.id}
              type="button"
              className="chip"
              onClick={() => {
                setPlan({ byten: { ...plan.byten, [r.vara.id]: b.id } });
                setOppen(false);
              }}
            >
              {b.namn}
            </button>
          ))}
          <button
            type="button"
            className="chip"
            onClick={() => {
              setPlan({ undvik: [...plan.undvik, r.vara.id] });
              setOppen(false);
            }}
          >
            🚫 Vill inte ha
          </button>
        </div>
      )}
    </li>
  );
}

export default function Inkopslista() {
  const { vecka, bockat, rensaBockat, plan, setPlan, kedja } = useVal();
  const [dolj, setDolj] = useState(false);
  const { varor, basvaror } = vecka.inkop;
  const antalKlara = varor.filter((r) => bockat.includes(r.vara.id)).length;
  const synliga = (lista: Inkopsrad[]) => (dolj ? lista.filter((r) => !bockat.includes(r.vara.id)) : lista);

  return (
    <div className="inkopslista">
      <div className="inkop-status">
        <div>
          <strong>
            {antalKlara} av {varor.length} klara
          </strong>
          <div className="steg-mataren" aria-hidden="true">
            <span style={{ width: `${varor.length ? (antalKlara / varor.length) * 100 : 0}%` }} />
          </div>
        </div>
        <div className="inkop-verktyg">
          <button type="button" className="chip" aria-pressed={dolj} onClick={() => setDolj(!dolj)}>
            {dolj ? "Visa allt" : "Dölj klara"}
          </button>
          {bockat.length > 0 && (
            <button type="button" className="chip" onClick={rensaBockat}>
              Börja om
            </button>
          )}
        </div>
      </div>

      {AVDELNINGAR.map((a) => {
        const rader = synliga(varor.filter((r) => a.roller.includes(r.vara.roll)));
        if (!rader.length) return null;
        return (
          <section key={a.namn} className="avdelning">
            <h3>{a.namn}</h3>
            <ul className="inkop">
              {rader.map((r) => (
                <Rad key={r.vara.id} r={r} kanAndra />
              ))}
            </ul>
          </section>
        );
      })}

      {basvaror.length > 0 && (
        <details className="avdelning basvaror">
          <summary>Basvaror du kanske redan har hemma ({basvaror.length})</summary>
          <ul className="inkop">
            {synliga(basvaror).map((r) => (
              <Rad key={r.vara.id} r={r} kanAndra={false} />
            ))}
          </ul>
        </details>
      )}

      {(plan.undvik.length > 0 || Object.keys(plan.byten).length > 0) && (
        <p className="liten">
          {plan.undvik.length > 0 && <>Du vill inte ha: {plan.undvik.map((id) => VARA[id]?.namn).join(", ")}. </>}
          {Object.entries(plan.byten).map(([fran, till]) => (
            <span key={fran}>
              {VARA[fran]?.namn} → {VARA[till]?.namn}.{" "}
            </span>
          ))}
          <button type="button" className="lank" onClick={() => setPlan({ undvik: [], byten: {} })}>
            Ångra ändringarna
          </button>
        </p>
      )}
      <p className="liten">
        Pris visas när MatKronan öppnar
        {kedja && kedja !== "Annan" ? ` (för ${kedja}, med källa och datum)` : " (med källa och datum)"}.
      </p>
    </div>
  );
}
