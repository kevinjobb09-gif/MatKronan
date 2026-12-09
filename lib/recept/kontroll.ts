// Kontroller av receptbanken. Används av testerna och scripts/receptrapport.ts.
import { arProteinmaxxare, gram, gronGram, naring, receptAllergener, receptKost } from "../naring.ts";
import { VARA } from "../varor.ts";
import { STILAR, UTRUSTNING, type Recept } from "./typer.ts";

const STIL_ID = new Set<string>(STILAR.map((s) => s.id));
const UTR_ID = new Set<string>(UTRUSTNING.map((u) => u.id));

/** Returnerar en lista med fel (tom = ok). */
export function kontrollera(r: Recept): string[] {
  const fel: string[] = [];
  const f = (s: string) => fel.push(`${r.id}: ${s}`);
  if (!/^[a-z0-9-]+$/.test(r.id)) f("id får bara ha a-z, 0-9 och -");
  if (!r.namn || !r.beskrivning) f("namn/beskrivning saknas");
  if (!r.stil.length && r.maltid === "huvud") f("minst en stil");
  for (const s of r.stil) if (!STIL_ID.has(s)) f(`okänd stil ${s}`);
  for (const u of r.utrustning) if (!UTR_ID.has(u)) f(`okänd utrustning ${u}`);
  for (const a of r.alternativ ?? []) for (const u of [a.saknas, ...a.anvand]) if (!UTR_ID.has(u)) f(`okänd utrustning ${u}`);
  if (!(r.aktivMin > 0 && r.totalMin >= r.aktivMin)) f("tider: aktivMin > 0 och totalMin >= aktivMin");
  if (r.steg.length < 2) f("minst 2 steg");
  if (r.ingredienser.length < 2) f("minst 2 ingredienser");
  for (const i of r.ingredienser) {
    if (!VARA[i.vara]) {
      f(`okänd vara ${i.vara}`);
      continue;
    }
    if (!(i.mangd > 0)) f(`mängd > 0 för ${i.vara}`);
    try {
      gram(i);
    } catch (e) {
      f(String((e as Error).message));
    }
  }
  if (fel.length) return fel;
  const n = naring(r);
  if (r.maltid === "huvud" && (n.kcal < 350 || n.kcal > 1100)) f(`kcal ${n.kcal} verkar fel för en huvudrätt (350–1100)`);
  if (r.maltid === "frukost" && (n.kcal < 200 || n.kcal > 700)) f(`kcal ${n.kcal} verkar fel för en frukost (200–700)`);
  return fel;
}

export function rad(r: Recept) {
  const n = naring(r);
  return {
    id: r.id,
    kost: receptKost(r),
    kcal: n.kcal,
    protein: n.protein,
    p100: n.kcal ? Math.round((n.protein * 1000) / n.kcal) / 10 : 0,
    prot: arProteinmaxxare(r) ? "JA" : "",
    gron: Math.round(gronGram(r)),
    tid: `${r.aktivMin}/${r.totalMin}`,
    stil: r.stil.join(","),
    allergener: receptAllergener(r).join(","),
  };
}
