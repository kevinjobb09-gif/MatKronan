"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { naring } from "@/lib/naring";
import { ALLA_RECEPT } from "@/lib/recept/index";
import type { Recept } from "@/lib/recept/typer";
import { veckansTips } from "@/lib/veckanstips";
import { Etiketter } from "./ReceptDetalj";
import { LaggTillKnapp } from "./Receptkort";
import { useVal } from "./Val";

/** "Gör min vecka" första gången, "Öppna min vecka" + "Handla" när man har en. */
export function HemKnapp() {
  const { laddad, klar, vecka, bockat } = useVal();
  if (laddad && klar) {
    const kvar = vecka.inkop.varor.filter((r) => !bockat.includes(r.vara.id)).length;
    return (
      <div className="knappar">
        <Link href="/vecka" className="knapp">Öppna min vecka</Link>
        <Link href="/handla" className="knapp knapp-ljus">🛒 Handla{kvar > 0 ? ` (${kvar} kvar)` : ""}</Link>
      </div>
    );
  }
  return (
    <div className="knappar">
      <Link href="/testa" className="knapp">Gör min vecka – gratis</Link>
      <Link href="/recept" className="knapp knapp-ljus">Se recepten</Link>
    </div>
  );
}

/** Räknas fram i webbläsaren, så att listan byts på måndagar utan ny publicering. */
export function VeckansTips() {
  const [tips, setTips] = useState<Recept[] | null>(null);
  useEffect(() => setTips(veckansTips(ALLA_RECEPT, new Date())), []);
  if (!tips) return <div className="tips-rad-skrolla" aria-busy="true" />;
  return (
    <div className="tips-rad-skrolla">
      {tips.map((r) => {
        const n = naring(r);
        return (
          <article key={r.id} className="tipskort">
            <Link href={`/recept/${r.id}`}>
              <h3>{r.namn}</h3>
              <p className="fakta">⏱️ {r.totalMin} min · {n.protein} g protein</p>
            </Link>
            <Etiketter r={r} />
            <LaggTillKnapp id={r.id} />
          </article>
        );
      })}
    </div>
  );
}

/** Rensa allt som sparats i den här webbläsaren. */
export function Rensa() {
  const { laddad, klar, rensaAllt } = useVal();
  const [fragat, setFragat] = useState(false);
  if (!laddad || !klar) return null;
  return fragat ? (
    <p className="liten">
      Radera din vecka, dina val och inköpslistan från den här mobilen?{" "}
      <button type="button" className="lank" onClick={() => { rensaAllt(); setFragat(false); }}>
        Ja, radera
      </button>{" "}
      <button type="button" className="lank" onClick={() => setFragat(false)}>
        Avbryt
      </button>
    </p>
  ) : (
    <button type="button" className="lank liten" onClick={() => setFragat(true)}>
      Rensa sparade val i den här mobilen
    </button>
  );
}
