// Kontroll av väntelista-formuläret. Används av API:t (och testerna).

export const KEDJOR = ["Lidl", "Willys", "ICA", "Coop", "Hemköp", "Annan"] as const;
export const PROFILER = ["Student", "Bor själv", "Annat"] as const;
export const KOST = ["Vardaglig", "Vegan", "Proteinmaxxare"] as const;
export type Kost = (typeof KOST)[number];

export type WaitlistRad = {
  email: string;
  kedja: string | null;
  profil: string | null;
  manadsbudget: number | null;
  kost: string | null;
};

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

  return { ok: true, rad: { email, kedja, profil, manadsbudget, kost } };
}
