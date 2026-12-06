"use client";

import { useState } from "react";
import { foreslagenFriHandling, veckoplan, type Upplagg } from "@/lib/budget";
import { KEDJOR, type Kost } from "@/lib/waitlist";
import Exempelvecka from "./Exempelvecka";
import { rakna } from "./Matning";
import { useVal } from "./Val";
import Valkort from "./Valkort";
import { SnabbAnmalan } from "./Vantelista";

const kr = (n: number) => `${n.toLocaleString("sv-SE")} kr`;

export const KOSTKORT = [
  { varde: "Vardaglig", ikon: "🍝", titel: "Vardaglig", text: "Vanlig, varierad mat" },
  { varde: "Vegan", ikon: "🥗", titel: "Vegan", text: "Helt växtbaserat" },
  { varde: "Proteinmaxxare", ikon: "💪", titel: "Proteinmaxxare", text: "Mycket protein" },
] as const;

export const BUTIKSKORT = KEDJOR.map((k) => ({ varde: k, titel: k }));

const SNABBVAL = [2000, 3000, 4000, 5000];

export default function Testa() {
  const { budget, setBudget, kost, setKost, kedja, setKedja } = useVal();
  const [fri, setFri] = useState<number | null>(null); // null = använd förslaget
  const [upplagg, setUpplagg] = useState<Upplagg>("basvaror-vecka-1");

  const forslag = foreslagenFriHandling(budget);
  const plan = veckoplan(budget, fri ?? forslag, upplagg);

  return (
    <div className="testa">
      <div className="steg-kort">
        <div className="steg-rubrik"><span className="nr">1</span> Din matbudget i månaden</div>
        <div className="kr-input stor">
          <input
            type="number"
            inputMode="numeric"
            min={0}
            max={20000}
            step={100}
            value={budget}
            aria-label="Matbudget i kronor per månad"
            onChange={(e) => {
              rakna("test_start");
              setBudget(Number(e.target.value));
            }}
          />
          <span>kr</span>
        </div>
        <div className="snabbval">
          {SNABBVAL.map((n) => (
            <button
              key={n}
              type="button"
              className={`chip${budget === n ? " vald" : ""}`}
              onClick={() => {
                rakna("test_start");
                setBudget(n);
              }}
            >
              {kr(n)}
            </button>
          ))}
        </div>
      </div>

      <div className="steg-kort">
        <Valkort
          namn="kost"
          rubrik={<span className="steg-rubrik"><span className="nr">2</span> Hur vill du äta?</span>}
          alternativ={KOSTKORT}
          valt={kost}
          onVal={(v) => {
            rakna("test_start");
            rakna("exempelvecka");
            setKost(v as Kost);
          }}
        />
      </div>

      <div className="steg-kort">
        <Valkort
          namn="kedja"
          rubrik={<span className="steg-rubrik"><span className="nr">3</span> Var handlar du mest?</span>}
          alternativ={BUTIKSKORT}
          valt={kedja}
          onVal={(v) => {
            rakna("test_start");
            setKedja(v);
          }}
          kompakt
        />
      </div>

      <div className="resultat" aria-live="polite">
        <h3>Din månad</h3>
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

      {kost ? (
        <div className="resultat">
          <h3>Så kan en vecka se ut</h3>
          <Exempelvecka kost={kost} kedja={kedja} />
        </div>
      ) : (
        <p className="tips">👆 Välj hur du vill äta i steg 2, så ser du en exempelvecka med inköpslista och recept.</p>
      )}

      <SnabbAnmalan />
    </div>
  );
}
