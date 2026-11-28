"use client";

import { useState } from "react";
import { foreslagenFriHandling, veckoplan, type Upplagg } from "@/lib/budget";

const kr = (n: number) => `${n.toLocaleString("sv-SE")} kr`;

export default function Kalkylator() {
  const [budget, setBudget] = useState(3000);
  const [fri, setFri] = useState<number | null>(null); // null = använd förslaget
  const [upplagg, setUpplagg] = useState<Upplagg>("basvaror-vecka-1");

  const forslag = foreslagenFriHandling(budget);
  const friHandling = fri ?? forslag;
  const plan = veckoplan(budget, friHandling, upplagg);

  return (
    <div className="kalk">
      <label className="falt">
        <span>Min matbudget i månaden</span>
        <div className="kr-input">
          <input
            type="number"
            inputMode="numeric"
            min={0}
            max={20000}
            step={100}
            value={budget}
            onChange={(e) => setBudget(Math.max(0, Math.min(20000, Number(e.target.value) || 0)))}
          />
          <span>kr</span>
        </div>
      </label>

      <label className="falt">
        <span>
          Fri handling i månaden{" "}
          <small>(förslag: {kr(forslag)})</small>
        </span>
        <input
          type="range"
          min={0}
          max={Math.max(0, Math.floor(budget / 2))}
          step={50}
          value={Math.min(friHandling, Math.floor(budget / 2))}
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

      <fieldset className="val">
        <legend>Basvaror (ris, pasta, kryddor, frys)</legend>
        <label>
          <input
            type="radio"
            name="upplagg"
            checked={upplagg === "basvaror-vecka-1"}
            onChange={() => setUpplagg("basvaror-vecka-1")}
          />
          Köp dem vecka 1
        </label>
        <label>
          <input
            type="radio"
            name="upplagg"
            checked={upplagg === "jamnt"}
            onChange={() => setUpplagg("jamnt")}
          />
          Sprid ut dem
        </label>
      </fieldset>

      <div className="veckor" aria-live="polite">
        {plan.veckor.map((v, i) => (
          <div key={i} className={`vecka${i === 0 && upplagg === "basvaror-vecka-1" ? " forsta" : ""}`}>
            <span>Vecka {i + 1}</span>
            <strong>{kr(v)}</strong>
          </div>
        ))}
      </div>
      {upplagg === "basvaror-vecka-1" ? (
        <p className="forklaring">
          Vecka 1 blir dyrare eftersom du köper basvaror som räcker hela månaden.
          Då blir veckorna efter billigare.
        </p>
      ) : (
        <p className="forklaring">
          Basvarorna köps lite i taget, så alla veckor kostar ungefär lika mycket.
        </p>
      )}
    </div>
  );
}
