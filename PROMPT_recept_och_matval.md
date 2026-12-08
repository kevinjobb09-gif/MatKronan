# Prompt: Recept, matval och receptstilar i MatKronan (version 3)

## 1. Din uppgift
Du är utvecklare och produktansvarig för MatKronan (matkronan.se). Läs CLAUDE.md, GROWTH.md och TEAM.md först.

Skriv INTE kod nu. Ditt första svar ska vara:
1. En plan i små steg som kan publiceras ett i taget, i ordningen i avsnitt 7.
2. Vad varje steg kräver (receptbank, bilder, näringsdata, databas, UI), och om steget hör till testet på sajten (fas A) eller den riktiga appen (fas B).
3. Frågor till Kevin om sånt som är oklart.

Bygg ingenting förrän Kevin har skrivit "ja, bygg steg X". Inget publiceras på main utan Kevins "ja, publicera".

## 2. Mål
MatKronan ska vara en kock och planerare i fickan för den som bor själv. Kunden ska ha det enkelt: tydliga val, tydliga recept och en vecka som passar just hen. Testet får bli längre med fler frågor, eftersom fler detaljer ger bättre resultat. Det ska ändå kännas lätt (se 3.9).

## 3. Funktioner (Kevins beslut)

### 3.1 Alltid en person
Alla recept och mängder är för en person.

### 3.2 Måltider
- Standard är **lunch och middag alla 7 dagar**.
- Kunden kan **välja bort lunch vissa dagar**, eller **byta lunch mot frukost** de dagarna. Enkel frukost är till exempel kvarg med bär, macka med äggröra eller gröt.
- En vecka har **max 7 olika rätter**. Standard är **4 rätter**, och kunden kan ändra till 1–7.
- **Matlådor:** en rätt kan räcka till 1, 2 eller 3 måltider. Generatorn fördelar rätterna över veckans måltider och räknar ut mängder och inköpslista.

### 3.3 Tid
Kunden väljer två tider:
- **Aktiv tid** (tid man står och lagar): max 15, 30 eller 45 min, eller "spelar ingen roll".
- **Total tid** (med ugn och väntan): max 30 min, 1 timme, eller "spelar ingen roll".

Varje recept visar båda tiderna.

### 3.4 Matpreferenser som flerval
1. **Hur äter du?** (ett val): Allt möjligt (standard), Vegetariskt, Vegan, Pescetarian.
2. **Vad är viktigast?** (flera val): Proteinmaxxare, Billigast möjligt, Snabbt, Mättande, Mycket grönt.
3. **Allergier och undvik** (se 3.8).

Kombinationer ska fungera, till exempel Vegan och Proteinmaxxare eller Allt möjligt och Billigast möjligt.

### 3.5 Receptstil (flera val)
Klassiskt, Snabbt, Trendigt, Mealprep, Studenthack och Världens kök. Väljer man flera blir det en mix. Trendigt blandas in men tar inte över. Ett val styr hur mycket: "Lite trendigt" eller "Mycket trendigt".

**Trendiga rätter som ska med (Kevins val):**
1. Sötpotatis i airfryer med stekt nötfärs, sallad och valfri sås
2. Italienska köttbullar i tomatsås
3. Proteinbowl med tacofärs, ris, bönor och keso
4. Pizza på libabröd med mager ost och en proteinkälla (kalkon, tonfisk eller kycklingkebab). Till den en dipp: lätt bearnaise-crème fraiche, eller en sås på naturell kvarg och kryddor.
5. Kyckling i airfryer med ris
6. One-pot krämig kycklingpasta

**Fler att granska** (från artiklar om TikTok-trender, Kevin väljer): kesobröd-wrap, smash-tacos, ugnsbakad fetaostpasta, matig bönsallad, dumplinglasagne, gochujang-nudlar med ägg, krispig tofu i airfryer, smashad potatis med kyckling, "marry me"-kyckling, smörbönor i tomatsås med feta, rispappers-dumplings och proteinglass på banan och kvarg.

Alla recept skrivs själva. Ingen kreatörs text, bild eller video kopieras. Skriv ingredienser generiskt utan varumärken (till exempel "lätt bearnaise-crème fraiche", inte ett märkesnamn), så att det inte ser ut som ett samarbete.

### 3.6 Tydliga recept
Varje recept har:
- **Bild** (se 3.7).
- Ingredienser med mängd för en portion, och för matlådor om det valts.
- Numrerade steg med tid och temperatur, till exempel "Airfryer 200 °C i 18 min, vänd efter halva tiden".
- Aktiv tid och total tid, och vilken utrustning som behövs.
- **Näring per portion:** kcal, protein och kolhydrater.
  - Räknas fram från Livsmedelsverkets livsmedelsdatabas, och källan anges.
  - Märks "ungefärliga värden".
  - Visas för alla, men framhävs för den som har valt Proteinmaxxare.
- **Svårighet:** recept kan inte väljas bort efter svårighet. Svårare recept får en etikett under receptet: "Lite svårare recept".
- Knappen **"Byt recept"** under varje recept, som ger ett nytt som passar samma val.
- Förvaring, byten ("ingen airfryer? ugn 225 °C i 25 min") och allergener.

### 3.7 Bilder
- Varje recept ska ha en bild som visar exakt den rätten och inte är missvisande.
- Google och Pinterest får användas för att **hitta** bilder, men en bild får bara användas om den har en licens som tillåter det. Det gäller till exempel CC0, Unsplash- och Pexels-licensen, eller Creative Commons med namn på fotografen.
- Licensen kontrolleras på bildens **originalkälla**. För varje bild sparas länk, fotograf och licens.
- Det mesta på Pinterest och Google är upphovsrättsskyddat även om det inte står något. Om licensen inte går att hitta används inte bilden.
- Bästa alternativet är egna foton när Kevin provlagar.
- AI-bild bara i sista hand, med en liten text på bilden: "AI-genererad prototypbild. Din rätt kan se annorlunda ut."

### 3.8 Allergier (sparas, med samtycke)
**Recepten**
- Varje recept och ingrediens taggas med EU:s 14 allergener: gluten, kräftdjur, ägg, fisk, jordnötter, soja, mjölk, nötter, selleri, senap, sesam, sulfiter, lupin och blötdjur. Kevin kontrollerar taggarna.
- Recept med vald allergen visas aldrig. Byten föreslår bara varor utan den.
- Skriv aldrig "allergisäkert". Visa alltid: "Kontrollera alltid förpackningen. Innehåll och spår kan variera mellan märken och butiker."

**Spara allergier** (Kevin vill det för statistik). Allergier är hälsouppgifter enligt GDPR, så det kräver:
1. Ett **separat, frivilligt samtycke** som inte är förifyllt, till exempel: "Jag samtycker till att MatKronan sparar mina allergier för att anpassa recept och för statistik. Statistiken visas bara som sammanräknade siffror."
2. Att kunden kan skriva upp sig och använda testet **utan** att lämna allergier.
3. Att integritetssidan beskriver vad som sparas, varför, hur länge och hur man raderar det.
4. Att statistiken bara visas sammanräknad, aldrig per person (STATISTIK.md).
5. Att allergierna sparas i Supabase (EU), skrivs bara av servern och kan raderas.

Huvudchatten äger databasen och skriver SQL:en. Kevin godkänner texterna innan de publiceras.

### 3.9 Ett längre test som känns lätt
- Ett steg per skärm, med "Steg 3 av 9".
- Valfria frågor har "Hoppa över". "Tillbaka" behåller alla val.
- Ordning:
  1. Budget
  2. Hur äter du
  3. Vad är viktigast
  4. Allergier
  5. Receptstil
  6. Tid
  7. Utrustning
  8. Måltider (antal rätter, lunch eller frukost, matlådor)
  9. Butik

  Sist kommer resultatet.
- **Utrustning** (flera val): spis, ugn, varmluftsugn, airfryer, mikro och vattenkokare. Recept som kräver något man inte har visas med ett alternativ, eller inte alls.

### 3.10 Nya recept och byten
- Byt hela veckan, byt ett recept, och lås favoriter med ett hänglås.
- **Byta vara:** kunden väljer vilken vara som ska bytas. Förslagen har samma roll i maten och **ligger nära i pris**.
  - Prisdelen kräver riktiga priser med källa och datum, alltså fas B.
  - I testet visas förslag med samma roll och texten "Pris visas när MatKronan öppnar".

## 4. Receptbanken
- Börja med cirka 60 egna recept, så att varje vanlig kombination av kost, stil och allergi ger minst 5–7 rätter. Visa var det saknas recept.
- Varje recept har status **utkast**, **provlagat** eller **godkänt av Kevin**. Bara godkända recept visas.
- Ingredienserna kopplas till samma varulista som budgetmotorn (`lib/budget.ts`), och till Livsmedelsverkets data för näringen.
- Generatorn är vanlig kod med regler, inte AI. AI får hjälpa till att skriva receptutkast som Kevin granskar.

## 5. Regler som alltid gäller
- Inga påhittade siffror, omdömen eller löften (marknadsföringslagen). Inga priser utan källa och datum. Näringsvärden alltid med källa och "ungefärliga värden".
- Inga kedjelogotyper, produktbilder eller kopierade texter och bilder. Inget automatiskt hämtande från kedjornas sajter. Rör aldrig ICA:s data.
- `npm test` och `npm run build` ska gå igenom, och sidan ska kollas i 390 px bredd innan publicering.
- Svara Kevin på svenska, kort, och avsluta med numrerade steg.

## 6. Senare idéer (inte nu)
Laga-läge med ett steg i taget och timer, inköpslista som går att dela, veckans trend-recept, "töm kylen"-läge, restdag och betyg på recept.

## 7. Ordning (Kevins prioritet)
1. Flera matval, receptstil, allergier och utrustning i testet (ett steg per skärm).
2. Tydliga recept med mängder, steg, tider, näring, svårighetsetikett, bild och allergener. Börja med Kevins 6 trendiga rätter och exempelveckorna.
3. Måltidsval: antal rätter (standard 4, max 7), lunch eller frukost per dag, och matlådor.
4. "Byt recept", "Nya recept" och lås, med en större receptbank.
5. Spara allergier med eget samtycke, och statistik på dem.
6. Byta varor med prisförslag (fas B, kräver priser).
