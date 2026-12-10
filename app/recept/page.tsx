import type { Metadata } from "next";
import Receptlista from "@/components/Receptlista";

export const metadata: Metadata = {
  title: "Billiga recept för en person – MatKronan",
  description:
    "Enkla recept för studenter och dig som bor själv: matlådor, proteinrätter, vego och veganskt. Med näringsvärden från Livsmedelsverket.",
  alternates: { canonical: "/recept" },
};

export default function ReceptSida() {
  return (
    <main className="wrap sida">
      <h1 className="sidrubrik">Recept</h1>
      <Receptlista />
    </main>
  );
}
