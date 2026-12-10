import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Community – MatKronan",
  description: "Snart: dela bilder på maten du lagat och se vad andra tycker om recepten.",
  alternates: { canonical: "/community" },
};

export default function Community() {
  return (
    <main className="wrap sida">
      <div className="kom-igang">
        <p className="stor-ikon" aria-hidden="true">👥</p>
        <p className="status mork">Kommer snart</p>
        <h1 className="sidrubrik">Den här funktionen har inte lanserats än!</h1>
        <p>
          Här ska du kunna visa upp maten du har lagat. Tryck &quot;Jag har lagat den&quot; på ett recept,
          lägg upp en bild, skriv en kommentar och sätt betyg. Då ser alla vilka recept som faktiskt
          blir goda.
        </p>
        <ul className="lista-plan">
          <li>📸 Bild på din färdiga rätt</li>
          <li>💬 Kommentar och tips till andra</li>
          <li>⭐ Betyg 1–5 på recepten</li>
        </ul>
        <p className="liten">
          Tills dess: lägg gärna upp din mat på TikTok eller Instagram med <strong>#matkronan</strong>.
        </p>
        <Link href="/#vantelista" className="knapp knapp-hel">
          Säg till mig när det öppnar
        </Link>
      </div>
    </main>
  );
}
