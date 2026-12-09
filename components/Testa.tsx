"use client";

import { useRef, useState } from "react";
import { STILAR, UTRUSTNING } from "@/lib/recept/typer";
import { ATA, DAGAR, VIKTIGAST, sokUndvik } from "@/lib/vecka";
import { ALLERGENER, VARA, VAROR, type Allergen } from "@/lib/varor";
import { KEDJOR } from "@/lib/waitlist";
import { rakna } from "./Matning";
import { useVal } from "./Val";
import Valkort from "./Valkort";
import Veckoresultat from "./Veckoresultat";

const kr = (n: number) => `${n.toLocaleString("sv-SE")} kr`;

export const ATAKORT = ATA.map((a) => ({ varde: a.id, ikon: a.ikon, titel: a.namn, text: a.text }));
export const BUTIKSKORT = KEDJOR.map((k) => ({ varde: k, titel: k }));

const SNABBVAL = [2000, 3000, 4000, 5000];
const STEG = [
  "Din matbudget",
  "Hur äter du?",
  "Vad är viktigast?",
  "Allergier",
  "Vilken sorts recept?",
  "Hur mycket tid?",
  "Vad har du i köket?",
  "Måltider",
  "Var handlar du?",
] as const;

const tid = (v: string) => (v === "x" ? null : Number(v));
const tidVarde = (n: number | null) => (n === null ? "x" : String(n));

function vaxla<T extends string>(lista: readonly T[], v: T): T[] {
  return lista.includes(v) ? lista.filter((x) => x !== v) : [...lista, v];
}

export default function Testa() {
  const { budget, setBudget, plan, setPlan, kedja, setKedja } = useVal();
  const [steg, setSteg] = useState(0); // 0–8 = frågorna, 9 = resultatet
  // Allergier stannar här i webbläsaren. De sparas aldrig och skickas aldrig med anmälan.
  const [allergier, setAllergier] = useState<Allergen[]>([]);
  const topp = useRef<HTMLDivElement>(null);
  // Det man skriver under "Annat" stannar i rutan och sparas aldrig.
  const [sok, setSok] = useState("");
  const traffar = sokUndvik(sok, VAROR);

  function ga(n: number) {
    if (steg === 3 && n > steg) for (const a of allergier) rakna("allergi", a); // anonymt, se lib/besok.ts
    if (n === 9) rakna("exempelvecka");
    setSteg(n);
    // Håll frågan i bild på mobilen.
    requestAnimationFrame(() => {
      const el = topp.current;
      if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }
  const start = () => rakna("test_start");

  if (steg === 9) {
    return (
      <div className="testa" ref={topp}>
        <Veckoresultat allergier={allergier} onAndra={() => ga(0)} />
      </div>
    );
  }

  return (
    <div className="testa" ref={topp}>
      <div className="steg-kort guide">
        <div className="steg-topp">
          <span className="steg-nr">Steg {steg + 1} av 9</span>
          <div className="steg-mataren" aria-hidden="true">
            <span style={{ width: `${((steg + 1) / 9) * 100}%` }} />
          </div>
        </div>
        <h3 className="steg-fraga">{STEG[steg]}</h3>

        {steg === 0 && (
          <>
            <p className="liten">Hur mycket har du att handla mat för i månaden?</p>
            <div className="kr-input stor">
              <input
                type="number"
                inputMode="numeric"
                min={0}
                max={20000}
                step={100}
                value={budget}
                aria-label="Matbudget i kronor per månad"
                onChange={(e) => {
                  start();
                  setBudget(Number(e.target.value));
                }}
              />
              <span>kr</span>
            </div>
            <div className="snabbval">
              {SNABBVAL.map((n) => (
                <button
                  key={n}
                  type="button"
                  className={`chip${budget === n ? " vald" : ""}`}
                  onClick={() => {
                    start();
                    setBudget(n);
                  }}
                >
                  {kr(n)}
                </button>
              ))}
            </div>
          </>
        )}

        {steg === 1 && (
          <Valkort
            namn="ata"
            rubrik={<span className="sr">Hur äter du?</span>}
            alternativ={ATAKORT}
            valt={plan.ata}
            onVal={(v) => {
              start();
              setPlan({ ata: v as typeof plan.ata });
            }}
          />
        )}

        {steg === 1 && plan.ata === "annat" && (
          <div className="annat">
            <label className="falt">
              <span>Vad äter du inte? <small>(skriv t.ex. fläsk, svamp, koriander)</small></span>
              <input
                type="text"
                value={sok}
                maxLength={40}
                autoComplete="off"
                placeholder="Skriv här…"
                onChange={(e) => setSok(e.target.value)}
              />
            </label>
            {traffar.length > 0 && (
              <div className="snabbval" aria-live="polite">
                {traffar.map((t) => (
                  <button
                    key={t.namn}
                    type="button"
                    className="chip"
                    onClick={() => {
                      setPlan({ undvik: [...new Set([...plan.undvik, ...t.ids])] });
                      setSok("");
                    }}
                  >
                    + {t.namn}
                  </button>
                ))}
              </div>
            )}
            {sok.trim().length >= 2 && traffar.length === 0 && (
              <p className="liten">Hittar inget som matchar &quot;{sok}&quot; bland våra varor.</p>
            )}
            {plan.undvik.length > 0 && (
              <div className="snabbval">
                {plan.undvik.map((id) => (
                  <button
                    key={id}
                    type="button"
                    className="chip vald"
                    aria-label={`Ta bort ${VARA[id]?.namn} från listan`}
                    onClick={() => setPlan({ undvik: plan.undvik.filter((x) => x !== id) })}
                  >
                    {VARA[id]?.namn} ✕
                  </button>
                ))}
              </div>
            )}
            <p className="liten">
              Vi tar bort det du väljer här ur recepten. Det du skriver sparas inte. Allergier väljer du i steg 4.
            </p>
          </div>
        )}

        {steg === 2 && (
          <Valkort
            namn="viktigast"
            rubrik={<>Välj så många du vill <small>(eller hoppa över)</small></>}
            alternativ={VIKTIGAST.map((v) => ({ varde: v.id, ikon: v.ikon, titel: v.namn, text: v.text }))}
            valt={plan.viktigast}
            onVal={(v) => {
              start();
              setPlan({ viktigast: vaxla(plan.viktigast, v as (typeof plan.viktigast)[number]) });
            }}
          />
        )}

        {steg === 3 && (
          <>
            <Valkort
              namn="allergier"
              rubrik={<>Något du inte tål? <small>(välj alla som gäller)</small></>}
              alternativ={ALLERGENER.map((a) => ({ varde: a.id, titel: a.namn }))}
              valt={allergier}
              onVal={(v) => {
                start();
                setAllergier((l) => vaxla(l, v as Allergen));
              }}
              kompakt
            />
            <p className="liten">
              🔒 Dina allergier sparas inte och skickas inte med om du skriver upp dig. Vi räknar bara
              anonymt hur många som valt varje allergi, utan något som kan kopplas till dig.
            </p>
            <p className="varning">
              Kontrollera alltid förpackningen. Innehåll och spår kan variera mellan märken och butiker.
            </p>
          </>
        )}

        {steg === 4 && (
          <>
            <Valkort
              namn="stil"
              rubrik={<>Välj en eller flera <small>(annars blandar vi)</small></>}
              alternativ={STILAR.map((s) => ({ varde: s.id, ikon: s.ikon, titel: s.namn, text: s.text }))}
              valt={plan.stilar}
              onVal={(v) => {
                start();
                setPlan({ stilar: vaxla(plan.stilar, v as (typeof plan.stilar)[number]) });
              }}
            />
            {plan.stilar.includes("trendigt") && (
              <Valkort
                namn="trendniva"
                rubrik="Hur mycket trendigt?"
                alternativ={[
                  { varde: "lite", titel: "Lite", text: "Någon trendrätt i veckan" },
                  { varde: "mycket", titel: "Mycket", text: "Ungefär hälften" },
                ]}
                valt={plan.trendNiva}
                onVal={(v) => setPlan({ trendNiva: v as "lite" | "mycket" })}
                kompakt
              />
            )}
          </>
        )}

        {steg === 5 && (
          <>
            <Valkort
              namn="aktiv"
              rubrik="Hur länge vill du stå och laga?"
              alternativ={[
                { varde: "15", titel: "15 min" },
                { varde: "30", titel: "30 min" },
                { varde: "45", titel: "45 min" },
                { varde: "x", titel: "Spelar ingen roll" },
              ]}
              valt={tidVarde(plan.aktivMax)}
              onVal={(v) => {
                start();
                setPlan({ aktivMax: tid(v) });
              }}
              kompakt
            />
            <Valkort
              namn="total"
              rubrik={<>Total tid, med ugn och väntan</>}
              alternativ={[
                { varde: "30", titel: "30 min" },
                { varde: "60", titel: "1 timme" },
                { varde: "x", titel: "Spelar ingen roll" },
              ]}
              valt={tidVarde(plan.totalMax)}
              onVal={(v) => setPlan({ totalMax: tid(v) })}
              kompakt
            />
          </>
        )}

        {steg === 6 && (
          <Valkort
            namn="utrustning"
            rubrik={<>Välj allt du har</>}
            alternativ={UTRUSTNING.map((u) => ({ varde: u.id, ikon: u.ikon, titel: u.namn }))}
            valt={plan.utrustning}
            onVal={(v) => {
              start();
              setPlan({ utrustning: vaxla(plan.utrustning, v as (typeof plan.utrustning)[number]) });
            }}
            kompakt
          />
        )}

        {steg === 7 && (
          <>
            <fieldset className="valkort-grupp">
              <legend>Hur många olika rätter vill du laga i veckan?</legend>
              <div className="snabbval">
                {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={`chip rund${plan.antalRatter === n ? " vald" : ""}`}
                    aria-pressed={plan.antalRatter === n}
                    onClick={() => {
                      start();
                      setPlan({ antalRatter: n });
                    }}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <p className="liten">Färre rätter = mer matlådor och mindre disk.</p>
            </fieldset>

            <Valkort
              namn="matlador"
              rubrik="Samma rätt får räcka till högst"
              alternativ={[
                { varde: "1", titel: "1 måltid" },
                { varde: "2", titel: "2 måltider" },
                { varde: "3", titel: "3 måltider" },
                { varde: "4", titel: "4 måltider" },
              ]}
              valt={String(plan.maxPerRatt)}
              onVal={(v) => setPlan({ maxPerRatt: Number(v) })}
              kompakt
            />

            <label className="kryss">
              <input
                type="checkbox"
                checked={plan.enGangPerDag}
                onChange={(e) => setPlan({ enGangPerDag: e.target.checked })}
              />
              <span>
                <strong>Samma rätt högst en gång per dag</strong>
                <small>Då blir resterna matlåda dagen efter i stället för samma lunch och middag.</small>
              </span>
            </label>

            <fieldset className="valkort-grupp">
              <legend>Vilka måltider vill du ha förslag på? <small>(middag ingår alltid)</small></legend>
              <div className="dagval">
                <div className="dagval-rad rubriker" aria-hidden="true">
                  <span />
                  <span>Frukost</span>
                  <span>Lunch</span>
                </div>
                {DAGAR.map((d, i) => (
                  <div key={d} className="dagval-rad" role="group" aria-label={d}>
                    <span>{d}</span>
                    {(["frukost", "lunch"] as const).map((m) => {
                      const pa = plan.dagar[i]?.[m] ?? false;
                      return (
                        <button
                          key={m}
                          type="button"
                          aria-pressed={pa}
                          aria-label={`${m === "frukost" ? "Frukost" : "Lunch"} ${d.toLowerCase()}`}
                          className={`chip${pa ? " vald" : ""}`}
                          onClick={() => {
                            start();
                            const dagar = plan.dagar.map((x, k) => (k === i ? { ...x, [m]: !pa } : x));
                            setPlan({ dagar });
                          }}
                        >
                          {pa ? "✓ Ja" : "Nej"}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
              <p className="liten">Nej på lunch = du äter i skolan eller på jobbet.</p>
            </fieldset>

            {plan.dagar.some((d) => d.frukost) && (
              <Valkort
                namn="frukoststorlek"
                rubrik="Hur stor frukost?"
                alternativ={[
                  { varde: "liten", ikon: "🥣", titel: "Liten frukost", text: "En vanlig portion" },
                  { varde: "brunch", ikon: "🍳", titel: "Mer åt brunch", text: "1 ½ portion, håller längre" },
                ]}
                valt={plan.frukostStorlek}
                onVal={(v) => setPlan({ frukostStorlek: v as "liten" | "brunch" })}
              />
            )}
          </>
        )}

        {steg === 8 && (
          <Valkort
            namn="kedja"
            rubrik={<>Butik du handlar mest i</>}
            alternativ={BUTIKSKORT}
            valt={kedja}
            onVal={(v) => {
              start();
              setKedja(v);
            }}
            kompakt
          />
        )}

        <div className="steg-knappar">
          {steg > 0 ? (
            <button type="button" className="lank" onClick={() => ga(steg - 1)}>
              ← Tillbaka
            </button>
          ) : (
            <span />
          )}
          <div className="hoger">
            {steg > 0 && (
              <button type="button" className="lank" onClick={() => ga(steg + 1)}>
                Hoppa över
              </button>
            )}
            <button type="button" className="knapp" onClick={() => ga(steg + 1)}>
              {steg === 8 ? "Visa min vecka" : "Nästa"}
            </button>
          </div>
        </div>
      </div>
      {steg > 0 && (
        <button type="button" className="lank liten" onClick={() => ga(9)}>
          Hoppa till resultatet →
        </button>
      )}
    </div>
  );
}
