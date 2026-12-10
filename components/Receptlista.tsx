"use client";

import { useMemo, useState } from "react";
import { arProteinmaxxare, naring, receptAllergener, receptKost } from "@/lib/naring";
import { ALLA_RECEPT } from "@/lib/recept/index";
import { STILAR, type Recept } from "@/lib/recept/typer";
import { ATA } from "@/lib/vecka";
import { allergiNamn } from "./ReceptDetalj";
import { ReceptRad } from "./Receptkort";
import { VISA_UTKAST, useVal } from "./Val";

const KOST = [
  { id: "alla", namn: "Alla" },
  { id: "kott", namn: "🍗 Kött" },
  { id: "fisk", namn: "🐟 Fisk" },
  { id: "vegetarisk", namn: "🥚 Vego" },
  { id: "vegan", namn: "🥗 Vegan" },
] as const;

/** Varför passar receptet inte mina val? null = det passar. */
function passarEj(r: Recept, ata: string, allergier: string[], undvik: string[]): string | null {
  const k = receptKost(r);
  if (ata === "vegan" && k !== "vegan") return "Inte veganskt";
  if (ata === "vegetariskt" && (k === "kott" || k === "fisk")) return "Inte vegetariskt";
  if (ata === "pescetarian" && k === "kott") return "Innehåller kött";
  const a = receptAllergener(r).filter((x) => allergier.includes(x));
  if (a.length) return `Innehåller ${a.map((x) => allergiNamn(x).toLowerCase()).join(", ")}`;
  if (r.ingredienser.some((i) => undvik.includes(i.vara))) return "Innehåller något du inte vill ha";
  return null;
}

export default function Receptlista() {
  const { plan, allergier, klar, laddad, valda, vecka } = useVal();
  const [kost, setKost] = useState<string>("alla");
  const [stil, setStil] = useState<string | null>(null);
  const [prot, setProt] = useState(false);
  const [snabb, setSnabb] = useState(false);
  const [bara, setBara] = useState(true);
  const [frukost, setFrukost] = useState(false);
  const [sok, setSok] = useState("");

  const minaVal = laddad && klar;
  const lista = useMemo(() => {
    const t = sok.trim().toLowerCase();
    return ALLA_RECEPT.filter((r) => VISA_UTKAST || r.status !== "utkast")
      .filter((r) => r.maltid === (frukost ? "frukost" : "huvud"))
      .filter((r) => kost === "alla" || receptKost(r) === kost)
      .filter((r) => !stil || r.stil.includes(stil as Recept["stil"][number]))
      .filter((r) => !prot || arProteinmaxxare(r))
      .filter((r) => !snabb || r.totalMin <= 30)
      .filter((r) => !t || r.namn.toLowerCase().includes(t) || r.beskrivning.toLowerCase().includes(t))
      .map((r) => ({ r, ej: minaVal ? passarEj(r, plan.ata, allergier, plan.undvik) : null }))
      .filter((x) => !(minaVal && bara && x.ej))
      .sort((a, b) => naring(b.r).protein - naring(a.r).protein);
  }, [kost, stil, prot, snabb, bara, frukost, sok, minaVal, plan.ata, plan.undvik, allergier]);

  const iVeckan = new Set([...valda, ...vecka.rader.map((r) => r.recept.id)]);

  return (
    <div className="receptsok">
      <input
        type="search"
        className="sokfalt"
        placeholder="Sök recept, t.ex. kyckling eller pasta"
        value={sok}
        onChange={(e) => setSok(e.target.value)}
        aria-label="Sök recept"
      />
      <div className="filter-skrolla" role="group" aria-label="Filter">
        <button type="button" className={`chip${!frukost ? " vald" : ""}`} onClick={() => setFrukost(false)}>
          Lunch & middag
        </button>
        <button type="button" className={`chip${frukost ? " vald" : ""}`} onClick={() => setFrukost(true)}>
          🥣 Frukost
        </button>
        <button type="button" className={`chip${prot ? " vald" : ""}`} aria-pressed={prot} onClick={() => setProt(!prot)}>
          💪 Proteinmaxxare
        </button>
        <button type="button" className={`chip${snabb ? " vald" : ""}`} aria-pressed={snabb} onClick={() => setSnabb(!snabb)}>
          ⏱️ Max 30 min
        </button>
      </div>
      <div className="filter-skrolla" role="group" aria-label="Kost">
        {KOST.map((k) => (
          <button key={k.id} type="button" className={`chip${kost === k.id ? " vald" : ""}`} onClick={() => setKost(k.id)}>
            {k.namn}
          </button>
        ))}
      </div>
      <div className="filter-skrolla" role="group" aria-label="Stil">
        {STILAR.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`chip${stil === s.id ? " vald" : ""}`}
            aria-pressed={stil === s.id}
            onClick={() => setStil(stil === s.id ? null : s.id)}
          >
            {s.ikon} {s.namn}
          </button>
        ))}
      </div>
      {minaVal && (
        <label className="kryss liten-kryss">
          <input type="checkbox" checked={bara} onChange={(e) => setBara(e.target.checked)} />
          <span>
            Bara recept som passar mina val
            <small>
              {ATA.find((a) => a.id === plan.ata)?.namn}
              {allergier.length > 0 && `, utan ${allergier.map((a) => allergiNamn(a).toLowerCase()).join(", ")}`}
            </small>
          </span>
        </label>
      )}
      <p className="liten">
        {lista.length} recept{!frukost && iVeckan.size > 0 && ` · ${iVeckan.size} i din vecka`}. Tryck på
        &quot;Lägg i min vecka&quot; för de du vill laga.
      </p>
      <div className="receptrader">
        {lista.map(({ r, ej }) => (
          <ReceptRad key={r.id} r={r} passar={ej} />
        ))}
      </div>
      {lista.length === 0 && <p>Inga recept matchar. Ta bort något filter.</p>}
    </div>
  );
}
