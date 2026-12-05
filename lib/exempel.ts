// Exempelveckor på landningssidan. Inga priser (de finns inte än) och inga
// näringspåståenden. Mängder för en person i en vecka. Recepten är egna.

export type Recept = { namn: string; anvander: string[]; gor: string };
export type Exempelvecka = { profil: string; lista: string[]; recept: Recept[] };

export const BASVAROR = "ris, pasta, olja, salt, peppar, buljong och soja";

export const EXEMPEL: Exempelvecka[] = [
  {
    profil: "Vardaglig",
    lista: [
      "Blandfärs 500 g",
      "Ägg 12 st",
      "Gul lök 3 st",
      "Vitlök 1 st",
      "Krossade tomater 2 pkt",
      "Morötter 1 kg",
      "Fryst broccoli 1 påse",
      "Matlagningsgrädde 1 pkt",
      "Riven ost 1 påse",
      "Tortillabröd 1 pkt",
      "Tacokrydda 1 påse",
      "Havregryn 1 pkt",
      "Mjölk 1,5 l",
      "Bananer 6 st",
    ],
    recept: [
      {
        namn: "Pasta bolognese (räcker 2 dagar)",
        anvander: ["halva färsen", "lök", "vitlök", "krossade tomater", "pasta"],
        gor: "Stek färs och hackad lök. Häll i krossade tomater och vitlök, låt puttra 15 min. Ät med pasta och spara hälften till lunchlådan.",
      },
      {
        namn: "Tacowraps",
        anvander: ["andra halvan av färsen", "tacokrydda", "tortillabröd", "riven morot", "ost"],
        gor: "Stek färsen med tacokrydda och lite vatten. Rulla in i bröd med riven morot och ost.",
      },
      {
        namn: "Krämig broccolipasta",
        anvander: ["broccoli", "grädde", "ost", "vitlök", "pasta"],
        gor: "Koka pasta, lägg i broccolin sista 3 minuterna. Häll av, rör ner grädde, ost och vitlök.",
      },
      {
        namn: "Stekt ris med ägg",
        anvander: ["ris", "ägg", "morot", "broccoli", "soja"],
        gor: "Koka ris (gärna dagen innan). Stek morot och broccoli, lägg i riset, knäck i 2 ägg och rör om. Smaka av med soja.",
      },
      {
        namn: "Frukost: gröt med banan",
        anvander: ["havregryn", "mjölk", "banan"],
        gor: "Koka havregryn med mjölk eller vatten i 3 minuter. Skiva banan över.",
      },
    ],
  },
  {
    profil: "Vegan",
    lista: [
      "Röda linser 500 g",
      "Kikärtor 2 burkar",
      "Tofu 2 pkt",
      "Krossade tomater 2 pkt",
      "Kokosmjölk 1 burk",
      "Gul lök 3 st",
      "Vitlök 1 st",
      "Morötter 1 kg",
      "Fryst spenat 1 påse",
      "Fryst broccoli 1 påse",
      "Currypulver 1 påse",
      "Tortillabröd 1 pkt",
      "Havregryn 1 pkt",
      "Havredryck 1 l",
      "Bananer 6 st",
    ],
    recept: [
      {
        namn: "Linsgryta med kokos (räcker 2 dagar)",
        anvander: ["röda linser", "kokosmjölk", "krossade tomater", "lök", "curry", "ris"],
        gor: "Fräs lök och curry. Lägg i linser, kokosmjölk, en pkt krossade tomater och lite vatten. Koka 15 min. Ät med ris.",
      },
      {
        namn: "Tofuwok",
        anvander: ["tofu", "broccoli", "morot", "soja", "ris"],
        gor: "Tärna och stek tofun gyllene. Lägg i broccoli och strimlad morot, smaka av med soja. Ät med ris.",
      },
      {
        namn: "Kikärtscurry med spenat",
        anvander: ["kikärtor", "spenat", "krossade tomater", "lök", "vitlök", "curry"],
        gor: "Fräs lök, vitlök och curry. Lägg i kikärtor, tomater och spenat, koka 10 min.",
      },
      {
        namn: "Wraps med rostade kikärtor",
        anvander: ["kikärtor", "tortillabröd", "riven morot", "tofu"],
        gor: "Stek kikärtor och tofubitar med olja och salt tills de är krispiga. Rulla in i bröd med riven morot.",
      },
      {
        namn: "Frukost: gröt med banan",
        anvander: ["havregryn", "havredryck", "banan"],
        gor: "Koka havregryn med havredryck eller vatten i 3 minuter. Skiva banan över.",
      },
    ],
  },
  {
    profil: "Proteinmaxxare",
    lista: [
      "Kycklingfilé, fryst 1 kg",
      "Ägg 15 st",
      "Kvarg 2 pkt",
      "Keso 2 pkt",
      "Tonfisk i vatten 3 burkar",
      "Kidneybönor 2 burkar",
      "Krossade tomater 2 pkt",
      "Gul lök 3 st",
      "Fryst broccoli 2 påsar",
      "Havregryn 1 pkt",
      "Mjölk 1,5 l",
      "Bananer 6 st",
    ],
    recept: [
      {
        namn: "Kyckling, ris och broccoli (2 dagar)",
        anvander: ["halva kycklingen", "broccoli", "ris"],
        gor: "Stek kycklingen genomstekt, krydda med salt och peppar. Ät med ris och broccoli. Packa hälften som lunchlåda.",
      },
      {
        namn: "Kycklingchili med bönor",
        anvander: ["resten av kycklingen", "kidneybönor", "krossade tomater", "lök"],
        gor: "Stek tärnad kyckling och lök. Lägg i bönor och tomater, koka 15 min. Ät med ris.",
      },
      {
        namn: "Tonfiskpasta",
        anvander: ["tonfisk", "krossade tomater", "lök", "pasta"],
        gor: "Fräs lök, häll i tomater och låt koka 10 min. Rör ner tonfisken och ät med pasta.",
      },
      {
        namn: "Äggröra med keso",
        anvander: ["ägg", "keso"],
        gor: "Vispa 3 ägg med en klick keso, rör långsamt i pannan på medelvärme.",
      },
      {
        namn: "Mellis: kvarg med havre och banan",
        anvander: ["kvarg", "havregryn", "banan"],
        gor: "Rör ihop kvarg med en näve havregryn och skivad banan.",
      },
    ],
  },
];
