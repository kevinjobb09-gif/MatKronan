"use client";

// Ett val bland flera, ritat som kort. Under ytan är det vanliga radioknappar,
// så det fungerar med tangentbord och skärmläsare.

export type Alternativ = { varde: string; titel: string; ikon?: string; text?: string };

export default function Valkort({
  namn,
  rubrik,
  alternativ,
  valt,
  onVal,
  kompakt = false,
}: {
  namn: string;
  rubrik: React.ReactNode;
  alternativ: readonly Alternativ[];
  valt: string | null;
  onVal: (v: string) => void;
  kompakt?: boolean;
}) {
  return (
    <fieldset className="valkort-grupp">
      <legend>{rubrik}</legend>
      <div className={`valkort-rad${kompakt ? " kompakt" : ""}`}>
        {alternativ.map((a) => (
          <label key={a.varde} className={`valkort${valt === a.varde ? " vald" : ""}`}>
            <input
              type="radio"
              name={namn}
              value={a.varde}
              checked={valt === a.varde}
              onChange={() => onVal(a.varde)}
            />
            {a.ikon && <span className="valkort-ikon" aria-hidden="true">{a.ikon}</span>}
            <span className="valkort-titel">{a.titel}</span>
            {a.text && <span className="valkort-text">{a.text}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
