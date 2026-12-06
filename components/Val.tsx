"use client";

import { createContext, useContext, useState } from "react";
import type { Kost } from "@/lib/waitlist";

// Valen från testet delas med väntelistan, så att man inte svarar två gånger.
type Val = {
  budget: number;
  setBudget: (n: number) => void;
  budgetAndrad: boolean;
  kost: Kost | null;
  setKost: (k: Kost) => void;
  kedja: string | null;
  setKedja: (k: string) => void;
  anmald: boolean;
  setAnmald: (v: boolean) => void;
};

const ValContext = createContext<Val | null>(null);

export function ValProvider({ children }: { children: React.ReactNode }) {
  const [budget, setBudgetRaw] = useState(3000);
  const [budgetAndrad, setBudgetAndrad] = useState(false);
  const [kost, setKost] = useState<Kost | null>(null);
  const [kedja, setKedja] = useState<string | null>(null);
  const [anmald, setAnmald] = useState(false);

  function setBudget(n: number) {
    setBudgetRaw(Math.max(0, Math.min(20000, Math.round(n) || 0)));
    setBudgetAndrad(true);
  }

  return (
    <ValContext.Provider value={{ budget, setBudget, budgetAndrad, kost, setKost, kedja, setKedja, anmald, setAnmald }}>
      {children}
    </ValContext.Provider>
  );
}

export function useVal(): Val {
  const v = useContext(ValContext);
  if (!v) throw new Error("useVal måste användas inuti ValProvider");
  return v;
}
