"use client";

import { useEffect } from "react";
import type { Handelse } from "@/lib/besok";

// Cookiefri räkning. Inget sparas i webbläsaren. Källan (utm_*) läses från
// adressen när sidan laddas och följer bara med så länge sidan är öppen.
let kalla: { k?: string; m?: string; c?: string; r?: string } | null = null;
const skickade = new Set<string>();

function las() {
  if (kalla || typeof window === "undefined") return kalla ?? {};
  const p = new URLSearchParams(window.location.search);
  kalla = {
    k: p.get("utm_source") ?? undefined,
    m: p.get("utm_medium") ?? undefined,
    c: p.get("utm_campaign") ?? undefined,
    r: document.referrer || undefined,
  };
  return kalla;
}

/** Räknar en händelse en gång per sidvisning. "allergi" skickas med bara
 *  allergenen (v) – ingen källa eller hänvisning följer med. */
export function rakna(h: Handelse, varde?: string) {
  const nyckel = varde ? `${h}:${varde}` : h;
  if (typeof window === "undefined" || skickade.has(nyckel)) return;
  skickade.add(nyckel);
  try {
    const data = JSON.stringify(
      h === "allergi"
        ? { h, v: varde }
        : h === "visning"
          ? { h, ...las(), s: window.location.pathname } // landningssidan
          : { h, ...las() },
    );
    const blob = new Blob([data], { type: "application/json" });
    if (!navigator.sendBeacon?.("/api/besok", blob)) {
      fetch("/api/besok", { method: "POST", body: data, headers: { "Content-Type": "application/json" }, keepalive: true }).catch(() => {});
    }
  } catch {
    // Räkningen får aldrig störa sidan.
  }
}

/** Räknar sidvisningen. Ritar ingenting. */
export default function Matning() {
  useEffect(() => {
    rakna("visning");
  }, []);
  return null;
}
