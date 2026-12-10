"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useVal } from "./Val";

// Flikmeny: i botten på mobilen (tummen når), högst upp på datorn.
const FLIKAR = [
  { href: "/", ikon: "🏠", text: "Hem" },
  { href: "/vecka", ikon: "📅", text: "Veckan" },
  { href: "/recept", ikon: "📖", text: "Recept" },
  { href: "/handla", ikon: "🛒", text: "Handla" },
  { href: "/community", ikon: "👥", text: "Community" },
] as const;

export default function Nav() {
  const path = usePathname();
  const { laddad, klar, vecka, bockat } = useVal();
  const kvar = laddad && klar ? vecka.inkop.varor.filter((r) => !bockat.includes(r.vara.id)).length : 0;
  const aktiv = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(href + "/") || (href === "/vecka" && path === "/testa"));

  return (
    <nav className="flikmeny" aria-label="Huvudmeny">
      <Link href="/" className="flikmeny-logo">
        Mat<span>Kronan</span>
      </Link>
      <ul>
        {FLIKAR.map((f) => (
          <li key={f.href}>
            <Link href={f.href} aria-current={aktiv(f.href) ? "page" : undefined}>
              <span className="flik-ikon" aria-hidden="true">
                {f.ikon}
                {f.href === "/handla" && kvar > 0 && <span className="bricka">{kvar}</span>}
              </span>
              <span className="flik-text">{f.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
