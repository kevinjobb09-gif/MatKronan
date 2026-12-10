"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { ALLA_RECEPT } from "@/lib/recept/index";
import type { Allergen } from "@/lib/varor";
import { STANDARDVAL, gorVecka, type Val as Planval, type Vecka } from "@/lib/vecka";
import type { Kost } from "@/lib/waitlist";

// Allt man väljer delas mellan sidorna. Det sparas BARA i den här mobilen/webbläsaren
// (localStorage), så att veckan och inköpslistan finns kvar när man kommer tillbaka.
// Inget av det här skickas till oss, förutom det man själv skickar med en anmälan
// (aldrig allergier).

export type Planinstallning = Omit<Planval, "allergier" | "behall" | "bortvalda" | "frO">;

export const VISA_UTKAST = process.env.NEXT_PUBLIC_VISA_UTKAST === "1";
const NYCKEL = "matkronan:v1";

type Sparat = {
  budget: number;
  budgetAndrad: boolean;
  plan: Planinstallning;
  planAndrad: boolean;
  allergier: Allergen[];
  kedja: string | null;
  /** Har man gjort klart testet (eller valt exempelveckan)? */
  klar: boolean;
  /** Låsta recept och recept man själv lagt i veckan från receptsidan. */
  last: string[];
  valda: string[];
  behall: string[];
  bortvalda: string[];
  fro: number;
  /** Bockade varor i inköpslistan. */
  bockat: string[];
  anmald: boolean;
};

const { allergier: _a, behall: _b, bortvalda: _c, frO: _d, ...STANDARDPLAN } = STANDARDVAL;

const START: Sparat = {
  budget: 3000,
  budgetAndrad: false,
  plan: STANDARDPLAN,
  planAndrad: false,
  allergier: [],
  kedja: null,
  klar: false,
  last: [],
  valda: [],
  behall: [],
  bortvalda: [],
  fro: 1,
  bockat: [],
  anmald: false,
};

type Ctx = Sparat & {
  /** false tills sparade val lästs in (undvik att visa "tom vecka" en sekund). */
  laddad: boolean;
  vecka: Vecka;
  setBudget: (n: number) => void;
  setPlan: (p: Partial<Planinstallning>) => void;
  setAllergier: (a: Allergen[]) => void;
  setKedja: (k: string) => void;
  setAnmald: (v: boolean) => void;
  setKlar: (v: boolean) => void;
  nyaRecept: () => void;
  bytRecept: (id: string) => void;
  laas: (id: string) => void;
  /** Lägg till / ta bort ett recept i veckan (från receptsidorna). */
  vaxlaVald: (id: string) => void;
  flytta: (id: string, steg: -1 | 1) => void;
  bocka: (varaId: string) => void;
  rensaBockat: () => void;
  rensaAllt: () => void;
};

const ValContext = createContext<Ctx | null>(null);

/** Den gamla kost-kolumnen (Vardaglig/Vegan/Proteinmaxxare) räknas fram ur de nya valen. */
export function kostFranPlan(p: Planinstallning): Kost {
  if (p.ata === "vegan") return "Vegan";
  if (p.viktigast.includes("proteinmaxxare")) return "Proteinmaxxare";
  return "Vardaglig";
}

function las(): Sparat | null {
  try {
    const raw = window.localStorage.getItem(NYCKEL);
    if (!raw) return null;
    const s = JSON.parse(raw) as Partial<Sparat>;
    return { ...START, ...s, plan: { ...STANDARDPLAN, ...(s.plan ?? {}) } };
  } catch {
    return null;
  }
}

function spara(s: Sparat) {
  try {
    window.localStorage.setItem(NYCKEL, JSON.stringify(s));
  } catch {
    // Privat läge eller fullt lagringsutrymme: sidan fungerar ändå, den kommer bara inte ihåg.
  }
}

export function ValProvider({ children }: { children: React.ReactNode }) {
  const [s, setS] = useState<Sparat>(START);
  const [laddad, setLaddad] = useState(false);

  useEffect(() => {
    const sparat = las();
    if (sparat) setS(sparat);
    setLaddad(true);
  }, []);

  useEffect(() => {
    if (laddad) spara(s);
  }, [s, laddad]);

  const andra = (p: Partial<Sparat>) => setS((g) => ({ ...g, ...p }));

  const val: Planval = {
    ...s.plan,
    allergier: s.allergier,
    behall: [...new Set([...s.valda, ...s.last, ...s.behall])],
    bortvalda: s.bortvalda,
    frO: s.fro,
    // Recept man själv valt får plats även om de är fler än antalet rätter.
    antalRatter: Math.min(7, Math.max(s.plan.antalRatter, s.valda.length)),
  };
  const nyckel = JSON.stringify(val);
  const vecka = useMemo(() => gorVecka(ALLA_RECEPT, val, VISA_UTKAST), [nyckel]); // eslint-disable-line react-hooks/exhaustive-deps

  const ctx: Ctx = {
    ...s,
    laddad,
    vecka,
    setBudget: (n) => andra({ budget: Math.max(0, Math.min(20000, Math.round(n) || 0)), budgetAndrad: true }),
    setPlan: (p) => setS((g) => ({ ...g, plan: { ...g.plan, ...p }, planAndrad: true })),
    setAllergier: (allergier) => andra({ allergier }),
    setKedja: (kedja) => andra({ kedja }),
    setAnmald: (anmald) => andra({ anmald }),
    setKlar: (klar) => andra({ klar }),
    nyaRecept: () => setS((g) => ({ ...g, behall: [], bortvalda: [], fro: g.fro + 1 })),
    bytRecept: (id) =>
      setS((g) => ({
        ...g,
        behall: vecka.rader.map((r) => r.recept.id).filter((x) => x !== id),
        bortvalda: [...g.bortvalda, id],
        valda: g.valda.filter((x) => x !== id),
        fro: g.fro + 1,
      })),
    laas: (id) => setS((g) => ({ ...g, last: g.last.includes(id) ? g.last.filter((x) => x !== id) : [...g.last, id] })),
    vaxlaVald: (id) =>
      setS((g) => {
        const iVeckan = vecka.rader.some((r) => r.recept.id === id);
        if (g.valda.includes(id) || iVeckan) {
          return {
            ...g,
            valda: g.valda.filter((x) => x !== id),
            last: g.last.filter((x) => x !== id),
            behall: vecka.rader.map((r) => r.recept.id).filter((x) => x !== id),
            bortvalda: [...g.bortvalda, id],
            fro: g.fro + 1,
          };
        }
        return { ...g, valda: [...g.valda, id], bortvalda: g.bortvalda.filter((x) => x !== id), klar: true };
      }),
    flytta: (id, steg) =>
      setS((g) => {
        const ids = vecka.rader.map((r) => r.recept.id);
        const i = ids.indexOf(id);
        const j = i + steg;
        if (i < 0 || j < 0 || j >= ids.length) return g;
        [ids[i], ids[j]] = [ids[j], ids[i]];
        return { ...g, plan: { ...g.plan, ordning: ids } };
      }),
    bocka: (id) => setS((g) => ({ ...g, bockat: g.bockat.includes(id) ? g.bockat.filter((x) => x !== id) : [...g.bockat, id] })),
    rensaBockat: () => andra({ bockat: [] }),
    rensaAllt: () => {
      try {
        window.localStorage.removeItem(NYCKEL);
      } catch {
        // ignorera
      }
      setS(START);
    },
  };

  return <ValContext.Provider value={ctx}>{children}</ValContext.Provider>;
}

export function useVal(): Ctx {
  const v = useContext(ValContext);
  if (!v) throw new Error("useVal måste användas inuti ValProvider");
  return v;
}
