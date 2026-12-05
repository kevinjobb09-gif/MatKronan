"use client";

import { useState } from "react";
import { PROFILER, type Kost } from "@/lib/waitlist";
import { BUTIKSKORT, KOSTKORT } from "./Testa";
import { useVal } from "./Val";
import Valkort from "./Valkort";

type Status = "redo" | "skickar" | "klar" | "fel";

const JAG_AR = [
  { varde: "Student", ikon: "🎓", titel: "Student" },
  { varde: "Bor själv", ikon: "🏠", titel: "Bor själv" },
  { varde: "Annat", ikon: "🙂", titel: "Annat" },
] as const satisfies readonly { varde: (typeof PROFILER)[number]; ikon: string; titel: string }[];

export default function Vantelista() {
  const { budget, budgetAndrad, kost, setKost, kedja, setKedja } = useVal();
  const [profil, setProfil] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("redo");
  const [fel, setFel] = useState("");

  async function skicka(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setStatus("skickar");
    setFel("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: f.get("email"),
          kedja,
          profil,
          kost,
          manadsbudget: budgetAndrad ? budget : null,
          samtycke: f.get("samtycke") === "on",
          webbplats: f.get("webbplats") || "",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFel(data.fel || "Något gick fel. Försök igen.");
        setStatus("fel");
        return;
      }
      setStatus("klar");
    } catch {
      setFel("Ingen kontakt med servern. Försök igen.");
      setStatus("fel");
    }
  }

  if (status === "klar") {
    return (
      <div className="tack" role="status">
        <strong>Tack! Du står på listan.</strong>
        <p>Vi mejlar dig när MatKronan öppnar. Inget annat.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={skicka} noValidate>
      <label className="falt">
        <span>Mejladress</span>
        <input type="email" name="email" required autoComplete="email" placeholder="namn@exempel.se" />
      </label>

      <Valkort
        namn="profil"
        rubrik={<>Jag är <small>(valfritt)</small></>}
        alternativ={JAG_AR}
        valt={profil}
        onVal={setProfil}
        kompakt
      />
      <Valkort
        namn="kost-lista"
        rubrik={<>Hur vill du äta? <small>(valfritt)</small></>}
        alternativ={KOSTKORT}
        valt={kost}
        onVal={(v) => setKost(v as Kost)}
        kompakt
      />
      <Valkort
        namn="kedja-lista"
        rubrik={<>Butik du handlar mest i <small>(valfritt)</small></>}
        alternativ={BUTIKSKORT}
        valt={kedja}
        onVal={setKedja}
        kompakt
      />
      {budgetAndrad && (
        <p className="liten">Vi sparar också din budget från testet: {budget.toLocaleString("sv-SE")} kr i månaden.</p>
      )}

      {/* Dolt fält för att stoppa spambottar */}
      <input type="text" name="webbplats" tabIndex={-1} autoComplete="off" className="dold" aria-hidden="true" />

      <label className="samtycke">
        <input type="checkbox" name="samtycke" required />
        <span>
          Jag godkänner att MatKronan sparar mina uppgifter för att mejla mig när tjänsten öppnar.
          Du kan när som helst be oss radera dem. <a href="/integritet">Läs mer</a>.
        </span>
      </label>

      <button type="submit" className="knapp" disabled={status === "skickar"}>
        {status === "skickar" ? "Skickar…" : "Skriv upp mig"}
      </button>
      {fel && <p className="felmeddelande" role="alert">{fel}</p>}
    </form>
  );
}
