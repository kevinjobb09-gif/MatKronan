// Cookiefri besöksräkning. Inga cookies, ingen lagring i webbläsaren, ingen
// IP-adress och inget id per person sparas. Bara sammanräkningsbara rader.

export const HANDELSER = [
  "visning", // sidan laddades
  "test_start", // första valet i testet
  "exempelvecka", // valde matval i testet och ser exempelveckan
  "anmalan_test", // skrev upp sig direkt i testet
  "anmalan_lista", // skrev upp sig i väntelistan längre ner
  "dela", // tryckte på dela-knappen efter anmälan
] as const;
export type Handelse = (typeof HANDELSER)[number];

export type BesokRad = {
  handelse: Handelse;
  kalla: string | null;
  medium: string | null;
  kampanj: string | null;
  hanvisning: string | null;
  enhet: "mobil" | "dator";
};

const EGNA_DOMANER = ["matkronan.se", "localhost", "127.0.0.1"];

/** Små bokstäver, bara a–z, 0–9, - och _, max 40 tecken. Tomt blir null. */
export function rensaTagg(v: unknown): string | null {
  if (typeof v !== "string") return null;
  const s = v.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40);
  return s || null;
}

/** Bara domännamnet från hänvisande sida, utan www. Vår egen sajt blir null. */
export function rensaHanvisning(v: unknown): string | null {
  if (typeof v !== "string" || !v) return null;
  let host: string;
  try {
    host = new URL(v).hostname.toLowerCase();
  } catch {
    return null;
  }
  host = host.replace(/^www\./, "").replace(/[^a-z0-9.-]/g, "").slice(0, 100);
  if (!host || EGNA_DOMANER.some((d) => host === d || host.endsWith("." + d))) return null;
  return host;
}

const BOT_RE = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|embedly|curl|wget|python|node-fetch/i;

export function arBot(userAgent: string | null): boolean {
  return !userAgent || BOT_RE.test(userAgent);
}

export function enhet(userAgent: string | null): "mobil" | "dator" {
  return userAgent && /mobi|android|iphone|ipad/i.test(userAgent) ? "mobil" : "dator";
}

export function kontrolleraBesok(body: unknown, userAgent: string | null): BesokRad | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  if (typeof b.h !== "string" || !(HANDELSER as readonly string[]).includes(b.h)) return null;
  return {
    handelse: b.h as Handelse,
    kalla: rensaTagg(b.k),
    medium: rensaTagg(b.m),
    kampanj: rensaTagg(b.c),
    hanvisning: rensaHanvisning(b.r),
    enhet: enhet(userAgent),
  };
}
