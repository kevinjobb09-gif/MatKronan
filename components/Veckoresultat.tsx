"use client";

import { useMemo, useState } from "react";
import { foreslagenFriHandling, veckoplan, type Upplagg } from "@/lib/budget";
import { ALLA_RECEPT } from "@/lib/recept/index";
import { STILAR, UTRUSTNING } from "@/lib/recept/typer";
import { arProteinmaxxare, receptAllergener } from "@/lib/naring";
import { NARINGSKALLA } from "@/lib/naringsdata";
import { ALLERGENER, VARA, type Allergen } from "@/lib/varor";
import { DAGAR, bytesForslag, gorVecka, inkopText, mangdText, type Cell, type Planrad } from "@/lib/vecka";
import { useVal } from "./Val";
import Valkort from "./Valkort";
import { SnabbAnmalan } from "./Vantelista";

const kr = (n: number) => `${n.toLocaleString("sv-SE")} kr`;
const VISA_UTKAST = process.env.NEXT_PUBLIC_VISA_UTKAST === "1";
const KONTROLL = "Kontrollera alltid förpackningen. Innehåll och spår kan variera mellan märken och butiker.";
const stilNamn = (id: string) => STILAR.find((s) => s.id === id);
const allergiNamn = (id: string) => ALLERGENER.find((a) => a.id === id)?.namn ?? id;
const utrNamn = (id: string) => UTRUSTNING.find((u) => u.id === id)?.namn ?? id;

function Budget() {
  const { budget } = useVal();
  const [fri, setFri] = useState<number | null>(null);
  const [upplagg, setUpplagg] = useState<Upplagg>("basvaror-vecka-1");
  const forslag = foreslagenFriHandling(budget);
  const plan = veckoplan(budget, fri ?? forslag, upplagg);
  return (
    <div className="resultat">
      <h3>Din månad: {kr(budget)}</h3>
      <div className="veckor">
        {plan.veckor.map((v, i) => (
          <div key={i} className={`vecka${i === 0 && upplagg === "basvaror-vecka-1" ? " forsta" : ""}`}>
            <span>Vecka {i + 1}</span>
            <strong>{kr(v)}</strong>
          </div>
        ))}
      </div>
      <p className="forklaring">
        Plus <strong>{kr(plan.friHandling)}</strong> till fri handling (kaffe, snacks, fredagsmys).{" "}
        {upplagg === "basvaror-vecka-1"
          ? "Vecka 1 blir dyrare eftersom du köper basvaror som räcker hela månaden."
          : "Basvarorna köps lite i taget, så alla veckor kostar ungefär lika mycket."}
      </p>
      <details className="finjustera">
        <summary>Finjustera fri handling och basvaror</summary>
        <label className="falt">
          <span>
            Fri handling i månaden <small>(förslag: {kr(forslag)})</small>
          </span>
          <input
            type="range"
            min={0}
            max={Math.max(0, Math.floor(budget / 2))}
            step={50}
            value={Math.min(fri ?? forslag, Math.floor(budget / 2))}
            onChange={(e) => setFri(Number(e.target.value))}
          />
          <div className="rad">
            <strong>{kr(plan.friHandling)}</strong>
            {fri !== null && fri !== forslag && (
              <button type="button" className="lank" onClick={() => setFri(null)}>
                Använd förslaget
              </button>
            )}
          </div>
        </label>
        <Valkort
          namn="upplagg"
          rubrik="Basvaror (ris, pasta, kryddor, frys)"
          alternativ={[
            { varde: "basvaror-vecka-1", titel: "Köp dem vecka 1", text: "Dyrare första veckan, billigare sen" },
            { varde: "jamnt", titel: "Sprid ut dem", text: "Ungefär lika varje vecka" },
          ]}
          valt={upplagg}
          onVal={(v) => setUpplagg(v as Upplagg)}
        />
      </details>
    </div>
  );
}

function Receptkort({
  rad,
  nr,
  last,
  onLas,
  onByt,
  onUpp,
  onNer,
}: {
  rad: Planrad;
  nr?: number;
  last?: boolean;
  onLas?: () => void;
  onByt?: () => void;
  onUpp?: () => void;
  onNer?: () => void;
}) {
  const r = rad.recept;
  // Huvudrätter lagas i en omgång för alla portioner. Frukost görs en gång i taget.
  const faktor = rad.perGang ?? rad.portioner;
  const n = rad.naring;
  const prot = arProteinmaxxare(r);
  const allerg = receptAllergener(r);
  return (
    <article className={`receptkort${last ? " last" : ""}`}>
      <div className="receptbild" aria-hidden="true">
        <span>Bild kommer</span>
      </div>
      <div className="recept-huvud">
        <h4>
          {nr !== undefined && <span className="recept-nr">{nr}</span>}
          {r.namn}
        </h4>
        <p className="liten">{r.beskrivning}</p>
        <div className="etiketter">
          {prot && <span className="etikett protein">💪 Proteinmaxxare</span>}
          {r.stil.map((s) => (
            <span key={s} className="etikett">
              {stilNamn(s)?.ikon} {stilNamn(s)?.namn}
            </span>
          ))}
          {r.svarare && <span className="etikett">Lite svårare recept</span>}
        </div>
        <p className="fakta">
          ⏱️ {r.aktivMin} min aktivt · {r.totalMin} min totalt
          {r.utrustning.length > 0 && <> · {r.utrustning.map(utrNamn).join(", ")}</>}
          {" · "}
          {rad.perGang
            ? `${rad.portioner} ${rad.portioner === 1 ? "frukost" : "frukostar"}${rad.perGang > 1 ? " (brunch: 1 ½ portion)" : ""}`
            : rad.portioner === 1
              ? "1 portion"
              : `${rad.portioner} portioner (matlådor)`}
        </p>
        {rad.alternativText.map((t) => (
          <p key={t} className="tips-rad">💡 {t}</p>
        ))}
        {(onLas || onByt) && (
          <div className="recept-knappar">
            {onUpp && (
              <button type="button" className="chip" aria-label={`Flytta ${r.namn} tidigare i veckan`} onClick={onUpp}>
                ↑
              </button>
            )}
            {onNer && (
              <button type="button" className="chip" aria-label={`Flytta ${r.namn} senare i veckan`} onClick={onNer}>
                ↓
              </button>
            )}
            {onLas && (
              <button type="button" className="chip" aria-pressed={last} onClick={onLas}>
                {last ? "🔒 Låst" : "🔓 Lås"}
              </button>
            )}
            {onByt && !last && (
              <button type="button" className="chip" onClick={onByt}>
                Byt recept
              </button>
            )}
          </div>
        )}
      </div>

      <details className="recept-detalj">
        <summary>Visa receptet</summary>
        {r.status !== "provlagat" && <p className="ej-provlagat">Receptet är inte provlagat än.</p>}
        <h5>
          Ingredienser{" "}
          {rad.perGang ? (
            <small>per gång{rad.perGang > 1 ? " (1 ½ portion)" : ""}</small>
          ) : (
            rad.portioner > 1 && <small>för {rad.portioner} portioner</small>
          )}
        </h5>
        <ul className="ingredienser">
          {r.ingredienser.map((i, k) => (
            <li key={k}>
              {i.vara === "vitlok" && i.enhet === "st" ? (
                <>
                  <span>{mangdText(i.mangd, "st", faktor).replace(" st", "")}</span>{" "}
                  {i.mangd * faktor > 1 ? "vitlöksklyftor" : "vitlöksklyfta"}
                  {i.not && i.not.replace(/^klyftor?,?\s*/, "") && <>, {i.not.replace(/^klyftor?,?\s*/, "")}</>}
                </>
              ) : (
                <>
                  <span>{mangdText(i.mangd, i.enhet, faktor)}</span> {VARA[i.vara]?.namn.toLowerCase()}
                  {i.not && <>, {i.not}</>}
                </>
              )}
              {i.valfri && <small> (valfritt)</small>}
            </li>
          ))}
        </ul>
        <h5>Gör så här</h5>
        {faktor > 1 && (
          <p className="liten">Laga hela mängden på en gång. Står det en mängd i stegen gäller den 1 portion.</p>
        )}
        <ol className="steglista">
          {r.steg.map((s, k) => (
            <li key={k}>{s}</li>
          ))}
        </ol>
        {r.tips && r.tips.length > 0 && (
          <>
            <h5>Tips och byten</h5>
            <ul className="tipslista">
              {r.tips.map((t, k) => (
                <li key={k}>{t}</li>
              ))}
            </ul>
          </>
        )}
        <h5>Förvaring</h5>
        <p>{r.forvaring}</p>
        <h5>Näring per portion</h5>
        <dl className="naring">
          <div><dt>Energi</dt><dd>{n.kcal} kcal</dd></div>
          <div className={prot ? "markerad" : ""}><dt>Protein</dt><dd>{n.protein} g</dd></div>
          <div><dt>Kolhydrater</dt><dd>{n.kolhydrater} g</dd></div>
          <div><dt>Fett</dt><dd>{n.fett} g</dd></div>
          <div><dt>Fiber</dt><dd>{n.fiber} g</dd></div>
        </dl>
        <p className="liten">
          Ungefärliga värden, räknade på {NARINGSKALLA}. Värdena kan skilja sig beroende på märke och
          hur du lagar maten.
        </p>
        <h5>Allergener</h5>
        <p>{allerg.length ? allerg.map(allergiNamn).join(", ") : "Inga av de vanliga allergenerna i våra varor."}</p>
        <p className="varning">{KONTROLL}</p>
      </details>
    </article>
  );
}

function cellText(c: Cell, namn: Record<string, string>): React.ReactNode {
  if (c.typ === "ingen") return <span className="svag">—</span>;
  if (c.typ === "fri") return <span className="svag">Fri måltid / rester</span>;
  if (c.typ === "frukost") return <>🥣 {namn[c.id]}</>;
  return (
    <>
      {c.laga ? "🍳" : "📦"} {namn[c.id]}
      {!c.laga && <span className="svag"> (matlåda)</span>}
    </>
  );
}

export default function Veckoresultat({ allergier, onAndra }: { allergier: Allergen[]; onAndra: () => void }) {
  const { plan, setPlan, kedja } = useVal();
  const [last, setLast] = useState<string[]>([]);
  const [bortvalda, setBortvalda] = useState<string[]>([]);
  const [behall, setBehall] = useState<string[]>([]);
  const [fro, setFro] = useState(1);
  const [bytesOppen, setBytesOppen] = useState<string | null>(null);

  const val = { ...plan, allergier, behall: [...new Set([...last, ...behall])], bortvalda, frO: fro };
  const vecka = useMemo(() => gorVecka(ALLA_RECEPT, val, VISA_UTKAST), [JSON.stringify(val)]); // eslint-disable-line react-hooks/exhaustive-deps

  const namn: Record<string, string> = {};
  for (const r of [...vecka.rader, ...vecka.frukostar]) namn[r.recept.id] = r.recept.namn;
  const nr: Record<string, number> = {};
  vecka.rader.forEach((r, i) => (nr[r.recept.id] = i + 1));

  function nya() {
    setBehall([]);
    setBortvalda([]);
    setFro((f) => f + 1);
  }
  function byt(id: string) {
    setBehall(vecka.rader.map((r) => r.recept.id).filter((x) => x !== id));
    setBortvalda((b) => [...b, id]);
    setFro((f) => f + 1);
  }
  function flytta(id: string, steg: -1 | 1) {
    const ids = vecka.rader.map((r) => r.recept.id);
    const i = ids.indexOf(id);
    const j = i + steg;
    if (i < 0 || j < 0 || j >= ids.length) return;
    [ids[i], ids[j]] = [ids[j], ids[i]];
    setPlan({ ordning: ids });
  }
  function las(id: string) {
    setLast((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));
  }

  const ingaRecept = vecka.rader.length === 0;

  return (
    <>
      <Budget />

      {ingaRecept ? (
        <div className="resultat">
          <h3>Inga recept passar alla dina val</h3>
          {VISA_UTKAST ? (
            <p>Testa att ta bort ett val, till exempel tiden, utrustningen eller ett av de viktigaste valen.</p>
          ) : (
            <p>Vi går igenom recepten just nu. Snart finns det en hel vecka att visa här.</p>
          )}
          <button type="button" className="knapp" onClick={onAndra}>
            Ändra mina val
          </button>
        </div>
      ) : (
        <>
          <div className="resultat">
            <div className="rubrik-rad">
              <h3>Din vecka</h3>
              <button type="button" className="chip" onClick={nya}>
                🔄 Nya recept
              </button>
            </div>
            {vecka.rader.length < plan.antalRatter && (
              <p className="liten">
                Bara {vecka.rader.length} recept passar alla dina val just nu, så veckan får färre rätter än du valde.
              </p>
            )}
            <ol className="veckoschema">
              {vecka.schema.map((d) => (
                <li key={d.dag}>
                  <strong>{DAGAR[d.dag]}</strong>
                  {d.frukost && (
                    <div>
                      <span className="mal">Frukost</span> {cellText(d.frukost, namn)}
                    </div>
                  )}
                  <div>
                    <span className="mal">Lunch</span> {cellText(d.lunch, namn)}
                  </div>
                  <div>
                    <span className="mal">Middag</span> {cellText(d.middag, namn)}
                  </div>
                </li>
              ))}
            </ol>
            <p className="liten">
              🍳 = laga · 📦 = matlåda från samma rätt · — = du äter någon annanstans. Ändra ordningen med ↑ ↓ på
              recepten nedan.
            </p>
            <label className="kryss">
              <input
                type="checkbox"
                checked={plan.enGangPerDag}
                onChange={(e) => setPlan({ enGangPerDag: e.target.checked })}
              />
              <span>
                <strong>Samma rätt högst en gång per dag</strong>
              </span>
            </label>
            {vecka.fria > 0 && (
              <p className="liten">
                {vecka.fria === 1 ? "1 måltid är fri" : `${vecka.fria} måltider är fria`}: ät rester, något enkelt, eller välj fler rätter eller fler matlådor.
              </p>
            )}
          </div>

          <div className="resultat">
            <h3>Veckans recept</h3>
            <p className="liten">Allt är räknat för en person. Lås ett recept du gillar så står det kvar när du byter.</p>
            <div className="receptlista">
              {vecka.rader.map((r, i) => (
                <Receptkort
                  key={r.recept.id}
                  rad={r}
                  nr={nr[r.recept.id]}
                  onUpp={i > 0 ? () => flytta(r.recept.id, -1) : undefined}
                  onNer={i < vecka.rader.length - 1 ? () => flytta(r.recept.id, 1) : undefined}
                  last={last.includes(r.recept.id)}
                  onLas={() => las(r.recept.id)}
                  onByt={() => byt(r.recept.id)}
                />
              ))}
            </div>
            {vecka.frukostar.length > 0 && (
              <>
                <h3>Frukost och brunch</h3>
                <div className="receptlista">
                  {vecka.frukostar.map((r) => (
                    <Receptkort key={r.recept.id} rad={r} />
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="resultat">
            <h3>Inköpslista</h3>
            <p className="liten">
              Pris visas när MatKronan öppnar
              {kedja && kedja !== "Annan" ? ` (för ${kedja}, med källa och datum)` : " (med källa och datum)"}.
            </p>
            <ul className="inkop">
              {vecka.inkop.varor.map((r) => {
                const byten = bytesForslag(r.vara.id, { ...val });
                return (
                  <li key={r.vara.id}>
                    <label>
                      <input type="checkbox" />
                      <span>
                        <strong>{r.vara.namn}</strong>
                        <small>{inkopText(r)}</small>
                      </span>
                    </label>
                    <div className="inkop-knappar">
                      {byten.length > 0 && (
                        <button
                          type="button"
                          className="lank"
                          aria-expanded={bytesOppen === r.vara.id}
                          onClick={() => setBytesOppen(bytesOppen === r.vara.id ? null : r.vara.id)}
                        >
                          Byt
                        </button>
                      )}
                      <button
                        type="button"
                        className="lank"
                        onClick={() => setPlan({ undvik: [...plan.undvik, r.vara.id] })}
                      >
                        Vill inte ha
                      </button>
                    </div>
                    {bytesOppen === r.vara.id && (
                      <div className="bytesval">
                        <span className="liten">Byt {r.vara.namn.toLowerCase()} mot:</span>
                        {byten.map((b) => (
                          <button
                            key={b.id}
                            type="button"
                            className="chip"
                            onClick={() => {
                              setPlan({ byten: { ...plan.byten, [r.vara.id]: b.id } });
                              setBytesOppen(null);
                            }}
                          >
                            {b.namn}
                          </button>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
            {vecka.inkop.basvaror.length > 0 && (
              <details className="finjustera">
                <summary>Basvaror du kanske redan har ({vecka.inkop.basvaror.length})</summary>
                <ul className="inkop">
                  {vecka.inkop.basvaror.map((r) => (
                    <li key={r.vara.id}>
                      <label>
                        <input type="checkbox" />
                        <span>
                          <strong>{r.vara.namn}</strong>
                          <small>{inkopText(r)}</small>
                        </span>
                      </label>
                    </li>
                  ))}
                </ul>
              </details>
            )}
            {(plan.undvik.length > 0 || Object.keys(plan.byten).length > 0) && (
              <p className="liten">
                {plan.undvik.length > 0 && <>Du vill inte ha: {plan.undvik.map((id) => VARA[id]?.namn).join(", ")}. </>}
                {Object.entries(plan.byten).map(([fran, till]) => (
                  <span key={fran}>
                    {VARA[fran]?.namn} → {VARA[till]?.namn}.{" "}
                  </span>
                ))}
                <button type="button" className="lank" onClick={() => setPlan({ undvik: [], byten: {} })}>
                  Ångra
                </button>
              </p>
            )}
            {allergier.length > 0 && <p className="varning">{KONTROLL}</p>}
          </div>
        </>
      )}

      <button type="button" className="lank" onClick={onAndra}>
        ← Ändra mina val
      </button>

      <SnabbAnmalan />
    </>
  );
}
