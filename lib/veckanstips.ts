// "Veckans tips" på startsidan: 5 recept som byts varje måndag, samma för alla.
// Vanlig kod (ingen AI): veckonumret avgör urvalet.

import { receptKost } from "./naring.ts";
import type { Recept } from "./recept/typer.ts";

/** ISO-veckans nummer + år, t.ex. 202650. */
export function veckoNyckel(d: Date): number {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dag = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - dag);
  const ar = t.getUTCFullYear();
  const vecka = Math.ceil(((t.getTime() - Date.UTC(ar, 0, 1)) / 86400000 + 1) / 7);
  return ar * 100 + vecka;
}

export function veckansTips(alla: Recept[], d: Date, antal = 5): Recept[] {
  const huvud = alla.filter((r) => r.maltid === "huvud" && r.status !== "utkast");
  let fro = veckoNyckel(d);
  const rnd = () => {
    fro = (fro * 1103515245 + 12345) % 2147483648;
    return fro / 2147483648;
  };
  const blandad = [...huvud].map((r) => ({ r, k: rnd() })).sort((a, b) => a.k - b.k).map((x) => x.r);
  // En av varje kost först (kött, fisk, vego, vegan), sedan resten.
  const ut: Recept[] = [];
  for (const kost of ["kott", "fisk", "vegetarisk", "vegan"]) {
    const r = blandad.find((x) => receptKost(x) === kost && !ut.includes(x));
    if (r) ut.push(r);
  }
  for (const r of blandad) if (ut.length < antal && !ut.includes(r)) ut.push(r);
  return ut.slice(0, antal);
}
