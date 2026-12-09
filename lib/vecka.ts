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
  { id: "annat", namn: "Annat", ikon: "✏️", text: "Skriv själv vad du inte äter" },
] as const;
export type Ata = (typeof ATA)[number]["id"];

export const VIKTIGAST = [
  { id: "proteinmaxxare", namn: "Proteinmaxxare", ikon: "💪", text: "Minst 7 g protein per 100 kcal" },
  { id: "snabbt", namn: "Snabbt", ikon: "⏱️", text: "Kort tid vid spisen" },
  { id: "mattande", namn: "Mättande", ikon: "🍛", text: "Mycket protein eller fiber" },
  { id: "mycketgront", namn: "Mycket grönt", ikon: "🥦", text: "Minst 150 g grönsaker" },
] as const;
export type Viktigast = (typeof VIKTIGAST)[number]["id"];

/** Vilka måltider man vill ha förslag på mitt på dagen. Middag finns alltid. */
export type Dagval = { frukost: boolean; lunch: boolean };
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
  /** Frukost och/eller lunch varje dag (måndag först). Middag finns alltid. */
  dagar: Dagval[];
  /** Liten frukost = 1 portion, brunch = 1 ½ portion. */
  frukostStorlek: "liten" | "brunch";
  /** Samma rätt högst en gång per dag (inte lunch och middag samma dag). */
  enGangPerDag: boolean;
  /** Användarens egen ordning på rätterna (recept-id). */
  ordning: string[];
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
  dagar: Array.from({ length: 7 }, () => ({ frukost: false, lunch: true })),
  frukostStorlek: "liten",
  enGangPerDag: true,
  ordning: [],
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
  if (ata === "allt" || ata === "annat") return true;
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

export type Slot = { dag: number; typ: "lunch" | "middag" };
export type Cell =
  | { typ: "ratt"; id: string; laga: boolean }
  | { typ: "frukost"; id: string }
  | { typ: "fri" }
  | { typ: "ingen" };
export type SchemaRad = { dag: number; frukost: Cell | null; lunch: Cell; middag: Cell };

/** portioner = hur många gånger rätten äts. perGang = portioner per gång (brunch 1 ½). */
export type Planrad = Kandidat & { portioner: number; perGang?: number };

export function slotsFor(val: Val): Slot[] {
  const slots: Slot[] = [];
  for (let d = 0; d < 7; d++) {
    if (val.dagar[d]?.lunch) slots.push({ dag: d, typ: "lunch" });
    slots.push({ dag: d, typ: "middag" });
  }
  return slots;
}

/** Hur många måltider varje rätt ska räcka till (fyller veckan så långt det går). */
export function fordela(ratter: Kandidat[], val: Val, antalSlots: number): number[] {
  const tak = ratter.map((r) => Math.max(1, Math.min(r.recept.matlador, val.maxPerRatt)));
  const port = ratter.map(() => 1);
  let summa = port.length;
  let andrad = true;
  while (summa < antalSlots && andrad) {
    andrad = false;
    for (let i = 0; i < port.length && summa < antalSlots; i++) {
      if (port[i] < tak[i]) {
        port[i]++;
        summa++;
        andrad = true;
      }
    }
  }
  return port;
}

/** Lägger ut rätterna i veckan i användarens ordning. Är enGangPerDag på hamnar
 *  samma rätt aldrig på både lunch och middag samma dag; resten blir matlådor dagen efter. */
export function placera(ratter: Kandidat[], mal: number[], slots: Slot[], val: Val) {
  const kvar = [...mal];
  const placerade = ratter.map(() => 0);
  const celler: { slot: Slot; cell: Cell }[] = [];
  for (const slot of slots) {
    const idag = new Set(celler.filter((c) => c.slot.dag === slot.dag && c.cell.typ === "ratt").map((c) => (c.cell as { id: string }).id));
    const i = ratter.findIndex((r, k) => kvar[k] > 0 && !(val.enGangPerDag && idag.has(r.recept.id)));
    if (i < 0) {
      celler.push({ slot, cell: { typ: "fri" } });
      continue;
    }
    celler.push({ slot, cell: { typ: "ratt", id: ratter[i].recept.id, laga: placerade[i] === 0 } });
    kvar[i]--;
    placerade[i]++;
  }
  return { celler, placerade };
}

/** Sorterar rätterna efter användarens ordning (nya rätter hamnar sist). */
export function sortera<T extends { recept: { id: string } }>(lista: T[], ordning: string[]): T[] {
  const plats = (id: string) => {
    const i = ordning.indexOf(id);
    return i < 0 ? Number.MAX_SAFE_INTEGER : i;
  };
  return lista.map((x, i) => ({ x, i })).sort((a, b) => plats(a.x.recept.id) - plats(b.x.recept.id) || a.i - b.i).map((y) => y.x);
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
  const ratter = sortera(valjRatter(kand, val), val.ordning);
  const slots = slotsFor(val);
  const { celler, placerade } = placera(ratter, fordela(ratter, val, slots.length), slots, val);
  const rader: Planrad[] = ratter.map((r, i) => ({ ...r, portioner: placerade[i] })).filter((r) => r.portioner > 0);

  const sch: SchemaRad[] = DAGAR.map((_, dag) => ({
    dag,
    frukost: null,
    lunch: val.dagar[dag]?.lunch ? { typ: "fri" } : { typ: "ingen" },
    middag: { typ: "fri" },
  }));
  for (const { slot, cell } of celler) sch[slot.dag][slot.typ] = cell;

  const frukostDagar = val.dagar.filter((d) => d.frukost).length;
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
    const perGang = val.frukostStorlek === "brunch" ? 1.5 : 1;
    frukostar = valda.map((k, i) => ({
      ...k,
      perGang,
      portioner: Math.floor(frukostDagar / valda.length) + (i < frukostDagar % valda.length ? 1 : 0),
    }));
    // Varannan frukost, så att det inte blir samma flera dagar i rad.
    const kvar = frukostar.map((f) => f.portioner);
    let f = 0;
    for (let dag = 0; dag < 7; dag++) {
      if (!val.dagar[dag]?.frukost || !frukostar.length) continue;
      let forsok = 0;
      while (kvar[f % frukostar.length] === 0 && forsok++ < frukostar.length) f++;
      const k = f % frukostar.length;
      sch[dag].frukost = { typ: "frukost", id: frukostar[k].recept.id };
      kvar[k]--;
      f++;
    }
  }

  // Inköpslistan räknar portioner gånger storlek (brunch = 1 ½ portion per gång).
  const inkopRader = [...rader, ...frukostar.map((f) => ({ ...f, portioner: f.portioner * (f.perGang ?? 1) }))];
  return {
    rader,
    frukostar,
    schema: sch,
    fria: celler.filter((c) => c.cell.typ === "fri").length,
    inkop: inkopslista(inkopRader),
    antalMojliga: kand.length,
  };
}

// ---------- "Annat": vad man inte äter, skrivet själv ----------

const GRUPPER: { ord: string[]; namn: string; ids: (v: Vara) => boolean }[] = [
  { ord: ["fläsk", "gris", "griskött", "halal", "kosher"], namn: "Inget fläskkött", ids: (v) => ["bacon", "blandfars"].includes(v.id) },
  { ord: ["kött", "rött kött"], namn: "Inget kött", ids: (v) => v.kost === "kott" },
  { ord: ["nöt", "nötkött", "biff"], namn: "Inget nötkött", ids: (v) => ["notfars", "blandfars"].includes(v.id) },
  { ord: ["kyckling", "fågel"], namn: "Ingen kyckling", ids: (v) => v.id.startsWith("kyckling") },
  { ord: ["fisk", "skaldjur"], namn: "Ingen fisk eller skaldjur", ids: (v) => v.kost === "fisk" },
  { ord: ["mejeri", "mjölk", "ost"], namn: "Inga mejerivaror", ids: (v) => v.allergener.includes("mjolk") },
  { ord: ["stark", "starkt", "chili"], namn: "Inget starkt", ids: (v) => /chili|sriracha|jalape/i.test(v.namn) },
];

/** Förslag på varor att ta bort utifrån det man skriver. Texten sparas aldrig. */
export function sokUndvik(text: string, varor: Vara[]): { namn: string; ids: string[] }[] {
  const t = text.trim().toLowerCase();
  if (t.length < 2) return [];
  const ut: { namn: string; ids: string[] }[] = [];
  for (const g of GRUPPER) {
    if (g.ord.some((o) => o.startsWith(t) || t.includes(o))) {
      const ids = varor.filter(g.ids).map((v) => v.id);
      if (ids.length) ut.push({ namn: g.namn, ids });
    }
  }
  for (const v of varor) {
    if (v.basvara) continue;
    if (v.namn.toLowerCase().includes(t)) ut.push({ namn: v.namn, ids: [v.id] });
  }
  return ut.slice(0, 8);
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
