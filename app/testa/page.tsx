import type { Metadata } from "next";
import Testa from "@/components/Testa";

export const metadata: Metadata = {
  title: "Gör din vecka – MatKronan",
  description: "Nio snabba frågor om budget, mat, tid och kök. Du får recept och en inköpslista för en person.",
  alternates: { canonical: "/testa" },
};

export default function TestaSida() {
  return (
    <main className="wrap sida">
      <Testa />
    </main>
  );
}
