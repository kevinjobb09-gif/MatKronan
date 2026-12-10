import type { Metadata } from "next";
import Veckan from "@/components/Veckan";

export const metadata: Metadata = {
  title: "Min vecka – MatKronan",
  robots: { index: false },
  alternates: { canonical: "/vecka" },
};

export default function VeckanSida() {
  return (
    <main className="wrap sida">
      <h1 className="sidrubrik">Min vecka</h1>
      <Veckan />
    </main>
  );
}
