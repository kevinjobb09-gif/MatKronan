// Räknar fram näring, kost och allergener för ett recept från varorna.
// Vanlig kod, ingen AI. Näringen är ungefärlig (råvaruvärden, inga
// tillagningsförluster) – visa alltid källan och "ungefärliga värden".

import { NARINGSDATA } from "./naringsdata.ts";
import type { Ingrediens, Recept } from "./recept/typer.ts";
import { VARA, type Allergen, type VaruKost } from "./varor.ts";

const ML_PER: Record<string, number> = { ml: 1, msk: 15, tsk: 5, krm: 1, nypa: 0.5 };

/** Gram för en ingrediens. */
export function gram(i: Ingrediens): number {
  const v = VARA[i.vara];
  if (!v) throw new Error(`Okänd vara: ${i.vara}`);
  if (i.enhet === "g") return i.mangd;
  if (i.enhet === "st") {
    if (!v.gPerSt) throw new Error(`${i.vara} saknar gPerSt men används i st`);
    return i.mangd * v.gPerSt;
  }
  return i.mangd * ML_PER[i.enhet] * (v.gPerMl ?? 1);
}

export type NaringPerPortion = { kcal: number; protein: number; kolhydrater: number; fett: number; fiber: number };

export function naring(r: Recept): NaringPerPortion {
  const s = { kcal: 0, protein: 0, kolhydrater: 0, fett: 0, fiber: 0 };
  for (const i of r.ingredienser) {
    const v = VARA[i.vara];
    if (!v || v.lv === null) continue;
    const n = NARINGSDATA[v.lv];
    if (!n) continue;
    const g = gram(i) * (v.lvFaktor ?? 1);
    s.kcal += (n.kcal * g) / 100;
    s.protein += (n.protein * g) / 100;
    s.kolhydrater += (n.kolhydrater * g) / 100;
    s.fett += ((n.fett ?? 0) * g) / 100;
    s.fiber += ((n.fiber ?? 0) * g) / 100;
  }
  return {
    kcal: Math.round(s.kcal / 10) * 10,
    protein: Math.round(s.protein),
    kolhydrater: Math.round(s.kolhydrater),
    fett: Math.round(s.fett),
    fiber: Math.round(s.fiber),
  };
}

/** Kevins regel: minst 7 g protein per 100 kcal. */
export function arProteinmaxxare(r: Recept): boolean {
  const n = naring(r);
  return n.kcal > 0 && (n.protein * 100) / n.kcal >= 7;
}

const KOSTORDNING: VaruKost[] = ["vegan", "vegetarisk", "fisk", "kott"];

/** Receptets "tyngsta" kost: kött > fisk > vegetarisk > vegan. */
export function receptKost(r: Recept): VaruKost {
  let max = 0;
  for (const i of r.ingredienser) max = Math.max(max, KOSTORDNING.indexOf(VARA[i.vara].kost));
  return KOSTORDNING[max];
}

export function receptAllergener(r: Recept): Allergen[] {
  const s = new Set<Allergen>();
  for (const i of r.ingredienser) for (const a of VARA[i.vara].allergener) s.add(a);
  return [...s];
}

/** Gram grönsaker + frukt per portion (för "Mycket grönt"). */
export function gronGram(r: Recept): number {
  return r.ingredienser
    .filter((i) => ["gronsak", "frukt"].includes(VARA[i.vara].roll))
    .reduce((s, i) => s + gram(i), 0);
}
