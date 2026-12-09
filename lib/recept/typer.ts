// Receptmodellen. Allt är för EN portion. Kost och allergener räknas fram från
// varorna (lib/varor.ts) – de skrivs aldrig för hand i receptet.

export const STILAR = [
  { id: "klassiskt", namn: "Klassiskt", ikon: "🍲", text: "Husmanskost och vardagsfavoriter" },
  { id: "snabbt", namn: "Snabbt", ikon: "⚡", text: "Klart på kort tid" },
  { id: "trendigt", namn: "Trendigt", ikon: "🔥", text: "Rätter som syns på TikTok" },
  { id: "mealprep", namn: "Mealprep", ikon: "📦", text: "Laga en gång, ät flera dagar" },
  { id: "studenthack", namn: "Studenthack", ikon: "🎓", text: "Smart, enkelt och lite utrustning" },
  { id: "varldens", namn: "Världens kök", ikon: "🌍", text: "Smaker från hela världen" },
] as const;
export type Stil = (typeof STILAR)[number]["id"];

export const UTRUSTNING = [
  { id: "spis", namn: "Spis", ikon: "🍳" },
  { id: "ugn", namn: "Ugn", ikon: "♨️" },
  { id: "airfryer", namn: "Airfryer", ikon: "🌀" },
  { id: "mikro", namn: "Mikro", ikon: "📟" },
  { id: "vattenkokare", namn: "Vattenkokare", ikon: "🫖" },
  { id: "mixer", namn: "Mixer/stavmixer", ikon: "🥤" },
] as const;
export type Utrustning = (typeof UTRUSTNING)[number]["id"];

export type Enhet = "g" | "ml" | "st" | "msk" | "tsk" | "krm" | "nypa";

export type Ingrediens = {
  vara: string; // id i lib/varor.ts
  mangd: number; // per portion
  enhet: Enhet;
  /** T.ex. "finhackad", "ca 1/2". Visas efter varan. */
  not?: string;
  /** Får hoppas över (t.ex. topping). Räknas ändå i näring. */
  valfri?: boolean;
};

export type Recept = {
  id: string;
  namn: string;
  /** En mening om rätten. */
  beskrivning: string;
  maltid: "huvud" | "frukost";
  stil: Stil[];
  /** Tid man står och lagar, i minuter. */
  aktivMin: number;
  /** Total tid inklusive ugn/väntan, i minuter. */
  totalMin: number;
  /** Utrustning som behövs (det som står först i stegen). */
  utrustning: Utrustning[];
  /** Om man saknar en utrustning: vad man gör i stället. */
  alternativ?: { saknas: Utrustning; anvand: Utrustning[]; text: string }[];
  /** Hur många måltider rätten passar att räcka till som matlåda (1–4). */
  matlador: 1 | 2 | 3 | 4;
  /** "Lite svårare recept"-etikett. */
  svarare?: boolean;
  ingredienser: Ingrediens[];
  /** Numrerade steg. Skriv tid och temperatur i texten. */
  steg: string[];
  /** Tips om byten, t.ex. "Ingen airfryer? Ugn 225 °C i 25 min." */
  tips?: string[];
  forvaring: string;
  /** utkast = syns bara i förhandsvisning. provlagat = Kevin har lagat det. */
  status: "utkast" | "godkant" | "provlagat";
  bild?: { src: string; fotograf: string; licens: string; kalla: string };
};
