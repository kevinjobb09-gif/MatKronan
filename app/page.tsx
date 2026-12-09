import Matning from "@/components/Matning";
import Testa from "@/components/Testa";
import { ValProvider } from "@/components/Val";
import Vantelista from "@/components/Vantelista";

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
    s: "Just nu är allt gratis: testet, veckan med recept och väntelistan. Planen är att MatKronan ska vara gratis ett bra tag framöver. Om något någon gång skulle kosta pengar säger vi det tydligt i förväg, och du betalar aldrig något utan att själv välja det.",
  },
  {
    f: "Är priserna exakta?",
    s: "Nästan, men inte på öret. Priserna skiljer sig lite mellan butiker och ändras från vecka till vecka. Därför visar vi alltid var och när ett pris gäller, och du kan själv skriva in priserna från din butik.",
  },
  {
    f: "Är MatKronan kopplad till någon matkedja?",
    s: "Nej, MatKronan är helt fristående. Vi står på din sida och vill att du ska få ut så mycket mat som möjligt för pengarna, oavsett var du handlar.",
  },
  {
    f: "När öppnar ni?",
    s: "Vi bygger för fullt just nu! Skriv upp dig på väntelistan så mejlar vi dig så fort MatKronan är redo att testas.",
  },
];

// Strukturerad data så att Google förstår vad sajten är.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://matkronan.se/#org",
      name: "MatKronan",
      url: "https://matkronan.se",
      logo: "https://matkronan.se/icon.png",
      email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || undefined,
    },
    {
      "@type": "WebSite",
      "@id": "https://matkronan.se/#webbplats",
      name: "MatKronan",
      url: "https://matkronan.se",
      inLanguage: "sv-SE",
      publisher: { "@id": "https://matkronan.se/#org" },
    },
  ],
};

export default function Hem() {
  return (
    <ValProvider>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
    <main>
      {process.env.NEXT_PUBLIC_VISA_UTKAST === "1" && (
        <p className="forhand" role="note">
          Förhandsvisning: recepten här är utkast och syns inte på matkronan.se än.
          Skriv inte upp dig på väntelistan här, den sparar på riktigt.
        </p>
      )}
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
            <a href="#testa" className="knapp knapp-ljus">Testa MatKronan</a>
          </div>
        </div>
      </header>

      <section id="testa" className="wrap sektion">
        <h2>Testa MatKronan</h2>
        <p className="under">Nio snabba frågor (hoppa över det du vill), så får du en vecka med recept och inköpslista för en person.</p>
        <Testa />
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
          Lämna din mejladress så hör vi av oss när MatKronan öppnar. Svaren om butik, mat och
          budget hjälper oss att bygga rätt sak först. Allergier sparas aldrig.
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
      <Matning />
    </main>
    </ValProvider>
  );
}
