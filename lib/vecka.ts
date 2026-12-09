// Veckogeneratorn: vanlig kod med regler, ingen AI och inga priser.
// Samma val + samma frö ger alltid samma vecka (testbart).

import { arProteinmaxxare, gram, gronGram, naring, receptAllergener, receptKost, type NaringPerPortion } from "./naring.ts";
import type { Recept, Stil, Utrustning } from "./recept/typer.ts";
import { VARA, type Allergen, type Vara } from "./varor.ts";

export const ATA = [
  { id: "allt", namn: "Allt möjligt", ikon: "🍽️", text: "Kött, fisk och vego" },
  { id: "vegetariskt", namn: "Vegetariskt", ikon: "🥚", text: "Inget kött eller fisk" },
  { id: "vegan", namn: "Vegan", ikon: "🥗", text: "Helt växtbaserat" },
  { id: "pescetarian", namn: "Pescetarian", ikon: "🐟", text: "Fisk men inget kött" },
] as const;
export type Ata = (typeof ATA)[number]["id"];

export const VIKTIGAST = [
  { id: "proteinmaxxare", namn: "Proteinmaxxare", ikon: "💪", text: "Minst 7 g protein per 100 kcal" },
  { id: "snabbt", namn: "Snabbt", ikon: "⏱️", text: "Kort tid vid spisen" },
  { id: "mattande", namn: "Mättande", ikon: "🍛", text: "Mycket protein eller fiber" },
  { id: "mycketgront", namn: "Mycket grönt", ikon: "🥦", text: "Minst 150 g grönsaker" },
] as const;
export type Viktigast = (typeof VIKTIGAST)[number]["id"];

export type LunchVal = "lunch" | "frukost" | "ingen";
export const DAGAR = ["Måndag", "Tisdag", "Onsdag", "Torsdag", "Fredag", "Lördag", "Söndag"] as const;

export type Val = {
  ata: Ata;
  viktigast: Viktigast[];
  allergier: Allergen[];
  stilar: Stil[];
  trendNiva: "lite" | "mycket";
  /** Max aktiv tid i minuter, null = spelar ingen roll. */
  aktivMax: number | null;
  /** Max total tid i minuter, null = spelar ingen roll. */
  totalMax: number | null;
  utrustning: Utrustning[];
  antalRatter: number;
  /** Vad som händer med lunchen varje dag (måndag först). Middag finns alltid. */
  luncher: LunchVal[];
  /** Max antal måltider en rätt får räcka till (1–4). */
  maxPerRatt: number;
  /** Varor man inte vill ha. */
  undvik: string[];
  /** Byten: vara-id -> ersättning. */
  byten: Record<string, string>;
  /** Recept som ska stå kvar (låsta eller resten när man byter ett). */
  behall: string[];
  /** Recept man har bytt bort och inte vill se igen den här gången. */
  bortvalda: string[];
  frO: number;
};

export const STANDARDVAL: Val = {
  ata: "allt",
  viktigast: [],
  allergier: [],
  stilar: [],
  trendNiva: "lite",
  aktivMax: null,
  totalMax: null,
  utrustning: ["spis", "ugn", "mikro", "vattenkokare"],
  antalRatter: 4,
  luncher: ["lunch", "lunch", "lunch", "lunch", "lunch", "lunch", "lunch"],
  maxPerRatt: 4,
  undvik: [],
  byten: {},
  behall: [],
  bortvalda: [],
  frO: 1,
};

// ---------- Hjälpare ----------

/** Liten deterministisk slumpgenerator (mulberry32). */
function slump(fro: number) {
  let a = fro >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Receptet med användarens varubyten. */
export function medByten(r: Recept, byten: Record<string, string>): Recept {
  if (!Object.keys(byten).length) return r;
  let andrad = false;
  const ingredienser = r.ingredienser.map((i) => {
    const ny = byten[i.vara];
    if (!ny || !VARA[ny]) return i;
    andrad = true;
    const nyVara = VARA[ny];
    // Byt bara enhet om den nya varan inte klarar "st".
    if (i.enhet === "st" && !nyVara.gPerSt) return { ...i, vara: ny, enhet: "g" as const, mangd: gram(i) };
    return { ...i, vara: ny };
  });
  return andrad ? { ...r, ingredienser } : r;
}

function kostOk(r: Recept, ata: Ata): boolean {
  const k = receptKost(r);
  if (ata === "allt") return true;
  if (ata === "vegan") return k === "vegan";
  if (ata === "vegetariskt") return k === "vegan" || k === "vegetarisk";
  return k !== "kott"; // pescetarian
}

export function varaPassar(v: Vara, val: Pick<Val, "ata" | "allergier">): boolean {
  if (v.allergener.some((a) => val.allergier.includes(a))) return false;
  if (val.ata === "vegan") return v.kost === "vegan";
  if (val.ata === "vegetariskt") return v.kost === "vegan" || v.kost === "vegetarisk";
  if (val.ata === "pescetarian") return v.kost !== "kott";
  return true;
}

/** Vilken utrustning saknas, och finns det ett alternativ? null = går inte. */
function utrustningOk(r: Recept, har: Utrustning[]): string[] | null {
  const texter: string[] = [];
  for (const u of r.utrustning) {
    if (har.includes(u)) continue;
    const alt = (r.alternativ ?? []).find((a) => a.saknas === u && a.anvand.every((x) => har.includes(x)));
    if (!alt) return null;
    texter.push(alt.text);
  }
  return texter;
}

export type Kandidat = { recept: Recept; alternativText: string[]; naring: NaringPerPortion; poang: number };

/** Alla recept som passar valen (efter byten). */
export function kandidater(alla: Recept[], val: Val, maltid: "huvud" | "frukost", visaUtkast: boolean): Kandidat[] {
  const ut: Kandidat[] = [];
  for (const original of alla) {
    if (original.maltid !== maltid) continue;
    if (!visaUtkast && original.status === "utkast") continue;
    const r = medByten(original, val.byten);
    if (!kostOk(r, val.ata)) continue;
    if (receptAllergener(r).some((a) => val.allergier.includes(a))) continue;
    if (r.ingredienser.some((i) => val.undvik.includes(i.vara))) continue;
    const alt = utrustningOk(r, val.utrustning);
    if (!alt) continue;
    if (maltid === "huvud") {
      if (val.aktivMax !== null && r.aktivMin > val.aktivMax) continue;
      if (val.totalMax !== null && r.totalMin > val.totalMax) continue;
    }
    const prot = val.viktigast.includes("proteinmaxxare");
    if (prot && maltid === "huvud" && !arProteinmaxxare(r)) continue;
    const n = naring(r);
    let poang = 1;
    for (const s of val.stilar) if (s !== "trendigt" && r.stil.includes(s)) poang += 2;
    if (val.viktigast.includes("snabbt") && r.aktivMin <= 20) poang += 2;
    if (val.viktigast.includes("mattande") && (n.protein >= 30 || n.fiber >= 8)) poang += 2;
    if (val.viktigast.includes("mycketgront") && gronGram(r) >= 150) poang += 2;
    if (prot && arProteinmaxxare(r)) poang += 1;
    if (val.maxPerRatt >= 3 && r.matlador >= 3) poang += 1;
    ut.push({ recept: r, alternativText: alt, naring: n, poang });
  }
  return ut;
}

function viktatVal<T extends { poang: number }>(lista: T[], rnd: () => number): T | undefined {
  const sum = lista.reduce((s, x) => s + x.poang, 0);
  let x = rnd() * sum;
  for (const k of lista) {
    x -= k.poang;
    if (x <= 0) return k;
  }
  return lista[lista.length - 1];
}

/** Väljer veckans rätter. */
export function valjRatter(kand: Kandidat[], val: Val): Kandidat[] {
  const rnd = slump(val.frO * 9973 + 17);
  const n = Math.max(1, Math.min(7, val.antalRatter));
  const valda: Kandidat[] = [];
  const tagen = new Set<string>();
  const ta = (k: Kandidat | undefined) => {
    if (k && !tagen.has(k.recept.id)) {
      valda.push(k);
      tagen.add(k.recept.id);
    }
  };

  // 1. Behåll låsta/kvarvarande om de fortfarande passar.
  for (const id of val.behall) ta(kand.find((k) => k.recept.id === id));

  const ledig = () => kand.filter((k) => !tagen.has(k.recept.id) && !val.bortvalda.includes(k.recept.id));
  const arTrend = (k: Kandidat) => k.recept.stil.includes("trendigt");

  // 2. Trendigt: blandas in men tar inte över.
  const villTrend = val.stilar.includes("trendigt");
  const trendKvot = villTrend ? Math.ceil(n / (val.trendNiva === "mycket" ? 2 : 4)) : Math.min(1, Math.floor(n / 4));
  while (valda.length < n && valda.filter(arTrend).length < trendKvot) {
    const k = viktatVal(ledig().filter(arTrend), rnd);
    if (!k) break;
    ta(k);
  }

  // 3. Resten: helst rätter i valda stilar, och inte fler trendrätter än kvoten.
  while (valda.length < n) {
    const utanForMycketTrend = ledig().filter((k) => !arTrend(k) || valda.filter(arTrend).length < trendKvot);
    // Finns inget annat som passar tar vi hellre en trendrätt än lämnar veckan tom.
    const kvar = utanForMycketTrend.length ? utanForMycketTrend : ledig();
    const iStil = val.stilar.length ? kvar.filter((k) => k.recept.stil.some((s) => val.stilar.includes(s))) : kvar;
    const k = viktatVal(iStil.length ? iStil : kvar, rnd);
    if (!k) break;
    ta(k);
  }
  return valda;
}

// ---------- Schema och portioner ----------

export type Slot = { dag: number; typ: "lunch" | "middag" | "frukost" };
export type SchemaRad = { dag: number; lunch: Cell; middag: Cell };
export type Cell =
  | { typ: "ratt"; id: string; laga: boolean }
  | { typ: "frukost"; id: string }
  | { typ: "fri" }
  | { typ: "ingen" };

export type Planrad = Kandidat & { portioner: number };

export function fordela(ratter: Kandidat[], val: Val): { rader: Planrad[]; fria: number; slots: Slot[] } {
  const slots: Slot[] = [];
  for (let d = 0; d < 7; d++) {
    if (val.luncher[d] === "lunch") slots.push({ dag: d, typ: "lunch" });
    slots.push({ dag: d, typ: "middag" });
  }
  const tak = ratter.map((r) => Math.max(1, Math.min(r.recept.matlador, val.maxPerRatt)));
  const port = ratter.map(() => 1);
  let summa = port.reduce((s, x) => s + x, 0);
  let andrad = true;
  while (summa < slots.length && andrad) {
    andrad = false;
    for (let i = 0; i < port.length && summa < slots.length; i++) {
      if (port[i] < tak[i]) {
        port[i]++;
        summa++;
        andrad = true;
      }
    }
  }
  return {
    rader: ratter.map((r, i) => ({ ...r, portioner: port[i] })),
    fria: Math.max(0, slots.length - summa),
    slots,
  };
}

export function schema(rader: Planrad[], slots: Slot[], frukostar: Planrad[], val: Val): SchemaRad[] {
  const ut: SchemaRad[] = DAGAR.map((_, dag) => ({
    dag,
    lunch: val.luncher[dag] === "ingen" ? { typ: "ingen" } : { typ: "fri" },
    middag: { typ: "fri" },
  }));
  let s = 0;
  for (const r of rader) {
    for (let p = 0; p < r.portioner && s < slots.length; p++, s++) {
      const slot = slots[s];
      ut[slot.dag][slot.typ === "lunch" ? "lunch" : "middag"] = { typ: "ratt", id: r.recept.id, laga: p === 0 };
    }
  }
  let f = 0;
  for (let dag = 0; dag < 7; dag++) {
    if (val.luncher[dag] !== "frukost" || !frukostar.length) continue;
    // Gå runt bland frukostarna enligt hur många portioner var och en har.
    while (f < frukostar.length && frukostar[f].portioner === 0) f++;
    const fr = frukostar[Math.min(f, frukostar.length - 1)];
    ut[dag].lunch = { typ: "frukost", id: fr.recept.id };
    fr.portioner--;
    if (fr.portioner === 0) f++;
  }
  return ut;
}

// ---------- Inköpslista ----------

export type Inkopsrad = {
  vara: Vara;
  /** Mängd som recepten använder, i varans förpackningsenhet (g, ml eller st). */
  anvands: number;
  enhet: "g" | "ml" | "st";
  forpackningar: number;
};

function iForpEnhet(v: Vara, g: number): number {
  if (v.forp.enhet === "st") return v.gPerSt ? g / v.gPerSt : 1;
  if (v.forp.enhet === "ml") return g / (v.gPerMl ?? 1);
  return g;
}

export function inkopslista(rader: Planrad[]): { varor: Inkopsrad[]; basvaror: Inkopsrad[] } {
  const g = new Map<string, number>();
  for (const r of rader) {
    for (const i of r.recept.ingredienser) g.set(i.vara, (g.get(i.vara) ?? 0) + gram(i) * r.portioner);
  }
  const alla: Inkopsrad[] = [...g.entries()].map(([id, gram]) => {
    const v = VARA[id];
    const anvands = iForpEnhet(v, gram);
    return {
      vara: v,
      anvands,
      enhet: v.forp.enhet,
      forpackningar: Math.max(1, Math.ceil((v.forp.gram ? gram / v.forp.gram : anvands / v.forp.mangd) - 0.05)),
    };
  });
  const ordning = ["protein", "gronsak", "frukt", "mejeri", "kolhydrat", "sas", "fett", "ovrigt", "krydda"];
  alla.sort((a, b) => ordning.indexOf(a.vara.roll) - ordning.indexOf(b.vara.roll) || a.vara.namn.localeCompare(b.vara.namn, "sv"));
  return { varor: alla.filter((r) => !r.vara.basvara), basvaror: alla.filter((r) => r.vara.basvara) };
}

/** Byten som passar användarens val. */
export function bytesForslag(varaId: string, val: Pick<Val, "ata" | "allergier" | "undvik">): Vara[] {
  const v = VARA[varaId];
  if (!v?.byten) return [];
  return v.byten.map((id) => VARA[id]).filter((x) => x && varaPassar(x, val) && !val.undvik.includes(x.id));
}

// ---------- Hela veckan ----------

export type Vecka = {
  rader: Planrad[];
  frukostar: Planrad[];
  schema: SchemaRad[];
  fria: number;
  inkop: { varor: Inkopsrad[]; basvaror: Inkopsrad[] };
  /** Hur många huvudrätter som passar valen totalt. */
  antalMojliga: number;
};

export function gorVecka(alla: Recept[], val: Val, visaUtkast: boolean): Vecka {
  const kand = kandidater(alla, val, "huvud", visaUtkast);
  const ratter = valjRatter(kand, val);
  const { rader, fria, slots } = fordela(ratter, val);

  const frukostDagar = val.luncher.filter((l) => l === "frukost").length;
  let frukostar: Planrad[] = [];
  if (frukostDagar) {
    const fk = kandidater(alla, { ...val, behall: [], bortvalda: [] }, "frukost", visaUtkast);
    const rnd = slump(val.frO * 31 + 7);
    const antal = Math.min(fk.length, frukostDagar >= 4 ? 3 : frukostDagar >= 2 ? 2 : 1);
    const valda: Kandidat[] = [];
    while (valda.length < antal) {
      const k = viktatVal(fk.filter((x) => !valda.includes(x)), rnd);
      if (!k) break;
      valda.push(k);
    }
    frukostar = valda.map((k, i) => ({
      ...k,
      portioner: Math.floor(frukostDagar / valda.length) + (i < frukostDagar % valda.length ? 1 : 0),
    }));
  }
  const sch = schema(rader, slots, frukostar.map((f) => ({ ...f })), val);
  return {
    rader,
    frukostar,
    schema: sch,
    fria,
    inkop: inkopslista([...rader, ...frukostar]),
    antalMojliga: kand.length,
  };
}

/** Antal recept per kombination (för täckningsrapporten). */
export function tackning(alla: Recept[], ata: Ata, allergier: Allergen[] = [], stil?: Stil): number {
  return kandidater(alla, { ...STANDARDVAL, ata, allergier, stilar: stil ? [stil] : [], utrustning: ["spis", "ugn", "mikro", "vattenkokare", "airfryer", "mixer"] }, "huvud", true).filter(
    (k) => !stil || k.recept.stil.includes(stil),
  ).length;
}

// ---------- Text för mängder ----------

const BRAK: Record<string, string> = { "0.25": "¼", "0.5": "½", "0.75": "¾", "0.33": "⅓", "0.67": "⅔" };

/** 1.5 -> "1 ½", 0.25 -> "¼", 2 -> "2". */
export function talText(n: number): string {
  const hel = Math.floor(n + 1e-9);
  const rest = Math.round((n - hel) * 100) / 100;
  if (rest < 0.13) return String(hel || (n > 0 ? "¼" : "0"));
  if (rest > 0.87) return String(hel + 1);
  const nara = Object.keys(BRAK).reduce((b, k) => (Math.abs(Number(k) - rest) < Math.abs(Number(b) - rest) ? k : b));
  return hel ? `${hel} ${BRAK[nara]}` : BRAK[nara];
}

/** Mängd för en ingrediens, gånger antal portioner. */
export function mangdText(mangd: number, enhet: string, portioner = 1): string {
  const m = mangd * portioner;
  if (enhet === "g" || enhet === "ml") {
    const r = m >= 100 ? Math.round(m / 10) * 10 : m >= 20 ? Math.round(m / 5) * 5 : Math.round(m);
    if (enhet === "ml" && r >= 1000) return `${talText(r / 1000)} l`;
    if (enhet === "g" && r >= 1000) return `${talText(r / 1000)} kg`;
    return `${r} ${enhet}`;
  }
  if (enhet === "st") return `${talText(m)} st`;
  if (enhet === "nypa") return m <= 1 ? "1 nypa" : `${talText(m)} nypor`;
  return `${talText(m)} ${enhet}`;
}

/** "2 förp (ca 750 g)" för inköpslistan. */
export function inkopText(r: Inkopsrad): string {
  const anv = mangdText(r.anvands, r.enhet);
  const forp = r.vara.forp.text ?? mangdText(r.vara.forp.mangd, r.vara.forp.enhet);
  return `${r.forpackningar} × ${forp} (receptet använder ca ${anv})`;
}
