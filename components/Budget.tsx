"use client";

import { useState } from "react";
import { foreslagenFriHandling, veckoplan, type Upplagg } from "@/lib/budget";
import { useVal } from "./Val";
import Valkort from "./Valkort";

const kr = (n: number) => `${n.toLocaleString("sv-SE")} kr`;

export default function Budget() {
  const { budget } = useVal();
  const [fri, setFri] = useState<number | null>(null);
  const [upplagg, setUpplagg] = useState<Upplagg>("basvaror-vecka-1");
  const forslag = foreslagenFriHandling(budget);
  const plan = veckoplan(budget, fri ?? forslag, upplagg);
  return (
    <div className="resultat">
      <h3>Din månad: {kr(budget)}</h3>
      <div className="veckor">
        {plan.veckor.map((v, i) => (
          <div key={i} className={`vecka${i === 0 && upplagg === "basvaror-vecka-1" ? " forsta" : ""}`}>
            <span>Vecka {i + 1}</span>
            <strong>{kr(v)}</strong>
          </div>
        ))}
      </div>
      <p className="forklaring">
        Plus <strong>{kr(plan.friHandling)}</strong> till fri handling (kaffe, snacks, fredagsmys).{" "}
        {upplagg === "basvaror-vecka-1"
          ? "Vecka 1 blir dyrare eftersom du köper basvaror som räcker hela månaden."
          : "Basvarorna köps lite i taget, så alla veckor kostar ungefär lika mycket."}
      </p>
      <details className="finjustera">
        <summary>Finjustera fri handling och basvaror</summary>
        <label className="falt">
          <span>
            Fri handling i månaden <small>(förslag: {kr(forslag)})</small>
          </span>
          <input
            type="range"
            min={0}
            max={Math.max(0, Math.floor(budget / 2))}
            step={50}
            value={Math.min(fri ?? forslag, Math.floor(budget / 2))}
            onChange={(e) => setFri(Number(e.target.value))}
          />
          <div className="rad">
            <strong>{kr(plan.friHandling)}</strong>
            {fri !== null && fri !== forslag && (
              <button type="button" className="lank" onClick={() => setFri(null)}>
                Använd förslaget
              </button>
            )}
          </div>
        </label>
        <Valkort
          namn="upplagg"
          rubrik="Basvaror (ris, pasta, kryddor, frys)"
          alternativ={[
            { varde: "basvaror-vecka-1", titel: "Köp dem vecka 1", text: "Dyrare första veckan, billigare sen" },
            { varde: "jamnt", titel: "Sprid ut dem", text: "Ungefär lika varje vecka" },
          ]}
          valt={upplagg}
          onVal={(v) => setUpplagg(v as Upplagg)}
        />
      </details>
    </div>
  );
}

