"use client";

// Ett val bland flera, ritat som kort. Under ytan är det vanliga radioknappar
// (eller kryssrutor när valt är en lista), så det fungerar med tangentbord och skärmläsare.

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
  /** En lista = flerval (kryssrutor). onVal får då värdet som klickades. */
  valt: string | null | readonly string[];
  onVal: (v: string) => void;
  kompakt?: boolean;
}) {
  const flera = Array.isArray(valt);
  const ar = (v: string) => (flera ? (valt as readonly string[]).includes(v) : valt === v);
  return (
    <fieldset className="valkort-grupp">
      <legend>{rubrik}</legend>
      <div className={`valkort-rad${kompakt ? " kompakt" : ""}`}>
        {alternativ.map((a) => (
          <label key={a.varde} className={`valkort${ar(a.varde) ? " vald" : ""}`}>
            <input
              type={flera ? "checkbox" : "radio"}
              name={namn}
              value={a.varde}
              checked={ar(a.varde)}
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
