// Själva receptet: ingredienser, steg, tips, förvaring, näring och allergener.
// Ingen "use client": används både på receptsidorna (servern) och i veckan.

import { arProteinmaxxare, naring, receptAllergener } from "@/lib/naring";
import { NARINGSKALLA } from "@/lib/naringsdata";
import { STILAR, UTRUSTNING, type Recept } from "@/lib/recept/typer";
import { ALLERGENER, VARA } from "@/lib/varor";
import { mangdText } from "@/lib/vecka";

export const KONTROLL = "Kontrollera alltid förpackningen. Innehåll och spår kan variera mellan märken och butiker.";
export const stilInfo = (id: string) => STILAR.find((s) => s.id === id);
export const allergiNamn = (id: string) => ALLERGENER.find((a) => a.id === id)?.namn ?? id;
export const utrNamn = (id: string) => UTRUSTNING.find((u) => u.id === id)?.namn ?? id;

export function Etiketter({ r }: { r: Recept }) {
  return (
    <div className="etiketter">
      {arProteinmaxxare(r) && <span className="etikett protein">💪 Proteinmaxxare</span>}
      {r.stil.map((s) => (
        <span key={s} className="etikett">
          {stilInfo(s)?.ikon} {stilInfo(s)?.namn}
        </span>
      ))}
      {r.svarare && <span className="etikett">Lite svårare recept</span>}
    </div>
  );
}

export function Ingrediensrad({ vara, mangd, enhet, not, valfri, faktor }: {
  vara: string;
  mangd: number;
  enhet: string;
  not?: string;
  valfri?: boolean;
  faktor: number;
}) {
  if (vara === "vitlok" && enhet === "st") {
    const rest = not?.replace(/^klyftor?,?\s*/, "");
    return (
      <li>
        <span>{mangdText(mangd, "st", faktor).replace(" st", "")}</span>{" "}
        {mangd * faktor > 1 ? "vitlöksklyftor" : "vitlöksklyfta"}
        {rest && <>, {rest}</>}
        {valfri && <small> (valfritt)</small>}
      </li>
    );
  }
  return (
    <li>
      <span>{mangdText(mangd, enhet, faktor)}</span> {VARA[vara]?.namn.toLowerCase()}
      {not && <>, {not}</>}
      {valfri && <small> (valfritt)</small>}
    </li>
  );
}

/** faktor = hur många portioner ingredienserna räknas för. */
export default function ReceptDetalj({ r, faktor = 1, rubrikTillagg }: { r: Recept; faktor?: number; rubrikTillagg?: string }) {
  const n = naring(r);
  const prot = arProteinmaxxare(r);
  const allerg = receptAllergener(r);
  return (
    <div className="recept-innehall">
      {r.status !== "provlagat" && <p className="ej-provlagat">Receptet är inte provlagat än.</p>}
      <h5>
        Ingredienser{" "}
        <small>{rubrikTillagg ?? (faktor === 1 ? "för 1 portion" : `för ${String(faktor).replace(".", ",")} portioner`)}</small>
      </h5>
      <ul className="ingredienser">
        {r.ingredienser.map((i, k) => (
          <Ingrediensrad key={k} {...i} faktor={faktor} />
        ))}
      </ul>
      <h5>Gör så här</h5>
      {faktor > 1 && (
        <p className="liten">Laga hela mängden på en gång. Står det en mängd i stegen gäller den 1 portion.</p>
      )}
      <ol className="steglista">
        {r.steg.map((s, k) => (
          <li key={k}>{s}</li>
        ))}
      </ol>
      {r.tips && r.tips.length > 0 && (
        <>
          <h5>Tips och byten</h5>
          <ul className="tipslista">
            {r.tips.map((t, k) => (
              <li key={k}>{t}</li>
            ))}
          </ul>
        </>
      )}
      <h5>Förvaring</h5>
      <p>{r.forvaring}</p>
      <h5>Näring per portion</h5>
      <dl className="naring">
        <div><dt>Energi</dt><dd>{n.kcal} kcal</dd></div>
        <div className={prot ? "markerad" : ""}><dt>Protein</dt><dd>{n.protein} g</dd></div>
        <div><dt>Kolhydrater</dt><dd>{n.kolhydrater} g</dd></div>
        <div><dt>Fett</dt><dd>{n.fett} g</dd></div>
        <div><dt>Fiber</dt><dd>{n.fiber} g</dd></div>
      </dl>
      <p className="liten">
        Ungefärliga värden, räknade på {NARINGSKALLA}. Värdena kan skilja sig beroende på märke och hur
        du lagar maten.
      </p>
      <h5>Allergener</h5>
      <p>{allerg.length ? allerg.map(allergiNamn).join(", ") : "Inga av de vanliga allergenerna i våra varor."}</p>
      <p className="varning">{KONTROLL}</p>
    </div>
  );
}
