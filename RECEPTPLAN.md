# Receptplan för MatKronan (svar på prompt version 3, 8 dec 2026)

Status: PLAN. Inget byggs förrän Kevin skrivit "ja, bygg steg X".
Inget publiceras på main utan "ja, publicera".

## Grundbygget (behövs för alla steg)
- **Receptbank i koden** (`lib/recept/`): ett recept = namn, kost, stil, tider,
  utrustning, ingredienser (vara-id + mängd per portion), steg, allergener,
  svårighet, status (utkast / provlagat / godkänt), bildkälla.
- **Varulista** (`lib/varor.ts`): samma vara-id som prislistan/budgetmotorn,
  med allergener, "roll" (protein, kolhydrat, grönsak, sås …), förpackningsstorlek
  och koppling till Livsmedelsverkets livsmedelsnummer.
- **Veckogeneratorn** (`lib/vecka.ts`): vanlig kod med regler, ingen AI.
  Filtrerar på val, blandar stilar, fördelar rätter på måltider, räknar ihop
  inköpslistan. Samma val + samma "slumpfrö" ger samma vecka (testbart).
- **Granskning**: Kevin godkänner recept via en förhandsvisning (Netlify
  branch deploy = egen länk som inte är matkronan.se). Bara status "godkänt"
  visas på sajten.

## Stegen (Kevins ordning). Alla utom steg 6 går i fas A (testet).

### Steg 1 – Nya frågor i testet, ett steg per skärm
- 9 skärmar + resultat, "Steg 3 av 9", Tillbaka (behåller val), Hoppa över.
- Hur äter du (ett val), Vad är viktigast (flerval), Allergier (filtrerar,
  sparas INTE i detta steg), Receptstil (flerval + lite/mycket trendigt),
  Tid (aktiv + total), Utrustning, Måltider (bara antal rätter i steg 1), Butik.
- Kräver: UI, ny varu-/receptmodell, uppdaterade exempelrecept med taggar.
- Databas: väntelistan sparar nya val (kosttyp, viktigast[], stil[]) –
  ny SQL (huvudchatten skriver). Allergier sparas inte.

### Steg 2 – Tydliga recept
- Mängder, numrerade steg med tid/temperatur, aktiv/total tid, utrustning,
  byte ("ingen airfryer?"), förvaring, allergener + varningstext,
  "Lite svårare recept"-etikett, näring per portion.
- Börja med Kevins 6 trendrätter + om­skrivna exempelveckor (~15 recept).
- Näring: Livsmedelsverkets livsmedelsdatabas (källa anges, "ungefärliga
  värden"). Licens/villkor kontrolleras innan data används.
- Bild: egna foton / licensierade (länk, fotograf, licens sparas) /
  "Bild kommer" / AI med märkning i sista hand.

### Steg 3 – Måltidsval
- Antal rätter 1–7 (standard 4), lunch/frukost/ingen lunch per dag,
  matlådor 1–3 måltider per rätt. Generatorn fördelar och skalar mängder.
- Enkla frukostar som egen liten receptgrupp.

### Steg 4 – Byt recept, Nya recept, lås favoriter, större receptbank
- Receptbanken växer till ~60. En "täckningsrapport" (test) visar vilka
  kombinationer som har färre än 5 recept.

### Steg 5 – Allergistatistik
- Se fråga 3 nedan (anonym räkning rekommenderas i stället för att spara
  hälsouppgifter per person).

### Steg 6 – Byta varor med prisförslag (fas B)
- Kräver riktiga priser med källa och datum. I testet visas bara förslag med
  samma roll + "Pris visas när MatKronan öppnar".

## Kevins beslut (9 dec 2026)
1. Matlådor: en rätt får räcka till 1–4 måltider (4 rätter x 4 = 16 ≥ 14).
2. Frukost räknas inte som en av de 1–7 rätterna; egen enkel frukostlista.
3. Allergier sparas ALDRIG per person. De filtrerar recept i testet och räknas
   anonymt i besöksräknaren (t.ex. händelse "allergi_gluten"), utan koppling
   till mejl eller person. Spara per person tidigast med UF-företag + policy.
4. Bilder: "Bild kommer" tills Kevins egna foton finns. Ingen AI-bild nu.
5. Kevin hinner inte provlaga. Recepten visas med etiketten
   "Receptet är inte provlagat än" tills de är provlagade. Kevin läser igenom
   via förhandsvisningen innan publicering.
6. Trendrätter: bara Kevins 6 (inte den extra listan).
7. "Billigast möjligt" ska INTE bygga på råvarutyp. Valet visas inte förrän
   riktiga priser finns (fas B).
8. Proteinmaxxare: minst 7 g protein per 100 kcal (≈ 28 % av energin från
   protein, strängare än EU:s 20 %-gräns för "proteinrik"). Recept under
   gränsen märks inte och väljs inte för proteinmaxxare.
9. Trendigt: lite = 1 av 4 rätter, mycket = hälften (avrundat uppåt).
