"use client";

import { useState } from "react";
import { KEDJOR, PROFILER } from "@/lib/waitlist";

type Status = "redo" | "skickar" | "klar" | "fel";

export default function Vantelista() {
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
          kedja: f.get("kedja") || null,
          profil: f.get("profil") || null,
          manadsbudget: f.get("manadsbudget") || null,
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

      <div className="tva">
        <label className="falt">
          <span>Butik du handlar mest i <small>(valfritt)</small></span>
          <select name="kedja" defaultValue="">
            <option value="">Välj</option>
            {KEDJOR.map((k) => (
              <option key={k} value={k}>{k}</option>
            ))}
          </select>
        </label>
        <label className="falt">
          <span>Jag är <small>(valfritt)</small></span>
          <select name="profil" defaultValue="">
            <option value="">Välj</option>
            {PROFILER.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="falt">
        <span>Ungefärlig matbudget per månad <small>(valfritt)</small></span>
        <div className="kr-input">
          <input type="number" name="manadsbudget" inputMode="numeric" min={0} max={100000} step={100} placeholder="t.ex. 2500" />
          <span>kr</span>
        </div>
      </label>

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
