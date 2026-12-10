"use client";

import Link from "next/link";
import { useState } from "react";
import { DAGAR, type Cell } from "@/lib/vecka";
import Budget from "./Budget";
import { Receptkort } from "./Receptkort";
import { KomIgang, Laddar } from "./Tomt";
import { VISA_UTKAST, useVal } from "./Val";
import { SnabbAnmalan } from "./Vantelista";

function cellText(c: Cell, namn: Record<string, string>): React.ReactNode {
  if (c.typ === "ingen") return <span className="svag">—</span>;
  if (c.typ === "fri") return <span className="svag">Fri måltid / rester</span>;
  if (c.typ === "frukost") return <>🥣 {namn[c.id]}</>;
  return (
    <>
      {c.laga ? "🍳" : "📦"} {namn[c.id]}
      {!c.laga && <span className="svag"> (matlåda)</span>}
    </>
  );
}

type Flik = "laga" | "dagar" | "budget";

export default function Veckan() {
  const { laddad, klar, vecka, plan, setPlan, nyaRecept } = useVal();
  const [flik, setFlik] = useState<Flik>("laga");

  if (!laddad) return <Laddar />;
  if (!klar) return <KomIgang />;

  const namn: Record<string, string> = {};
  for (const r of [...vecka.rader, ...vecka.frukostar]) namn[r.recept.id] = r.recept.namn;

  if (vecka.rader.length === 0) {
    return (
      <div className="resultat">
        <h3>Inga recept passar alla dina val</h3>
        <p>
          {VISA_UTKAST
            ? "Testa att ta bort ett val, till exempel tiden, utrustningen eller ett av de viktigaste valen."
            : "Testa att ta bort ett val, till exempel tiden eller utrustningen."}
        </p>
        <Link href="/testa" className="knapp">
          Ändra mina val
        </Link>
      </div>
    );
  }

  return (
    <div className="veckan">
      <div className="flikar" role="tablist" aria-label="Visa">
        {(
          [
            ["laga", "🍳 Att laga"],
            ["dagar", "📅 Dag för dag"],
            ["budget", "💰 Budget"],
          ] as [Flik, string][]
        ).map(([id, text]) => (
          <button key={id} type="button" role="tab" aria-selected={flik === id} className={flik === id ? "vald" : ""} onClick={() => setFlik(id)}>
            {text}
          </button>
        ))}
      </div>

      {flik === "laga" && (
        <>
          <div className="rubrik-rad">
            <p className="liten">
              {vecka.rader.length} rätter att laga den här veckan
              {vecka.frukostar.length > 0 && ` + ${vecka.frukostar.length} frukostar`}. Allt för en person.
            </p>
            <button type="button" className="chip" onClick={nyaRecept}>
              🔄 Nya recept
            </button>
          </div>
          {vecka.rader.length < plan.antalRatter && (
            <p className="liten">Bara {vecka.rader.length} recept passar alla dina val just nu.</p>
          )}
          <div className="receptlista">
            {vecka.rader.map((r, i) => (
              <Receptkort key={r.recept.id} rad={r} nr={i + 1} forst={i === 0} sist={i === vecka.rader.length - 1} />
            ))}
          </div>
          {vecka.frukostar.length > 0 && (
            <>
              <h3 className="mellanrubrik">Frukost och brunch</h3>
              <div className="receptlista">
                {vecka.frukostar.map((r) => (
                  <Receptkort key={r.recept.id} rad={r} />
                ))}
              </div>
            </>
          )}
          <Link href="/recept" className="knapp knapp-hel">
            📖 Se fler recept
          </Link>
          <p className="liten">Lås ett recept så står det kvar när du trycker på Nya recept.</p>
        </>
      )}

      {flik === "dagar" && (
        <>
          <ol className="veckoschema">
            {vecka.schema.map((d) => (
              <li key={d.dag}>
                <strong>{DAGAR[d.dag]}</strong>
                {d.frukost && (
                  <div>
                    <span className="mal">Frukost</span> {cellText(d.frukost, namn)}
                  </div>
                )}
                <div>
                  <span className="mal">Lunch</span> {cellText(d.lunch, namn)}
                </div>
                <div>
                  <span className="mal">Middag</span> {cellText(d.middag, namn)}
                </div>
              </li>
            ))}
          </ol>
          <p className="liten">🍳 = laga · 📦 = matlåda från samma rätt · — = du äter någon annanstans.</p>
          <label className="kryss">
            <input type="checkbox" checked={plan.enGangPerDag} onChange={(e) => setPlan({ enGangPerDag: e.target.checked })} />
            <span>
              <strong>Samma rätt högst en gång per dag</strong>
              <small>Ändra ordningen med ↑ ↓ under Att laga.</small>
            </span>
          </label>
          {vecka.fria > 0 && (
            <p className="liten">
              {vecka.fria === 1 ? "1 måltid är fri" : `${vecka.fria} måltider är fria`}: ät rester, något enkelt, eller
              välj fler rätter eller fler matlådor.
            </p>
          )}
        </>
      )}

      {flik === "budget" && <Budget />}

      <div className="knapprad">
        <Link href="/handla" className="knapp">
          🛒 Till inköpslistan
        </Link>
        <Link href="/testa" className="knapp knapp-ljus">
          Ändra mina val
        </Link>
      </div>

      <SnabbAnmalan />
    </div>
  );
}
