"use client";

import Inkopslista from "./Inkopslista";
import { KomIgang, Laddar } from "./Tomt";
import { useVal } from "./Val";

export default function Handla() {
  const { laddad, klar } = useVal();
  if (!laddad) return <Laddar />;
  if (!klar) return <KomIgang />;
  return <Inkopslista />;
}
