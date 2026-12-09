// Varulistan: alla varor som recepten får använda.
// - lv = livsmedelsnummer i Livsmedelsverkets livsmedelsdatabas (näring per 100 g
//   hämtas med scripts/hamta-naring.mjs till lib/naringsdata.ts). null = försumbar
//   näring i de mängder vi använder (kryddor, salt).
// - allergener: EU:s 14 allergener + laktos. Kontrollera alltid förpackningen,
//   innehåll varierar mellan märken.
// - kost: vad varan "är" – receptets kost räknas fram från varorna.
// - byten: varor med samma roll som kan ersätta den här.

export const ALLERGENER = [
  { id: "gluten", namn: "Gluten" },
  { id: "kraftdjur", namn: "Kräftdjur (t.ex. räkor)" },
  { id: "agg", namn: "Ägg" },
  { id: "fisk", namn: "Fisk" },
  { id: "jordnotter", namn: "Jordnötter" },
  { id: "soja", namn: "Soja" },
  { id: "mjolk", namn: "Mjölkprotein" },
  { id: "laktos", namn: "Laktos" },
  { id: "notter", namn: "Nötter" },
  { id: "selleri", namn: "Selleri" },
  { id: "senap", namn: "Senap" },
  { id: "sesam", namn: "Sesam" },
  { id: "sulfiter", namn: "Sulfiter" },
  { id: "lupin", namn: "Lupin" },
  { id: "blotdjur", namn: "Blötdjur (t.ex. musslor)" },
] as const;
export type Allergen = (typeof ALLERGENER)[number]["id"];

export type VaruKost = "kott" | "fisk" | "vegetarisk" | "vegan";
export type Roll =
  | "protein"
  | "kolhydrat"
  | "gronsak"
  | "frukt"
  | "mejeri"
  | "sas"
  | "fett"
  | "krydda"
  | "ovrigt";

export type Vara = {
  id: string;
  namn: string;
  roll: Roll;
  kost: VaruKost;
  allergener: Allergen[];
  lv: number | null;
  /** Vikt i gram för 1 st (ägg, lök, tortilla …). */
  gPerSt?: number;
  /** Livsmedelsverkets värde gäller en annan form (t.ex. kokt). Multiplicera
   *  receptets vikt med detta tal innan näringen räknas (torkade linser x 2,5). */
  lvFaktor?: number;
  /** Gram per ml för vätskor/kryddor (standard 1). */
  gPerMl?: number;
  /** Vanlig förpackning i butik, för inköpslistan. gram = förpackningens vikt när
   *  "st" i recepten betyder något annat än förpackningen (1 klyfta vs 1 vitlök). */
  forp: { mangd: number; enhet: "g" | "ml" | "st"; text?: string; gram?: number };
  /** Skafferivara som ofta finns hemma (ris, olja, kryddor …). */
  basvara?: boolean;
  byten?: string[];
};

const v = (x: Vara) => x;

export const VAROR: Vara[] = [
  // ---------- Protein: kött ----------
  v({ id: "notfars", namn: "Nötfärs", roll: "protein", kost: "kott", allergener: [], lv: 951, forp: { mangd: 500, enhet: "g" }, byten: ["blandfars", "kycklingfars", "sojafars", "mykoproteinfars"] }),
  v({ id: "blandfars", namn: "Blandfärs", roll: "protein", kost: "kott", allergener: [], lv: 2492, forp: { mangd: 500, enhet: "g" }, byten: ["notfars", "kycklingfars", "sojafars"] }),
  v({ id: "kycklingfars", namn: "Kycklingfärs", roll: "protein", kost: "kott", allergener: [], lv: 1173, forp: { mangd: 500, enhet: "g" }, byten: ["notfars", "sojafars", "mykoproteinfars"] }),
  v({ id: "kycklingfile", namn: "Kycklingfilé", roll: "protein", kost: "kott", allergener: [], lv: 1173, forp: { mangd: 1000, enhet: "g", text: "fryst påse" }, byten: ["kycklinglar", "kalkonfile", "mykoproteinbitar", "tofu"] }),
  v({ id: "kycklinglar", namn: "Kycklinglårfilé", roll: "protein", kost: "kott", allergener: [], lv: 1174, forp: { mangd: 700, enhet: "g" }, byten: ["kycklingfile", "kalkonfile"] }),
  v({ id: "kalkonfile", namn: "Kalkonfilé", roll: "protein", kost: "kott", allergener: [], lv: 1162, forp: { mangd: 500, enhet: "g" }, byten: ["kycklingfile"] }),
  v({ id: "kalkonpalagg", namn: "Rökt kalkon (pålägg)", roll: "protein", kost: "kott", allergener: [], lv: 1191, forp: { mangd: 120, enhet: "g" }, byten: ["tonfisk", "kycklingkebab"] }),
  v({ id: "kycklingkebab", namn: "Kycklingkebab (fryst, skivad)", roll: "protein", kost: "kott", allergener: [], lv: 2056, forp: { mangd: 500, enhet: "g" }, byten: ["kalkonpalagg", "tonfisk"] }),
  v({ id: "bacon", namn: "Bacon", roll: "protein", kost: "kott", allergener: [], lv: 1524, forp: { mangd: 140, enhet: "g" } }),

  // ---------- Protein: fisk och skaldjur ----------
  v({ id: "tonfisk", namn: "Tonfisk i vatten", roll: "protein", kost: "fisk", allergener: ["fisk"], lv: 1278, forp: { mangd: 120, enhet: "g", text: "burk, avrunnen vikt" }, byten: ["kycklingfile", "kikartor"] }),
  v({ id: "lax", namn: "Laxfilé", roll: "protein", kost: "fisk", allergener: ["fisk"], lv: 6174, forp: { mangd: 500, enhet: "g", text: "fryst påse" }, byten: ["torsk"] }),
  v({ id: "torsk", namn: "Torskfilé", roll: "protein", kost: "fisk", allergener: ["fisk"], lv: 1246, forp: { mangd: 500, enhet: "g", text: "fryst påse" }, byten: ["lax"] }),
  v({ id: "rakor", namn: "Räkor (skalade, frysta)", roll: "protein", kost: "fisk", allergener: ["kraftdjur"], lv: 1395, forp: { mangd: 400, enhet: "g" }, byten: ["torsk", "kycklingfile"] }),

  // ---------- Protein: ägg, mejeri, vego ----------
  v({ id: "agg", namn: "Ägg", roll: "protein", kost: "vegetarisk", allergener: ["agg"], lv: 1225, gPerSt: 55, forp: { mangd: 12, enhet: "st" } }),
  v({ id: "tofu", namn: "Tofu (fast)", roll: "protein", kost: "vegan", allergener: ["soja"], lv: 905, forp: { mangd: 400, enhet: "g" }, byten: ["tempeh", "kikartor", "halloumi"] }),
  v({ id: "tempeh", namn: "Tempeh", roll: "protein", kost: "vegan", allergener: ["soja"], lv: 7027, forp: { mangd: 200, enhet: "g" }, byten: ["tofu"] }),
  v({ id: "sojafars", namn: "Sojafärs (fryst)", roll: "protein", kost: "vegan", allergener: ["soja"], lv: 2651, forp: { mangd: 1000, enhet: "g" }, byten: ["mykoproteinfars", "notfars", "linser"] }),
  v({ id: "mykoproteinfars", namn: "Mykoproteinfärs (vegetarisk, fryst)", roll: "protein", kost: "vegetarisk", allergener: ["agg"], lv: 538, forp: { mangd: 300, enhet: "g" }, byten: ["sojafars", "notfars"] }),
  v({ id: "mykoproteinbitar", namn: "Mykoproteinbitar (vegetariska, frysta)", roll: "protein", kost: "vegetarisk", allergener: ["agg"], lv: 538, forp: { mangd: 300, enhet: "g" }, byten: ["kycklingfile", "tofu"] }),
  v({ id: "halloumi", namn: "Halloumi", roll: "protein", kost: "vegetarisk", allergener: ["mjolk", "laktos"], lv: 100, forp: { mangd: 200, enhet: "g" }, byten: ["tofu", "fetaost"] }),
  v({ id: "keso", namn: "Keso / cottage cheese", roll: "mejeri", kost: "vegetarisk", allergener: ["mjolk", "laktos"], lv: 70, forp: { mangd: 250, enhet: "g" }, byten: ["kvarg"] }),
  v({ id: "kvarg", namn: "Kvarg naturell", roll: "mejeri", kost: "vegetarisk", allergener: ["mjolk", "laktos"], lv: 3243, forp: { mangd: 500, enhet: "g" }, byten: ["grekiskyoghurt", "keso"] }),
  v({ id: "grekiskyoghurt", namn: "Turkisk/grekisk yoghurt 10 %", roll: "mejeri", kost: "vegetarisk", allergener: ["mjolk", "laktos"], lv: 6113, forp: { mangd: 1000, enhet: "g" }, byten: ["kvarg", "yoghurt"] }),
  v({ id: "yoghurt", namn: "Yoghurt naturell", roll: "mejeri", kost: "vegetarisk", allergener: ["mjolk", "laktos"], lv: 124, gPerMl: 1.03, forp: { mangd: 1000, enhet: "g" }, byten: ["grekiskyoghurt", "sojayoghurt"] }),
  v({ id: "sojayoghurt", namn: "Sojayoghurt naturell", roll: "mejeri", kost: "vegan", allergener: ["soja"], lv: 907, forp: { mangd: 750, enhet: "g" }, byten: ["yoghurt"] }),

  // ---------- Baljväxter ----------
  v({ id: "linser", namn: "Röda linser (torkade)", roll: "protein", kost: "vegan", allergener: [], lv: 3822, lvFaktor: 2.5, forp: { mangd: 500, enhet: "g" }, byten: ["kikartor", "sojafars"] }),
  v({ id: "kikartor", namn: "Kikärtor (burk)", roll: "protein", kost: "vegan", allergener: [], lv: 3815, forp: { mangd: 230, enhet: "g", text: "burk, avrunnen vikt" }, byten: ["vitabonor", "svartabonor", "linser"] }),
  v({ id: "kidneybonor", namn: "Kidneybönor (burk)", roll: "protein", kost: "vegan", allergener: [], lv: 3816, forp: { mangd: 230, enhet: "g", text: "burk, avrunnen vikt" }, byten: ["svartabonor", "kikartor"] }),
  v({ id: "svartabonor", namn: "Svarta bönor (burk)", roll: "protein", kost: "vegan", allergener: [], lv: 3817, forp: { mangd: 230, enhet: "g", text: "burk, avrunnen vikt" }, byten: ["kidneybonor", "kikartor"] }),
  v({ id: "vitabonor", namn: "Vita bönor / smörbönor (burk)", roll: "protein", kost: "vegan", allergener: [], lv: 3761, forp: { mangd: 230, enhet: "g", text: "burk, avrunnen vikt" }, byten: ["kikartor"] }),

  // ---------- Kolhydrater ----------
  v({ id: "ris", namn: "Ris (långkornigt/jasmin)", roll: "kolhydrat", kost: "vegan", allergener: [], lv: 2481, forp: { mangd: 1000, enhet: "g" }, basvara: true, byten: ["bulgur", "quinoa", "pasta"] }),
  v({ id: "pasta", namn: "Pasta", roll: "kolhydrat", kost: "vegan", allergener: ["gluten"], lv: 845, forp: { mangd: 1000, enhet: "g" }, basvara: true, byten: ["glutenfripasta", "ris"] }),
  v({ id: "glutenfripasta", namn: "Pasta glutenfri", roll: "kolhydrat", kost: "vegan", allergener: [], lv: 2220, forp: { mangd: 500, enhet: "g" }, byten: ["pasta", "ris"] }),
  v({ id: "nudlar", namn: "Äggnudlar", roll: "kolhydrat", kost: "vegetarisk", allergener: ["gluten", "agg"], lv: 870, forp: { mangd: 250, enhet: "g" }, byten: ["risnudlar"] }),
  v({ id: "risnudlar", namn: "Risnudlar", roll: "kolhydrat", kost: "vegan", allergener: [], lv: 4447, forp: { mangd: 250, enhet: "g" }, byten: ["nudlar", "ris"] }),
  v({ id: "bulgur", namn: "Bulgur", roll: "kolhydrat", kost: "vegan", allergener: ["gluten"], lv: 829, forp: { mangd: 1000, enhet: "g" }, basvara: true, byten: ["ris", "couscous", "quinoa"] }),
  v({ id: "couscous", namn: "Couscous", roll: "kolhydrat", kost: "vegan", allergener: ["gluten"], lv: 831, forp: { mangd: 500, enhet: "g" }, basvara: true, byten: ["bulgur", "quinoa"] }),
  v({ id: "quinoa", namn: "Quinoa", roll: "kolhydrat", kost: "vegan", allergener: [], lv: 7025, forp: { mangd: 500, enhet: "g" }, byten: ["ris", "bulgur"] }),
  v({ id: "potatis", namn: "Potatis", roll: "kolhydrat", kost: "vegan", allergener: [], lv: 230, gPerSt: 100, forp: { mangd: 2000, enhet: "g" }, byten: ["sotpotatis"] }),
  v({ id: "sotpotatis", namn: "Sötpotatis", roll: "kolhydrat", kost: "vegan", allergener: [], lv: 3765, gPerSt: 300, forp: { mangd: 1, enhet: "st" }, byten: ["potatis"] }),
  v({ id: "tortilla", namn: "Tortillabröd", roll: "kolhydrat", kost: "vegan", allergener: ["gluten"], lv: 5974, gPerSt: 40, forp: { mangd: 8, enhet: "st" }, byten: ["glutenfritortilla", "libabrod"] }),
  v({ id: "glutenfritortilla", namn: "Tortillabröd glutenfritt", roll: "kolhydrat", kost: "vegan", allergener: [], lv: 6878, gPerSt: 40, forp: { mangd: 6, enhet: "st" }, byten: ["tortilla"] }),
  v({ id: "libabrod", namn: "Libabröd / mjukt tunnbröd", roll: "kolhydrat", kost: "vegetarisk", allergener: ["gluten", "mjolk", "laktos"], lv: 217, gPerSt: 60, forp: { mangd: 6, enhet: "st" }, byten: ["tortilla", "pitabrod"] }),
  v({ id: "pitabrod", namn: "Pitabröd", roll: "kolhydrat", kost: "vegan", allergener: ["gluten"], lv: 193, gPerSt: 70, forp: { mangd: 6, enhet: "st" }, byten: ["tortilla", "libabrod"] }),
  v({ id: "brod", namn: "Fullkornsbröd (skivat)", roll: "kolhydrat", kost: "vegan", allergener: ["gluten"], lv: 219, gPerSt: 40, forp: { mangd: 12, enhet: "st", text: "skivor" }, byten: ["knackebrod"] }),
  v({ id: "knackebrod", namn: "Knäckebröd", roll: "kolhydrat", kost: "vegan", allergener: ["gluten"], lv: 165, gPerSt: 12, forp: { mangd: 20, enhet: "st" }, byten: ["brod"] }),
  v({ id: "havregryn", namn: "Havregryn", roll: "kolhydrat", kost: "vegan", allergener: ["gluten"], lv: 702, forp: { mangd: 750, enhet: "g" }, basvara: true }),
  v({ id: "granola", namn: "Granola", roll: "kolhydrat", kost: "vegan", allergener: ["gluten", "notter"], lv: 6764, forp: { mangd: 500, enhet: "g" }, byten: ["havregryn"] }),
  v({ id: "vetemjol", namn: "Vetemjöl", roll: "ovrigt", kost: "vegan", allergener: ["gluten"], lv: 1941, gPerMl: 0.6, forp: { mangd: 2000, enhet: "g" }, basvara: true }),
  v({ id: "strobrod", namn: "Ströbröd", roll: "ovrigt", kost: "vegan", allergener: ["gluten"], lv: 188, gPerMl: 0.45, forp: { mangd: 400, enhet: "g" }, basvara: true }),

  // ---------- Grönsaker ----------
  v({ id: "gullok", namn: "Gul lök", roll: "gronsak", kost: "vegan", allergener: [], lv: 344, gPerSt: 100, forp: { mangd: 1000, enhet: "g" }, byten: ["rodlok"] }),
  v({ id: "rodlok", namn: "Rödlök", roll: "gronsak", kost: "vegan", allergener: [], lv: 4947, gPerSt: 80, forp: { mangd: 500, enhet: "g" }, byten: ["gullok"] }),
  v({ id: "vitlok", namn: "Vitlök", roll: "krydda", kost: "vegan", allergener: [], lv: 371, gPerSt: 5, forp: { mangd: 1, enhet: "st", text: "vitlök (ca 10 klyftor)", gram: 50 } }),
  v({ id: "morot", namn: "Morot", roll: "gronsak", kost: "vegan", allergener: [], lv: 289, gPerSt: 70, forp: { mangd: 1000, enhet: "g" }, byten: ["paprika", "zucchini"] }),
  v({ id: "broccoli", namn: "Broccoli (fryst)", roll: "gronsak", kost: "vegan", allergener: [], lv: 326, forp: { mangd: 750, enhet: "g" }, byten: ["blomkal", "gronabonor"] }),
  v({ id: "blomkal", namn: "Blomkål (fryst)", roll: "gronsak", kost: "vegan", allergener: [], lv: 323, forp: { mangd: 750, enhet: "g" }, byten: ["broccoli"] }),
  v({ id: "gronabonor", namn: "Gröna bönor (frysta)", roll: "gronsak", kost: "vegan", allergener: [], lv: 332, forp: { mangd: 500, enhet: "g" }, byten: ["broccoli", "sockerartor"] }),
  v({ id: "spenat", namn: "Spenat (fryst)", roll: "gronsak", kost: "vegan", allergener: [], lv: 361, forp: { mangd: 450, enhet: "g" }, byten: ["babyspenat", "gronkal"] }),
  v({ id: "babyspenat", namn: "Babyspenat", roll: "gronsak", kost: "vegan", allergener: [], lv: 4941, forp: { mangd: 65, enhet: "g" }, byten: ["spenat", "sallad"] }),
  v({ id: "gronkal", namn: "Grönkål (fryst)", roll: "gronsak", kost: "vegan", allergener: [], lv: 338, forp: { mangd: 450, enhet: "g" }, byten: ["spenat"] }),
  v({ id: "paprika", namn: "Paprika", roll: "gronsak", kost: "vegan", allergener: [], lv: 351, gPerSt: 150, forp: { mangd: 1, enhet: "st" }, byten: ["morot", "zucchini"] }),
  v({ id: "tomat", namn: "Tomat", roll: "gronsak", kost: "vegan", allergener: [], lv: 364, gPerSt: 100, forp: { mangd: 500, enhet: "g" }, byten: ["gurka", "paprika"] }),
  v({ id: "korsbarstomat", namn: "Körsbärstomater", roll: "gronsak", kost: "vegan", allergener: [], lv: 364, forp: { mangd: 250, enhet: "g" }, byten: ["tomat"] }),
  v({ id: "gurka", namn: "Gurka", roll: "gronsak", kost: "vegan", allergener: [], lv: 339, gPerSt: 300, forp: { mangd: 1, enhet: "st" }, byten: ["tomat", "paprika"] }),
  v({ id: "sallad", namn: "Isbergssallad", roll: "gronsak", kost: "vegan", allergener: [], lv: 340, gPerSt: 400, forp: { mangd: 1, enhet: "st" }, byten: ["babyspenat", "vitkal"] }),
  v({ id: "vitkal", namn: "Vitkål", roll: "gronsak", kost: "vegan", allergener: [], lv: 370, forp: { mangd: 1000, enhet: "g", text: "ca 1 kg, halv kålhuvud" }, byten: ["sallad", "rodkal"] }),
  v({ id: "rodkal", namn: "Rödkål", roll: "gronsak", kost: "vegan", allergener: [], lv: 355, forp: { mangd: 1000, enhet: "g" }, byten: ["vitkal"] }),
  v({ id: "zucchini", namn: "Zucchini (squash)", roll: "gronsak", kost: "vegan", allergener: [], lv: 362, gPerSt: 300, forp: { mangd: 1, enhet: "st" }, byten: ["paprika", "champinjoner"] }),
  v({ id: "champinjoner", namn: "Champinjoner", roll: "gronsak", kost: "vegan", allergener: [], lv: 333, forp: { mangd: 250, enhet: "g" }, byten: ["zucchini"] }),
  v({ id: "majs", namn: "Majs (fryst)", roll: "gronsak", kost: "vegan", allergener: [], lv: 347, forp: { mangd: 500, enhet: "g" }, byten: ["artor"] }),
  v({ id: "artor", namn: "Ärter och morötter (frysta)", roll: "gronsak", kost: "vegan", allergener: [], lv: 2775, forp: { mangd: 750, enhet: "g" }, byten: ["majs", "broccoli"] }),
  v({ id: "sockerartor", namn: "Sockerärtor", roll: "gronsak", kost: "vegan", allergener: [], lv: 359, forp: { mangd: 150, enhet: "g" }, byten: ["gronabonor"] }),
  v({ id: "wokgronsaker", namn: "Wokgrönsaker (frysta)", roll: "gronsak", kost: "vegan", allergener: [], lv: 425, forp: { mangd: 750, enhet: "g" }, byten: ["broccoli", "artor"] }),
  v({ id: "purjolok", namn: "Purjolök", roll: "gronsak", kost: "vegan", allergener: [], lv: 354, gPerSt: 200, forp: { mangd: 1, enhet: "st" }, byten: ["gullok"] }),
  v({ id: "avokado", namn: "Avokado", roll: "gronsak", kost: "vegan", allergener: [], lv: 320, gPerSt: 150, forp: { mangd: 1, enhet: "st" } }),
  v({ id: "ingefara", namn: "Ingefära (färsk)", roll: "krydda", kost: "vegan", allergener: [], lv: 2269, forp: { mangd: 100, enhet: "g", text: "bit" } }),
  v({ id: "chili", namn: "Chilifrukt", roll: "krydda", kost: "vegan", allergener: [], lv: 380, gPerSt: 10, forp: { mangd: 1, enhet: "st" } }),
  v({ id: "koriander", namn: "Koriander (kruka eller fryst)", roll: "krydda", kost: "vegan", allergener: [], lv: 7193, forp: { mangd: 1, enhet: "st", text: "kruka" }, byten: ["persilja"] }),
  v({ id: "basilika", namn: "Basilika (kruka)", roll: "krydda", kost: "vegan", allergener: [], lv: 379, forp: { mangd: 1, enhet: "st", text: "kruka" }, byten: ["persilja"] }),
  v({ id: "persilja", namn: "Persilja (kruka eller fryst)", roll: "krydda", kost: "vegan", allergener: [], lv: 352, forp: { mangd: 1, enhet: "st", text: "kruka" }, byten: ["basilika"] }),

  // ---------- Frukt och bär ----------
  v({ id: "banan", namn: "Banan", roll: "frukt", kost: "vegan", allergener: [], lv: 553, gPerSt: 120, forp: { mangd: 6, enhet: "st" }, byten: ["apple"] }),
  v({ id: "apple", namn: "Äpple", roll: "frukt", kost: "vegan", allergener: [], lv: 588, gPerSt: 150, forp: { mangd: 1000, enhet: "g" }, byten: ["banan"] }),
  v({ id: "bar", namn: "Bär (frysta, t.ex. blåbär)", roll: "frukt", kost: "vegan", allergener: [], lv: 556, forp: { mangd: 250, enhet: "g" }, byten: ["banan"] }),
  v({ id: "citron", namn: "Citron", roll: "frukt", kost: "vegan", allergener: [], lv: 645, gPerSt: 40, forp: { mangd: 1, enhet: "st" }, byten: ["lime"] }),
  v({ id: "lime", namn: "Lime", roll: "frukt", kost: "vegan", allergener: [], lv: 652, gPerSt: 30, forp: { mangd: 1, enhet: "st" }, byten: ["citron"] }),

  // ---------- Mejeri och ost ----------
  v({ id: "mjolk", namn: "Mjölk (mellan)", roll: "mejeri", kost: "vegetarisk", allergener: ["mjolk", "laktos"], lv: 150, gPerMl: 1.03, forp: { mangd: 1000, enhet: "ml" }, byten: ["havredryck", "sojadryck"] }),
  v({ id: "havredryck", namn: "Havredryck", roll: "mejeri", kost: "vegan", allergener: ["gluten"], lv: 700, forp: { mangd: 1000, enhet: "ml" }, byten: ["mjolk", "sojadryck"] }),
  v({ id: "sojadryck", namn: "Sojadryck", roll: "mejeri", kost: "vegan", allergener: ["soja"], lv: 6902, forp: { mangd: 1000, enhet: "ml" }, byten: ["havredryck", "mjolk"] }),
  v({ id: "matgradde", namn: "Matlagningsgrädde 15 %", roll: "mejeri", kost: "vegetarisk", allergener: ["mjolk", "laktos"], lv: 1717, forp: { mangd: 250, enhet: "ml" }, byten: ["havregradde", "kokosmjolk"] }),
  v({ id: "havregradde", namn: "Havrebaserad matlagningsgrädde", roll: "mejeri", kost: "vegan", allergener: ["gluten"], lv: 1712, forp: { mangd: 250, enhet: "ml" }, byten: ["matgradde", "kokosmjolk"] }),
  v({ id: "cremefraiche", namn: "Lätt crème fraiche", roll: "mejeri", kost: "vegetarisk", allergener: ["mjolk", "laktos"], lv: 2043, forp: { mangd: 200, enhet: "ml" }, byten: ["grekiskyoghurt", "kvarg"] }),
  v({ id: "bearnaisecreme", namn: "Lätt bearnaise-crème fraiche", roll: "sas", kost: "vegetarisk", allergener: ["mjolk", "laktos", "agg"], lv: 2228, forp: { mangd: 200, enhet: "ml" }, byten: ["cremefraiche", "kvarg"] }),
  v({ id: "gradfil", namn: "Gräddfil", roll: "mejeri", kost: "vegetarisk", allergener: ["mjolk", "laktos"], lv: 1713, forp: { mangd: 300, enhet: "ml" }, byten: ["cremefraiche", "grekiskyoghurt"] }),
  v({ id: "rivenost", namn: "Riven ost (mager)", roll: "mejeri", kost: "vegetarisk", allergener: ["mjolk"], lv: 95, gPerMl: 0.4, forp: { mangd: 150, enhet: "g" }, byten: ["mozzarella"] }),
  v({ id: "mozzarella", namn: "Mozzarella (light)", roll: "mejeri", kost: "vegetarisk", allergener: ["mjolk"], lv: 2255, forp: { mangd: 125, enhet: "g" }, byten: ["rivenost"] }),
  v({ id: "fetaost", namn: "Fetaost", roll: "mejeri", kost: "vegetarisk", allergener: ["mjolk"], lv: 94, forp: { mangd: 150, enhet: "g" }, byten: ["halloumi", "mozzarella"] }),
  v({ id: "parmesan", namn: "Parmesan / hårdost (riven)", roll: "mejeri", kost: "vegetarisk", allergener: ["mjolk"], lv: 7142, gPerMl: 0.4, forp: { mangd: 100, enhet: "g" }, byten: ["rivenost"] }),
  v({ id: "smor", namn: "Smör", roll: "fett", kost: "vegetarisk", allergener: ["mjolk"], lv: 29, gPerMl: 0.95, forp: { mangd: 500, enhet: "g" }, basvara: true, byten: ["olja"] }),

  // ---------- Burkar och såser ----------
  v({ id: "krossadetomater", namn: "Krossade tomater", roll: "sas", kost: "vegan", allergener: [], lv: 422, forp: { mangd: 400, enhet: "g", text: "burk/paket" } }),
  v({ id: "passerade", namn: "Passerade tomater", roll: "sas", kost: "vegan", allergener: [], lv: 422, forp: { mangd: 500, enhet: "g" } }),
  v({ id: "tomatpure", namn: "Tomatpuré", roll: "sas", kost: "vegan", allergener: [], lv: 410, forp: { mangd: 200, enhet: "g", text: "tub" }, basvara: true }),
  v({ id: "kokosmjolk", namn: "Kokosmjölk (lätt)", roll: "sas", kost: "vegan", allergener: [], lv: 1566, forp: { mangd: 400, enhet: "ml" }, byten: ["matgradde"] }),
  v({ id: "tacosas", namn: "Tacosås", roll: "sas", kost: "vegan", allergener: [], lv: 5916, forp: { mangd: 230, enhet: "g" } }),
  v({ id: "chilisas", namn: "Chilisås / stark chilipasta", roll: "sas", kost: "vegan", allergener: [], lv: 1968, forp: { mangd: 200, enhet: "ml" } }),
  v({ id: "sweetchili", namn: "Sweet chilisås", roll: "sas", kost: "vegan", allergener: [], lv: 2007, forp: { mangd: 250, enhet: "ml" } }),
  v({ id: "pesto", namn: "Pesto", roll: "sas", kost: "vegetarisk", allergener: ["mjolk", "notter"], lv: 2004, forp: { mangd: 190, enhet: "g" } }),
  v({ id: "jordnotssmor", namn: "Jordnötssmör", roll: "sas", kost: "vegan", allergener: ["jordnotter"], lv: 1559, forp: { mangd: 350, enhet: "g" } }),
  v({ id: "hummus", namn: "Hummus", roll: "sas", kost: "vegan", allergener: ["sesam"], lv: 3051, forp: { mangd: 200, enhet: "g" } }),
  v({ id: "majonnas", namn: "Majonnäs (lätt)", roll: "sas", kost: "vegetarisk", allergener: ["agg", "senap"], lv: 53, forp: { mangd: 300, enhet: "ml" } }),
  v({ id: "ketchup", namn: "Ketchup", roll: "sas", kost: "vegan", allergener: [], lv: 1969, forp: { mangd: 500, enhet: "g" }, basvara: true }),
  v({ id: "senap", namn: "Senap", roll: "sas", kost: "vegan", allergener: ["senap"], lv: 1972, forp: { mangd: 300, enhet: "g" }, basvara: true }),
  v({ id: "soja", namn: "Japansk soja", roll: "sas", kost: "vegan", allergener: ["soja", "gluten"], lv: 909, forp: { mangd: 150, enhet: "ml" }, basvara: true }),
  v({ id: "honung", namn: "Honung", roll: "sas", kost: "vegetarisk", allergener: [], lv: 1896, gPerMl: 1.4, forp: { mangd: 350, enhet: "g" }, basvara: true }),
  v({ id: "buljong", namn: "Buljong (tärning eller fond)", roll: "krydda", kost: "vegan", allergener: ["selleri"], lv: null, gPerSt: 10, forp: { mangd: 12, enhet: "st", text: "tärningar" }, basvara: true }),
  v({ id: "vinager", namn: "Vinäger (ättika/äppelcider)", roll: "krydda", kost: "vegan", allergener: ["sulfiter"], lv: null, forp: { mangd: 500, enhet: "ml" }, basvara: true }),

  // ---------- Fett, nötter, frön ----------
  v({ id: "olja", namn: "Rapsolja/olivolja", roll: "fett", kost: "vegan", allergener: [], lv: 2189, gPerMl: 0.92, forp: { mangd: 1000, enhet: "ml" }, basvara: true }),
  v({ id: "sesamfro", namn: "Sesamfrö", roll: "ovrigt", kost: "vegan", allergener: ["sesam"], lv: 1573, gPerMl: 0.6, forp: { mangd: 100, enhet: "g" } }),
  v({ id: "jordnotter", namn: "Jordnötter (rostade)", roll: "ovrigt", kost: "vegan", allergener: ["jordnotter"], lv: 1561, forp: { mangd: 200, enhet: "g" } }),
  v({ id: "cashew", namn: "Cashewnötter", roll: "ovrigt", kost: "vegan", allergener: ["notter"], lv: 1557, forp: { mangd: 200, enhet: "g" } }),
  v({ id: "chiafro", namn: "Chiafrön", roll: "ovrigt", kost: "vegan", allergener: [], lv: 6157, gPerMl: 0.65, forp: { mangd: 200, enhet: "g" } }),
  v({ id: "kakao", namn: "Kakao (osötad)", roll: "ovrigt", kost: "vegan", allergener: [], lv: 1886, gPerMl: 0.45, forp: { mangd: 200, enhet: "g" }, basvara: true }),

  // ---------- Kryddor (försumbar näring) ----------
  v({ id: "salt", namn: "Salt", roll: "krydda", kost: "vegan", allergener: [], lv: null, forp: { mangd: 1, enhet: "st" }, basvara: true }),
  v({ id: "peppar", namn: "Svartpeppar", roll: "krydda", kost: "vegan", allergener: [], lv: null, forp: { mangd: 1, enhet: "st" }, basvara: true }),
  v({ id: "paprikapulver", namn: "Paprikapulver (rökt eller vanligt)", roll: "krydda", kost: "vegan", allergener: [], lv: null, forp: { mangd: 1, enhet: "st" }, basvara: true }),
  v({ id: "tacokrydda", namn: "Tacokrydda", roll: "krydda", kost: "vegan", allergener: [], lv: null, forp: { mangd: 1, enhet: "st", text: "påse" } }),
  v({ id: "curry", namn: "Currypulver", roll: "krydda", kost: "vegan", allergener: [], lv: null, forp: { mangd: 1, enhet: "st" }, basvara: true }),
  v({ id: "spiskummin", namn: "Spiskummin", roll: "krydda", kost: "vegan", allergener: [], lv: null, forp: { mangd: 1, enhet: "st" }, basvara: true }),
  v({ id: "oregano", namn: "Oregano / italiensk örtkrydda", roll: "krydda", kost: "vegan", allergener: [], lv: null, forp: { mangd: 1, enhet: "st" }, basvara: true }),
  v({ id: "chiliflakes", namn: "Chiliflakes", roll: "krydda", kost: "vegan", allergener: [], lv: null, forp: { mangd: 1, enhet: "st" }, basvara: true }),
  v({ id: "kanel", namn: "Kanel", roll: "krydda", kost: "vegan", allergener: [], lv: null, forp: { mangd: 1, enhet: "st" }, basvara: true }),
  v({ id: "vitlokspulver", namn: "Vitlökspulver", roll: "krydda", kost: "vegan", allergener: [], lv: null, forp: { mangd: 1, enhet: "st" }, basvara: true }),
  v({ id: "garam", namn: "Garam masala", roll: "krydda", kost: "vegan", allergener: [], lv: null, forp: { mangd: 1, enhet: "st" }, basvara: true }),
  v({ id: "socker", namn: "Socker", roll: "krydda", kost: "vegan", allergener: [], lv: null, forp: { mangd: 1000, enhet: "g" }, basvara: true }),
  v({ id: "majsstarkelse", namn: "Majsstärkelse/maizena", roll: "ovrigt", kost: "vegan", allergener: [], lv: 1945, gPerMl: 0.55, forp: { mangd: 400, enhet: "g" }, basvara: true }),
];

export const VARA: Record<string, Vara> = Object.fromEntries(VAROR.map((x) => [x.id, x]));
