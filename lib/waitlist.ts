// Kontroll av väntelista-formuläret. Används av API:t (och testerna).

export const KEDJOR = ["Lidl", "Willys", "ICA", "Coop", "Hemköp", "Annan"] as const;
export const PROFILER = ["Student", "Bor själv", "Annat"] as const;
export const KOST = ["Vardaglig", "Vegan", "Proteinmaxxare"] as const;
export type Kost = (typeof KOST)[number];
// Nya testet (9 dec 2026). Allergier sparas aldrig på väntelistan.
export const ATA_IDS = ["allt", "vegetariskt", "vegan", "pescetarian", "annat"] as const;
export const VIKTIGAST_IDS = ["proteinmaxxare", "snabbt", "mattande", "mycketgront"] as const;
export const STIL_IDS = ["klassiskt", "snabbt", "trendigt", "mealprep", "studenthack", "varldens"] as const;

export type WaitlistRad = {
  email: string;
  kedja: string | null;
  profil: string | null;
  manadsbudget: number | null;
  kost: string | null;
  ata?: string | null;
  viktigast?: string[] | null;
  stil?: string[] | null;
  antal_ratter?: number | null;
  /** Tidpunkt för samtycke till nyhetsbrevet (eget samtycke, frivilligt). */
  nyhetsbrev_at?: string | null;
};

/** Fält som kom till efter start. Saknas kolumnen i Supabase sparas raden utan dem. */
export const NYA_FALT = ["kost", "ata", "viktigast", "stil", "antal_ratter", "nyhetsbrev_at"] as const;

function lista(v: unknown, tillatna: readonly string[]): string[] | null {
  if (!Array.isArray(v)) return null;
  const ut = [...new Set(v.filter((x): x is string => typeof x === "string" && tillatna.includes(x)))];
  return ut.length ? ut : null;
}

export type Resultat =
  | { ok: true; rad: WaitlistRad }
  | { ok: false; fel: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function kontrollera(body: unknown): Resultat {
  if (!body || typeof body !== "object") return { ok: false, fel: "Ogiltig förfrågan." };
  const b = body as Record<string, unknown>;

  const email = typeof b.email === "string" ? b.email.trim().toLowerCase() : "";
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return { ok: false, fel: "Skriv en giltig mejladress." };
  }
  if (b.samtycke !== true) {
    return { ok: false, fel: "Du måste godkänna att vi sparar din mejladress." };
  }

  const kedja = typeof b.kedja === "string" && (KEDJOR as readonly string[]).includes(b.kedja) ? b.kedja : null;
  const profil = typeof b.profil === "string" && (PROFILER as readonly string[]).includes(b.profil) ? b.profil : null;

  const kost = typeof b.kost === "string" && (KOST as readonly string[]).includes(b.kost) ? b.kost : null;

  let manadsbudget: number | null = null;
  if (b.manadsbudget !== undefined && b.manadsbudget !== null && b.manadsbudget !== "") {
    const n = Number(b.manadsbudget);
    if (!Number.isInteger(n) || n < 0 || n > 100000) {
      return { ok: false, fel: "Budgeten ska vara ett heltal i kronor." };
    }
    manadsbudget = n;
  }

  const ata = typeof b.ata === "string" && (ATA_IDS as readonly string[]).includes(b.ata) ? b.ata : null;
  const viktigast = lista(b.viktigast, VIKTIGAST_IDS);
  const stil = lista(b.stil, STIL_IDS);
  const n = Number(b.antal_ratter);
  const antal_ratter = Number.isInteger(n) && n >= 1 && n <= 7 ? n : null;

  const rad: WaitlistRad = { email, kedja, profil, manadsbudget, kost };
  // Bara fält som är ifyllda skickas, så att gamla databaser utan kolumnerna fungerar.
  if (ata) rad.ata = ata;
  if (viktigast) rad.viktigast = viktigast;
  if (stil) rad.stil = stil;
  if (antal_ratter) rad.antal_ratter = antal_ratter;
  if (b.nyhetsbrev === true) rad.nyhetsbrev_at = new Date().toISOString();
  return { ok: true, rad };
}
