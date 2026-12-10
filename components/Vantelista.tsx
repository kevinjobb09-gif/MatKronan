"use client";

import { useState } from "react";
import { PROFILER } from "@/lib/waitlist";
import { rakna } from "./Matning";
import { ATAKORT, BUTIKSKORT } from "./Testa";
import { kostFranPlan, useVal } from "./Val";
import Valkort from "./Valkort";

type Status = "redo" | "skickar" | "fel";

const JAG_AR = [
  { varde: "Student", ikon: "🎓", titel: "Student" },
  { varde: "Bor själv", ikon: "🏠", titel: "Bor själv" },
  { varde: "Annat", ikon: "🙂", titel: "Annat" },
] as const satisfies readonly { varde: (typeof PROFILER)[number]; ikon: string; titel: string }[];

const DELA_URL = "https://matkronan.se/?utm_source=delning";
const DELA_TEXT = "MatKronan gör matbudgeten åt dig som bor själv. Testa din budget gratis:";

/** Skickar anmälan. Delas av snabbformuläret i testet och väntelistan. */
function useAnmalan(plats: "test" | "lista") {
  const { budget, budgetAndrad, plan, planAndrad, kedja, setAnmald } = useVal();
  const [status, setStatus] = useState<Status>("redo");
  const [fel, setFel] = useState("");

  async function skicka(e: React.FormEvent<HTMLFormElement>, profil: string | null = null) {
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
          // Bara val man faktiskt gjort skickas. Allergier skickas aldrig.
          ...(planAndrad
            ? {
                kost: kostFranPlan(plan),
                ata: plan.ata,
                viktigast: plan.viktigast,
                stil: plan.stilar,
                antal_ratter: plan.antalRatter,
              }
            : {}),
          manadsbudget: budgetAndrad ? budget : null,
          samtycke: f.get("samtycke") === "on",
          nyhetsbrev: f.get("nyhetsbrev") === "on",
          webbplats: f.get("webbplats") || "",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFel(data.fel || "Något gick fel. Försök igen.");
        setStatus("fel");
        return;
      }
      rakna(plats === "test" ? "anmalan_test" : "anmalan_lista");
      setAnmald(true);
    } catch {
      setFel("Ingen kontakt med servern. Försök igen.");
      setStatus("fel");
    }
  }

  return { status, fel, skicka };
}

function Samtycke() {
  return (
    <label className="samtycke">
      <input type="checkbox" name="samtycke" required />
      <span>
        Jag godkänner att MatKronan sparar mina uppgifter för att mejla mig när tjänsten öppnar.
        Du kan när som helst be oss radera dem. <a href="/integritet">Läs mer</a>.
      </span>
    </label>
  );
}

/** Eget, frivilligt samtycke till nyhetsbrevet (inte ikryssat från början). */
function Nyhetsbrev() {
  return (
    <label className="samtycke">
      <input type="checkbox" name="nyhetsbrev" />
      <span>
        Ja, skicka MatKronans nyhetsbrev med spartips (valfritt, avsluta när du vill). Om MatKronan får en
        betalversion får prenumeranter 10 % rabatt på första betalda månaden.
      </span>
    </label>
  );
}

function Fallor() {
  // Dolt fält för att stoppa spambottar
  return <input type="text" name="webbplats" tabIndex={-1} autoComplete="off" className="dold" aria-hidden="true" />;
}

/** Tack-rutan med dela-knapp. */
export function Tack() {
  const [kopierad, setKopierad] = useState(false);

  async function dela() {
    rakna("dela");
    try {
      if (navigator.share) {
        await navigator.share({ title: "MatKronan", text: DELA_TEXT, url: DELA_URL });
        return;
      }
      await navigator.clipboard.writeText(`${DELA_TEXT} ${DELA_URL}`);
      setKopierad(true);
    } catch {
      // Avbruten delning är inget fel.
    }
  }

  return (
    <div className="tack" role="status">
      <strong>Tack! Du står på listan.</strong>
      <p>Vi mejlar dig när MatKronan öppnar, och skickar nyhetsbrevet bara om du kryssade i det.</p>
      <p>Känner du någon som ska flytta hemifrån eller bor själv?</p>
      <button type="button" className="knapp" onClick={dela}>
        Tipsa en kompis
      </button>
      {kopierad && <p className="liten">Länken är kopierad. Klistra in den där du vill dela.</p>}
    </div>
  );
}

/** Kort anmälan direkt i testet: valen är redan gjorda, bara mejl och samtycke kvar. */
export function SnabbAnmalan() {
  const { anmald } = useVal();
  const { status, fel, skicka } = useAnmalan("test");

  if (anmald) return <Tack />;

  return (
    <form className="form snabb" onSubmit={(e) => skicka(e)} noValidate>
      <div>
        <strong>Vill du ha det här på riktigt?</strong>
        <p className="liten">MatKronan byggs just nu. Skriv upp dig, så sparar vi dina val och mejlar när den öppnar.</p>
      </div>
      <label className="falt">
        <span>Mejladress</span>
        <input type="email" name="email" required autoComplete="email" placeholder="namn@exempel.se" />
      </label>
      <Fallor />
      <Samtycke />
      <Nyhetsbrev />
      <button type="submit" className="knapp" disabled={status === "skickar"}>
        {status === "skickar" ? "Skickar…" : "Skriv upp mig"}
      </button>
      {fel && <p className="felmeddelande" role="alert">{fel}</p>}
    </form>
  );
}

export default function Vantelista() {
  const { budget, budgetAndrad, plan, planAndrad, setPlan, kedja, setKedja, anmald } = useVal();
  const [profil, setProfil] = useState<string | null>(null);
  const { status, fel, skicka } = useAnmalan("lista");

  if (anmald) return <Tack />;

  return (
    <form className="form" onSubmit={(e) => skicka(e, profil)} noValidate>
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
        alternativ={ATAKORT}
        valt={planAndrad ? plan.ata : null}
        onVal={(v) => setPlan({ ata: v as typeof plan.ata })}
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

      <Fallor />
      <Samtycke />
      <Nyhetsbrev />

      <button type="submit" className="knapp" disabled={status === "skickar"}>
        {status === "skickar" ? "Skickar…" : "Skriv upp mig"}
      </button>
      {fel && <p className="felmeddelande" role="alert">{fel}</p>}
    </form>
  );
}
