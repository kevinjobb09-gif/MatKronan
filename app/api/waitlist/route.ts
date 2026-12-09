import { NextResponse } from "next/server";
import { NYA_FALT, kontrollera } from "@/lib/waitlist";
import { supabaseServer } from "@/lib/supabase";

export async function POST(req: Request) {
  // Ta bara emot anrop från vår egen sida.
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json({ fel: "Otillåten förfrågan." }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ fel: "Ogiltig förfrågan." }, { status: 400 });
  }

  // Fälla för spambottar: ett dolt fält som människor lämnar tomt.
  if (body && typeof body === "object" && (body as Record<string, unknown>).webbplats) {
    return NextResponse.json({ ok: true });
  }

  const r = kontrollera(body);
  if (!r.ok) return NextResponse.json({ fel: r.fel }, { status: 400 });

  const db = supabaseServer();
  if (!db) {
    console.error("waitlist: SUPABASE_URL/SUPABASE_SERVICE_ROLE_KEY saknas");
    return NextResponse.json({ fel: "Väntelistan är inte igång än. Försök igen senare." }, { status: 503 });
  }

  let { error } = await db.from("waitlist").insert(r.rad);
  // PGRST204 = en kolumn finns inte. Om de nya kolumnerna (kost, ata, ...) inte
  // lagts till i Supabase än sparar vi raden utan dem hellre än att visa ett fel.
  if (error?.code === "PGRST204") {
    const bas: Record<string, unknown> = { ...r.rad };
    for (const f of NYA_FALT) delete bas[f];
    ({ error } = await db.from("waitlist").insert(bas));
  }
  // 23505 = mejladressen finns redan. Svara ändå "ok" så att ingen kan
  // ta reda på vilka adresser som står på listan.
  if (error && error.code !== "23505") {
    console.error("waitlist insert:", error.code, error.message);
    // Felkoden (t.ex. 42501) avslöjar inget hemligt men gör felet lätt att hitta.
    const kod = String(error.code || "okänd").replace(/[^A-Za-z0-9]/g, "").slice(0, 12);
    return NextResponse.json(
      { fel: `Något gick fel. Försök igen om en stund. (kod ${kod})` },
      { status: 500 },
    );
  }
  return NextResponse.json({ ok: true });
}
