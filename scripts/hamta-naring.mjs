// Hämtar näringsvärden från Livsmedelsverkets livsmedelsdatabas (öppet API)
// för alla livsmedelsnummer i lib/varor.ts och skriver lib/naringsdata.ts.
// Kör: node scripts/hamta-naring.mjs
import { readFileSync, writeFileSync } from "node:fs";

const kalla = readFileSync(new URL("../lib/varor.ts", import.meta.url), "utf8");
const nummer = [...new Set([...kalla.matchAll(/lv: (\d+)/g)].map((m) => Number(m[1])))].sort((a, b) => a - b);
const API = "https://dataportal.livsmedelsverket.se/livsmedel/api/v1/livsmedel";
const KODER = { ENERC: "kcal", PROT: "protein", CHO: "kolhydrater", FAT: "fett", FIBT: "fiber" };

async function hamta(url) {
  for (let forsok = 1; ; forsok++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (e) {
      if (forsok >= 5) throw e;
      await new Promise((r) => setTimeout(r, 1000 * forsok));
    }
  }
}

const ut = {};
let version = "";
for (const n of nummer) {
  const info = await hamta(`${API}/${n}?sprak=1`);
  const rader = await hamta(`${API}/${n}/naringsvarden?sprak=1`);
  const rad = { namn: info.namn };
  for (const r of rader) {
    const nyckel = KODER[r.euroFIRkod];
    if (!nyckel) continue;
    if (r.euroFIRkod === "ENERC" && r.enhet !== "kcal") continue;
    rad[nyckel] = Math.round(r.varde * 10) / 10;
  }
  ut[n] = rad;
  if (info.version > version) version = info.version;
  process.stdout.write(".");
}
const fil = `// GENERERAD av scripts/hamta-naring.mjs – ändra inte för hand.
// Källa: Livsmedelsverkets livsmedelsdatabas (dataportal.livsmedelsverket.se),
// hämtad ${new Date().toISOString().slice(0, 10)}. Värden per 100 g ätlig del.
export const NARINGSKALLA = "Livsmedelsverkets livsmedelsdatabas, hämtad ${new Date().toISOString().slice(0, 10)}";
export type Naring = { namn: string; kcal: number; protein: number; kolhydrater: number; fett: number; fiber: number };
export const NARINGSDATA: Record<number, Naring> = ${JSON.stringify(ut, null, 2)};
`;
writeFileSync(new URL("../lib/naringsdata.ts", import.meta.url), fil);
console.log(`\n${nummer.length} livsmedel`);
