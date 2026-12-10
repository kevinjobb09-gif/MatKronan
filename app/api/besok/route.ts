import { NextResponse } from "next/server";
import { arBot, kontrolleraBesok } from "@/lib/besok";
import { supabaseServer } from "@/lib/supabase";

// Tak mot spam: högst 60 händelser per minut från samma anslutning.
// IP-adressen hålls bara i minnet i en minut och sparas aldrig.
const TAK = 60;
let fonster = 0;
const raknare = new Map<string, number>();

function overTaket(nyckel: string): boolean {
  const nu = Math.floor(Date.now() / 60_000);
  if (nu !== fonster) {
    fonster = nu;
    raknare.clear();
  }
  const n = (raknare.get(nyckel) ?? 0) + 1;
  raknare.set(nyckel, n);
  return n > TAK;
}

const tomt = () => new NextResponse(null, { status: 204 });

export async function POST(req: Request) {
  // Ta bara emot anrop från vår egen sida (samma kontroll som väntelistan).
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json({ fel: "Otillåten förfrågan." }, { status: 403 });
  }

  const ua = req.headers.get("user-agent");
  if (arBot(ua)) return tomt();

  const ip = req.headers.get("x-nf-client-connection-ip") || req.headers.get("x-forwarded-for") || "okand";
  if (overTaket(ip)) return tomt();

  const text = await req.text().catch(() => "");
  if (text.length > 2000) return tomt();
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return tomt();
  }

  const rad = kontrolleraBesok(body, ua);
  if (!rad) return tomt();

  const db = supabaseServer();
  if (!db) return tomt();
  let { error } = await db.from("besok").insert(rad);
  // PGRST204 = kolumnen finns inte (t.ex. "sida" innan SQL:en körts). Spara utan den.
  if (error?.code === "PGRST204") {
    const { sida: _sida, ...utanSida } = rad;
    ({ error } = await db.from("besok").insert(utanSida));
  }
  if (error) console.error("besok insert:", error.code, error.message);
  return tomt();
}
