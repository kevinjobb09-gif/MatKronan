import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LaggTillKnapp } from "@/components/Receptkort";
import ReceptDetalj, { Etiketter, utrNamn } from "@/components/ReceptDetalj";
import { naring } from "@/lib/naring";
import { ALLA_RECEPT } from "@/lib/recept/index";
import { VARA } from "@/lib/varor";
import { mangdText } from "@/lib/vecka";

const VISA_UTKAST = process.env.NEXT_PUBLIC_VISA_UTKAST === "1";
const synliga = () => ALLA_RECEPT.filter((r) => VISA_UTKAST || r.status !== "utkast");

export function generateStaticParams() {
  return synliga().map((r) => ({ id: r.id }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const r = synliga().find((x) => x.id === id);
  if (!r) return {};
  return {
    title: `${r.namn} – recept för en person | MatKronan`,
    description: `${r.beskrivning} ${r.totalMin} min, ${naring(r).kcal} kcal per portion.`,
    alternates: { canonical: `/recept/${r.id}` },
  };
}

export default async function ReceptSida({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const r = synliga().find((x) => x.id === id);
  if (!r) notFound();
  const n = naring(r);

  // Strukturerad data så att Google kan visa receptet i sökresultaten.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: r.namn,
    description: r.beskrivning,
    recipeYield: "1 portion",
    prepTime: `PT${r.aktivMin}M`,
    totalTime: `PT${r.totalMin}M`,
    recipeIngredient: r.ingredienser.map((i) => `${mangdText(i.mangd, i.enhet)} ${VARA[i.vara]?.namn.toLowerCase()}`),
    recipeInstructions: r.steg.map((s) => ({ "@type": "HowToStep", text: s })),
    nutrition: {
      "@type": "NutritionInformation",
      calories: `${n.kcal} kcal`,
      proteinContent: `${n.protein} g`,
      carbohydrateContent: `${n.kolhydrater} g`,
      fatContent: `${n.fett} g`,
      fiberContent: `${n.fiber} g`,
    },
    author: { "@type": "Organization", name: "MatKronan", url: "https://matkronan.se" },
    inLanguage: "sv-SE",
  };

  return (
    <main className="wrap sida receptsida">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <p>
        <Link href="/recept" className="lank">← Alla recept</Link>
      </p>
      <div className="receptbild stor" aria-hidden="true">
        <span>Bild kommer</span>
      </div>
      <h1 className="sidrubrik">{r.namn}</h1>
      <p>{r.beskrivning}</p>
      <Etiketter r={r} />
      <p className="fakta">
        ⏱️ {r.aktivMin} min aktivt · {r.totalMin} min totalt
        {r.utrustning.length > 0 && <> · {r.utrustning.map(utrNamn).join(", ")}</>}
        {r.maltid === "huvud" && ` · räcker som matlåda upp till ${r.matlador} ${r.matlador === 1 ? "gång" : "gånger"}`}
      </p>
      {r.maltid === "huvud" && <LaggTillKnapp id={r.id} stor />}
      {r.alternativ?.map((a) => (
        <p key={a.saknas} className="tips-rad">💡 {a.text}</p>
      ))}
      <ReceptDetalj r={r} />
      <p className="liten">Receptet är skrivet av MatKronan.</p>
    </main>
  );
}
