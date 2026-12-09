"use client";

import { createContext, useContext, useState } from "react";
import { STANDARDVAL, type Val as Planval } from "@/lib/vecka";
import type { Kost } from "@/lib/waitlist";

// Valen från testet delas med väntelistan, så att man inte svarar två gånger.
// Allergier ligger INTE här: de stannar i testet och skickas aldrig med anmälan.
export type Planinstallning = Omit<Planval, "allergier">;

type Val = {
  budget: number;
  setBudget: (n: number) => void;
  budgetAndrad: boolean;
  plan: Planinstallning;
  setPlan: (p: Partial<Planinstallning>) => void;
  /** Har man gjort några val i testet (eller väntelistan)? */
  planAndrad: boolean;
  kedja: string | null;
  setKedja: (k: string) => void;
  anmald: boolean;
  setAnmald: (v: boolean) => void;
};

const ValContext = createContext<Val | null>(null);

const { allergier: _a, ...STANDARD } = STANDARDVAL;

/** Den gamla kost-kolumnen (Vardaglig/Vegan/Proteinmaxxare) räknas fram ur de nya valen. */
export function kostFranPlan(p: Planinstallning): Kost {
  if (p.ata === "vegan") return "Vegan";
  if (p.viktigast.includes("proteinmaxxare")) return "Proteinmaxxare";
  return "Vardaglig";
}

export function ValProvider({ children }: { children: React.ReactNode }) {
  const [budget, setBudgetRaw] = useState(3000);
  const [budgetAndrad, setBudgetAndrad] = useState(false);
  const [plan, setPlanRaw] = useState<Planinstallning>(STANDARD);
  const [planAndrad, setPlanAndrad] = useState(false);
  const [kedja, setKedja] = useState<string | null>(null);
  const [anmald, setAnmald] = useState(false);

  function setBudget(n: number) {
    setBudgetRaw(Math.max(0, Math.min(20000, Math.round(n) || 0)));
    setBudgetAndrad(true);
  }
  function setPlan(p: Partial<Planinstallning>) {
    setPlanRaw((gammal) => ({ ...gammal, ...p }));
    setPlanAndrad(true);
  }

  return (
    <ValContext.Provider
      value={{ budget, setBudget, budgetAndrad, plan, setPlan, planAndrad, kedja, setKedja, anmald, setAnmald }}
    >
      {children}
    </ValContext.Provider>
  );
}

export function useVal(): Val {
  const v = useContext(ValContext);
  if (!v) throw new Error("useVal måste användas inuti ValProvider");
  return v;
}
