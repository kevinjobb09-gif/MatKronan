import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Integritet – MatKronan",
  alternates: { canonical: "/integritet" },
};

export default function Integritet() {
  const kontakt = site.kontakt;
  return (
    <main className="wrap text-sida">
      <p><a href="/">← Tillbaka</a></p>
      <h1>Så hanterar vi dina uppgifter</h1>

      <h2>Vad vi sparar</h2>
      <p>
        När du skriver upp dig på väntelistan sparar vi din mejladress och, om du fyller i
        dem, vilken butik du handlar mest i, om du är student eller bor själv, hur du vill äta
        (t.ex. vegan), vad som är viktigast för dig (t.ex. mycket protein), vilken sorts recept
        du gillar, hur många rätter du vill laga i veckan och din ungefärliga matbudget. Vi sparar
        också när du gav ditt samtycke. Allergier sparas aldrig på väntelistan. Kryssar du i
        nyhetsbrevet sparar vi när du sa ja till det (ett eget, frivilligt samtycke).
      </p>

      <h2>Varför</h2>
      <p>
        Mejladressen använder vi för att berätta när MatKronan öppnar och, bara om du kryssat i
        det, för att skicka nyhetsbrevet med spartips. Samtycket till nyhetsbrevet är separat från väntelistan: du kan ta tillbaka det när som helst, via länken i varje nyhetsbrev eller genom att mejla oss, och står ändå kvar på väntelistan. De andra svaren
        använder vi för att förstå vad användarna behöver. Vi skickar ingen reklam för
        andra företag och säljer aldrig dina uppgifter.
      </p>

      <h2>Laglig grund</h2>
      <p>
        Ditt samtycke (artikel 6.1 a i dataskyddsförordningen, GDPR). Du kan ta tillbaka
        det när som helst.
      </p>

      <h2>Hur länge</h2>
      <p>
        Tills MatKronan har öppnat och vi har mejlat dig, eller tills du ber oss radera dem.
        Öppnar tjänsten inte inom 12 månader raderar vi listan.
      </p>

      <h2>Var uppgifterna finns</h2>
      <p>
        I en databas hos Supabase på servrar inom EU. Bara MatKronan kommer åt dem.
      </p>

      <h2>Besöksstatistik</h2>
      <p>
        Vi räknar hur många som besöker sidan och använder testet, utan cookies och utan att
        spara något i din webbläsare. Vi sparar inte din IP-adress och inget som kan kopplas till
        dig: bara vilken händelse det var (t.ex. sidvisning eller anmälan), varifrån länken kom
        (t.ex. TikTok), domännamnet på sidan du kom från, vilken av våra sidor du kom in på (t.ex.
        ett recept), om du använder mobil eller dator, och
        datum och timme. Statistiken kopplas aldrig ihop med väntelistan. Laglig grund: vårt
        berättigade intresse av att förstå hur sidan används (artikel 6.1 f i GDPR).
      </p>

      <h2>Det som sparas i din mobil</h2>
      <p>
        Din vecka, dina val i testet (även allergier och det du skriver under &quot;Annat&quot;) och
        det du bockat av i inköpslistan sparas bara i din egen webbläsare (localStorage), så att de
        finns kvar när du kommer tillbaka. Det skickas inte till oss och vi kan inte se det. Du raderar
        det med &quot;Rensa sparade val&quot; längst ner på startsidan eller genom att rensa
        webbplatsdata i webbläsaren. Det är inga cookies och inget som används för reklam.
      </p>

      <h2>Allergier i testet</h2>
      <p>
        Allergier är känsliga uppgifter (hälsodata), så vi sparar dem aldrig om dig hos oss. När du går vidare från
        allergisteget räknar vi bara anonymt att någon valt en viss allergi (t.ex. gluten), med
        datum men utan tid, källa, enhet eller något annat som kan kopplas till dig eller till
        väntelistan. Vi tittar bara på en allergi när minst fem personer har valt den, så att vi
        vet vilka recept som behövs.
      </p>

      <h2>Dina rättigheter</h2>
      <p>
        Du har rätt att få veta vilka uppgifter vi har om dig, att få dem rättade eller
        raderade, och att ta tillbaka ditt samtycke. Mejla{" "}
        {kontakt ? <a href={`mailto:${kontakt}`}>{kontakt}</a> : <strong>[kontaktadress saknas]</strong>}{" "}
        så fixar vi det. Tycker du att vi hanterar dina uppgifter fel kan du klaga hos
        Integritetsskyddsmyndigheten (imy.se).
      </p>
    </main>
  );
}
