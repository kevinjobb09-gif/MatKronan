import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Lägg MatKronan på hemskärmen – MatKronan",
  description: "Så lägger du MatKronan på hemskärmen på iPhone och Android, så att den öppnas som en app.",
  alternates: { canonical: "/app" },
};

export default function AppSida() {
  return (
    <main className="wrap sida text-sida">
      <h1 className="sidrubrik">Lägg MatKronan på hemskärmen</h1>
      <p>
        Då får du en MatKronan-ikon bland dina appar och den öppnas i helskärm, precis som en app. Det
        är gratis och du behöver inte ladda ner något. Din vecka och inköpslista finns kvar i mobilen.
      </p>

      <section className="installera">
        <h2>🍎 iPhone (Safari)</h2>
        <ol>
          <li>Öppna <strong>matkronan.se</strong> i <strong>Safari</strong>. Det fungerar inte inifrån TikTok eller Instagram: tryck först på ⋯ och &quot;Öppna i webbläsaren&quot;.</li>
          <li>Tryck på <strong>Dela-knappen</strong> (fyrkanten med en pil uppåt). Den sitter längst ner, eller uppe till höger på iPad.</li>
          <li>Skrolla ner och tryck <strong>Lägg till på hemskärmen</strong>.</li>
          <li>Tryck <strong>Lägg till</strong> uppe till höger.</li>
          <li>Klart! MatKronan-ikonen (M med gul krona) ligger nu på hemskärmen.</li>
        </ol>
      </section>

      <section className="installera">
        <h2>🤖 Android (Chrome)</h2>
        <ol>
          <li>Öppna <strong>matkronan.se</strong> i <strong>Chrome</strong>.</li>
          <li>Tryck på <strong>de tre prickarna ⋮</strong> uppe till höger.</li>
          <li>Tryck <strong>Lägg till på startskärmen</strong> (kan också heta <strong>Installera app</strong>).</li>
          <li>Tryck <strong>Lägg till</strong> eller <strong>Installera</strong>.</li>
          <li>Klart! MatKronan-ikonen ligger nu bland dina appar.</li>
        </ol>
      </section>

      <p className="liten">
        Texterna på knapparna kan skilja sig lite beroende på vilken version av telefonen du har.
      </p>
      <Link href="/" className="knapp">Till startsidan</Link>
    </main>
  );
}
