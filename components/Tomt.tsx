"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useVal } from "./Val";

export function Laddar() {
  return <p className="liten laddar">Hämtar din vecka…</p>;
}

/** Visas på Veckan och Handla innan man gjort testet. */
export function KomIgang() {
  const { setKlar } = useVal();
  const router = useRouter();
  return (
    <div className="kom-igang">
      <p className="stor-ikon" aria-hidden="true">🧺</p>
      <h2>Du har ingen vecka än</h2>
      <p>Svara på nio snabba frågor (du kan hoppa över dem), så får du recept och en inköpslista för en person.</p>
      <Link href="/testa" className="knapp knapp-hel">
        Gör min vecka
      </Link>
      <button
        type="button"
        className="lank"
        onClick={() => {
          setKlar(true);
          router.push("/vecka");
        }}
      >
        Visa en exempelvecka i stället
      </button>
    </div>
  );
}
