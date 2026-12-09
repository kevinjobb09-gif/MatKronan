// Skriver ut alla recept med näring, kost och allergener, och alla fel.
// Kör: node --experimental-strip-types scripts/receptrapport.ts [filnamn]
import { ALLA_RECEPT } from "../lib/recept/index.ts";
import { kontrollera, rad } from "../lib/recept/kontroll.ts";

const filter = process.argv[2];
let fel = 0;
const ids = new Set<string>();
for (const r of ALLA_RECEPT) {
  if (ids.has(r.id)) { console.log(`FEL: dubbelt id ${r.id}`); fel++; }
  ids.add(r.id);
  for (const e of kontrollera(r)) { console.log("FEL:", e); fel++; }
}
const rader = ALLA_RECEPT.filter((r) => !filter || r.id.includes(filter) || r.stil.includes(filter as never)).map((r) => {
  try { return rad(r); } catch { return { id: r.id, kost: "?" }; }
});
console.table(rader);
console.log(`${ALLA_RECEPT.length} recept, ${fel} fel`);
