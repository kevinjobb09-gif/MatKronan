// Alla recept. Varje fil är en grupp. Bara status godkant/provlagat visas i
// produktion; i förhandsvisningen (branch deploy, lokalt) visas även utkast.
import type { Recept } from "./typer.ts";
import { TREND } from "./trend.ts";
import { KOTT } from "./kott.ts";
import { FISK } from "./fisk.ts";
import { VEGO } from "./vego.ts";
import { VEGAN } from "./vegan.ts";
import { FRUKOST } from "./frukost.ts";

export const ALLA_RECEPT: Recept[] = [...TREND, ...KOTT, ...FISK, ...VEGO, ...VEGAN, ...FRUKOST];
