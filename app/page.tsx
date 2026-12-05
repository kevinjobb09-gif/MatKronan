import Exempelvecka from "@/components/Exempelvecka";
import Kalkylator from "@/components/Kalkylator";
import Vantelista from "@/components/Vantelista";

const steg = [
  { t: "Skriv in din budget", d: "Hur mycket har du att handla mat för den här månaden?" },
  { t: "Välj din butik", d: "Den du handlar mest i: Lidl, Willys, ICA, Coop eller Hemköp." },
  { t: "Välj hur du vill äta", d: "Vegan, mycket protein eller vanlig varierad mat." },
  { t: "Få veckans plan", d: "Inköpslista och recept för varje dag, inom budgeten." },
];

const funktioner = [
  {
    t: "En pott till fri handling",
    d: "Kaffe, snacks, fredagsmys. Du bestämmer hur stor potten är, och vi föreslår ett belopp som passar din budget.",
  },
  {
    t: "Ny plan varje vecka",
    d: "Erbjudandena byts varje vecka och färskvaror håller inte en hel månad. Därför får du en ny lista och nya recept varje vecka.",
  },
  {
    t: "Kommer ihåg vad du har hemma",
    d: "Markera när något tar slut. Det du redan har räknas in, så du köper inte samma sak två gånger.",
  },
  {
    t: "Säger till innan budgeten spricker",
    d: "Du ser hela tiden hur mycket som är kvar den här veckan, och får en påminnelse om att planera veckans inköp.",
  },
  {
    t: "Mindre som slängs",
    d: "Har bäst före gått ut får du kolla varan och ett recept som använder den först. Sista förbrukningsdag? Då säger vi släng.",
  },
  {
    t: "Ärliga priser",
    d: "Varje pris visar vilken kedja och vilket datum det gäller. När vi måste uppskatta rundar vi uppåt, så kvittot blir oftare lägre än planen.",
  },
];

const fragor = [
  {
    f: "Vad kostar det?",
    s: "Vi har inte bestämt det än. De som står på väntelistan får veta först.",
  },
  {
    f: "Är priserna exakta?",
    s: "Inte på öret. Priser kan skilja mellan butiker och ändras varje vecka. Vi visar alltid var och när ett pris gäller, och du kan lägga in dina egna priser från din butik.",
  },
  {
    f: "Är MatKronan kopplad till någon matkedja?",
    s: "Nej. MatKronan är fristående och står på din sida, inte butikens.",
  },
  {
    f: "När öppnar ni?",
    s: "Vi bygger just nu. Skriv upp dig så mejlar vi när det är dags.",
  },
];

export default function Hem() {
  return (
    <main>
      <header className="hero">
        <div className="wrap">
          <p className="logo">Mat<span>Kronan</span></p>
          <p className="status">Under uppbyggnad · Väntelistan är öppen</p>
          <h1>Matbudgeten som börjar med dina pengar.</h1>
          <p className="ingress">
            Skriv in vad du har att handla mat för i månaden. MatKronan gör veckans
            inköpslista och recept för varje dag, och sparar en pott till fri handling.
            För dig som precis flyttat hemifrån eller bor själv.
          </p>
          <div className="knappar">
            <a href="#vantelista" className="knapp">Skriv upp dig på väntelistan</a>
            <a href="#kalkylator" className="knapp knapp-ljus">Testa och se en exempelvecka</a>
          </div>
        </div>
      </header>

      <section className="wrap sektion">
        <h2>Så funkar det</h2>
        <ol className="steg">
          {steg.map((s, i) => (
            <li key={s.t}>
              <span className="nr">{i + 1}</span>
              <div>
                <strong>{s.t}</strong>
                <p>{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="kalkylator" className="wrap sektion">
        <h2>Testa: hur blir din månad?</h2>
        <p className="under">Så delar MatKronan upp budgeten. Ändra beloppen och se.</p>
        <Kalkylator />

        <h2 className="mellanrubrik">Så kan en vecka se ut</h2>
        <p className="under">Välj hur du vill äta och se en exempelvecka: inköpslista och recept.</p>
        <Exempelvecka />
      </section>

      <section className="wrap sektion">
        <h2>Det här får du</h2>
        <div className="kort-grid">
          {funktioner.map((f) => (
            <article key={f.t} className="kort">
              <h3>{f.t}</h3>
              <p>{f.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="vantelista" className="wrap sektion">
        <h2>Bli först att testa</h2>
        <p className="under">
          Lämna din mejladress så hör vi av oss när MatKronan öppnar. Svaren om butik och
          budget hjälper oss att bygga rätt sak först.
        </p>
        <Vantelista />
      </section>

      <section className="wrap sektion">
        <h2>Vanliga frågor</h2>
        <div className="fragor">
          {fragor.map((q) => (
            <details key={q.f}>
              <summary>{q.f}</summary>
              <p>{q.s}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="fot">
        <div className="wrap">
          <p>© {new Date().getFullYear()} MatKronan · <a href="/integritet">Integritet</a></p>
          <p className="liten">MatKronan är fristående och inte kopplad till någon matkedja.</p>
        </div>
      </footer>
    </main>
  );
}
