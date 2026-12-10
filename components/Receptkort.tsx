"use client";

import Link from "next/link";
import { naring } from "@/lib/naring";
import type { Recept } from "@/lib/recept/typer";
import type { Planrad } from "@/lib/vecka";
import ReceptDetalj, { Etiketter, utrNamn } from "./ReceptDetalj";
import { useVal } from "./Val";

function portionText(rad: Planrad) {
  if (rad.perGang)
    return `${rad.portioner} ${rad.portioner === 1 ? "frukost" : "frukostar"}${rad.perGang > 1 ? " (brunch: 1 ½ portion)" : ""}`;
  return rad.portioner === 1 ? "1 portion" : `${rad.portioner} portioner (matlådor)`;
}

/** Ett recept i veckan, med lås, byt och ordning. */
export function Receptkort({ rad, nr, forst, sist }: { rad: Planrad; nr?: number; forst?: boolean; sist?: boolean }) {
  const { last, laas, bytRecept, flytta } = useVal();
  const r = rad.recept;
  const arLast = last.includes(r.id);
  const huvud = r.maltid === "huvud";
  const faktor = rad.perGang ?? rad.portioner;
  return (
    <article className={`receptkort${arLast ? " last" : ""}`}>
      <div className="recept-huvud">
        <h4>
          {nr !== undefined && <span className="recept-nr">{nr}</span>}
          <Link href={`/recept/${r.id}`}>{r.namn}</Link>
        </h4>
        <Etiketter r={r} />
        <p className="fakta">
          ⏱️ {r.aktivMin} min aktivt · {r.totalMin} min totalt
          {r.utrustning.length > 0 && <> · {r.utrustning.map(utrNamn).join(", ")}</>} · {portionText(rad)}
        </p>
        {rad.alternativText.map((t) => (
          <p key={t} className="tips-rad">💡 {t}</p>
        ))}
        {huvud && (
          <div className="recept-knappar">
            {!forst && (
              <button type="button" className="chip" aria-label={`Flytta ${r.namn} tidigare i veckan`} onClick={() => flytta(r.id, -1)}>
                ↑
              </button>
            )}
            {!sist && (
              <button type="button" className="chip" aria-label={`Flytta ${r.namn} senare i veckan`} onClick={() => flytta(r.id, 1)}>
                ↓
              </button>
            )}
            <button type="button" className="chip" aria-pressed={arLast} onClick={() => laas(r.id)}>
              {arLast ? "🔒 Låst" : "🔓 Lås"}
            </button>
            {!arLast && (
              <button type="button" className="chip" onClick={() => bytRecept(r.id)}>
                Byt recept
              </button>
            )}
          </div>
        )}
      </div>
      <details className="recept-detalj">
        <summary>Visa receptet</summary>
        <ReceptDetalj
          r={r}
          faktor={faktor}
          rubrikTillagg={rad.perGang ? `per gång${rad.perGang > 1 ? " (1 ½ portion)" : ""}` : undefined}
        />
      </details>
    </article>
  );
}

/** Knappen "Lägg i min vecka" / "✓ I veckan". */
export function LaggTillKnapp({ id, stor = false }: { id: string; stor?: boolean }) {
  const { vecka, valda, vaxlaVald, laddad } = useVal();
  const iVeckan = valda.includes(id) || vecka.rader.some((r) => r.recept.id === id);
  return (
    <button
      type="button"
      className={`${stor ? "knapp" : "chip"} lagg-till${iVeckan ? " vald" : ""}`}
      aria-pressed={iVeckan}
      disabled={!laddad}
      onClick={() => vaxlaVald(id)}
    >
      {iVeckan ? "✓ I min vecka" : "＋ Lägg i min vecka"}
    </button>
  );
}

/** Kort rad i receptlistan. */
export function ReceptRad({ r, passar }: { r: Recept; passar: string | null }) {
  const n = naring(r);
  return (
    <article className="receptrad">
      <Link href={`/recept/${r.id}`} className="receptrad-lank">
        <h4>{r.namn}</h4>
        <p className="fakta">
          ⏱️ {r.totalMin} min · {n.kcal} kcal · {n.protein} g protein
        </p>
      </Link>
      <Etiketter r={r} />
      {passar && <p className="passar-ej">⚠️ {passar}</p>}
      {r.maltid === "huvud" && <LaggTillKnapp id={r.id} />}
    </article>
  );
}
