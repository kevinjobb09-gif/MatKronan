import Link from "next/link";
import { HemKnapp, Rensa, VeckansTips } from "@/components/Hem";
import Vantelista from "@/components/Vantelista";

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
    f: "Sparas min vecka?",
    s: "Ja, i din mobil (eller dator), inte hos oss. Då finns veckan och inköpslistan kvar när du öppnar MatKronan i butiken. Du kan rensa allt under Mer längst ner på startsidan.",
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
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <header className="hero kompakt">
        <div className="wrap">
          <p className="logo">Mat<span>Kronan</span></p>
          <p className="status">Gratis · Under uppbyggnad</p>
          <h1>Matbudgeten som börjar med dina pengar.</h1>
          <p className="ingress">
            Recept och inköpslista för en person, efter din budget och hur du äter. För dig som
            precis flyttat hemifrån eller bor själv.
          </p>
          <HemKnapp />
        </div>
      </header>

      <section className="wrap sektion tat">
        <ol className="sa-funkar">
          <li><span aria-hidden="true">✍️</span><strong>Svara på 9 frågor</strong><small>Budget, mat, tid och kök</small></li>
          <li><span aria-hidden="true">🍳</span><strong>Få veckans recept</strong><small>Matlådor ingår</small></li>
          <li><span aria-hidden="true">🛒</span><strong>Handla med listan</strong><small>Bocka av i butiken</small></li>
        </ol>
      </section>

      <section className="wrap sektion tat">
        <div className="rubrik-rad">
          <h2>Veckans tips</h2>
          <Link href="/recept" className="lank">Alla recept →</Link>
        </div>
        <p className="under">Fem rätter som byts varje måndag.</p>
        <VeckansTips />
      </section>

      <section className="wrap sektion tat">
        <Link href="/app" className="app-tips">
          <span aria-hidden="true">📲</span>
          <span>
            <strong>Lägg MatKronan på hemskärmen</strong>
            <small>Då öppnas den som en app. Så gör du på iPhone och Android →</small>
          </span>
        </Link>
      </section>

      <section id="vantelista" className="wrap sektion tat">
        <h2>Bli först med allt nytt</h2>
        <p className="under">
          Snart kommer priser från din butik, veckans erbjudanden och koll på vad du har hemma.
          Skriv upp dig så mejlar vi när det öppnar. Allergier sparas aldrig.
        </p>
        <Vantelista />
      </section>

      <section className="wrap sektion tat">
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
          <p>© {new Date().getFullYear()} MatKronan · <a href="/integritet">Integritet</a> · <a href="/app">Som app</a></p>
          <p className="liten">MatKronan är fristående och inte kopplad till någon matkedja.</p>
          <Rensa />
        </div>
      </footer>
    </main>
  );
}
