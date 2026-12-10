import type { Metadata } from "next";
import Handla from "@/components/Handla";

export const metadata: Metadata = {
  title: "Inköpslista – MatKronan",
  robots: { index: false },
  alternates: { canonical: "/handla" },
};

export default function HandlaSida() {
  return (
    <main className="wrap sida">
      <h1 className="sidrubrik">Inköpslista</h1>
      <Handla />
    </main>
  );
}
