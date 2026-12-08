# Prompt: Recept, matval och receptstilar i MatKronan (version 2)

Version 2, 8 dec 2026. Uppdaterad med Kevins svar. Klistras in i huvudchatten "Matkronan" när Kevin har svarat på följdfrågorna och skrivit "ja, planera".

## 1. Din uppgift
Du är utvecklare och produktansvarig för MatKronan (matkronan.se). Läs CLAUDE.md, GROWTH.md och TEAM.md först.

Skriv INTE kod i det här steget. Ditt första svar ska vara:
1. En plan i små steg som kan publiceras ett i taget, i den ordning som står i avsnitt 6.
2. För varje steg: vad det kräver (receptbank, bilder, databas, UI) och vad som hör till testet på sajten (fas A) eller den riktiga appen (fas B).
3. Frågor till Kevin om sånt som fortfarande är oklart.

Bygg ingenting förrän Kevin har skrivit "ja, bygg steg X". Inget publiceras på main utan Kevins "ja, publicera".

## 2. Mål
MatKronan ska vara en kock och planerare i fickan för den som bor själv. Kunden ska ha det enkelt: tydliga val, tydliga recept och en vecka som passar just hen. Testet på sajten får gärna bli längre, eftersom fler detaljer ger bättre resultat. Det ska ändå kännas snabbt (se 3.8).

## 3. Funktioner (Kevins beslut)

### 3.1 Alltid en person
Alla recept och mängder är för en person. Det finns inget val för fler personer.

### 3.2 Tid: kunden bestämmer
Dela upp tiden i två delar så att valet blir rättvist:
- **Aktiv tid**, alltså tid man står och hackar och steker. Val: max 15, 30 eller 45 min, eller "spelar ingen roll".
- **Total tid**, där ugn och väntan räknas in. Val: max 30 min, 1 timme, eller "spelar ingen roll".

En gryta som står i ugnen i en timme men bara tar 10 minuter att förbereda ska alltså passa den som vill ha lite aktiv tid. Varje recept visar båda tiderna.

### 3.3 Måltider: lunch och middag, matlådor valfritt
- Veckan planeras för **lunch och middag**.
- **Frukost är ett tillval** och avstängt som standard ("Lägg till enkel frukost"). Exempel på frukost: kvarg med bär, macka med äggröra eller havregrynsgröt.
- **Matlådor är valfria.** Har kunden valt matlådor kan en rätt räcka till 1, 2 eller 3 måltider, och kunden väljer själv hur många gånger hen vill äta samma rätt.
- Det ska gå att välja till exempel "3 olika rätter fördelade på hela veckan", lika väl som "en ny rätt varje dag". Generatorn räknar ut mängderna och inköpslistan efter det.

### 3.4 Matpreferenser som flerval
1. **Hur äter du?** (ett val): Allt möjligt (standard), Vegetariskt, Vegan, Pescetarian.
2. **Vad är viktigast?** (flera val): Proteinmaxxare, Billigast möjligt, Snabbt, Mättande, Mycket grönt.
3. **Allergier och undvik** (flera val, se 3.7).

Kombinationer ska fungera. Vegan och Proteinmaxxare ger tofu, tempeh, sojafärs, linser, kikärtor, edamame och proteinpasta. Allt möjligt och Billigast möjligt ger ägg, färs, kyckling, baljväxter, ris och frysta grönsaker.

### 3.5 Receptstil (flera val)
Klassiskt, Snabbt, Trendigt, Mealprep, Studenthack och Världens kök.

Väljer kunden flera stilar blir det en mix. Trendigt ska blandas in och inte ta över helt. Ett val styr hur mycket: "Lite trendigt" eller "Mycket trendigt".

**Startlista med 20 trendiga rätter.** De är hämtade från artiklar om virala TikTok-trender 2025–2026. Kevin stryker och lägger till efter vad han ser i TikTok-appen. Alla recept skrivs själva, och ingen kreatörs text, bild eller video kopieras.
1. Sötpotatis i airfryer med stekt nötfärs, vitlökssås och sallad
2. Proteinbowl med tacokryddad färs, ris, bönor, keso och chili/honung
3. Kesobröd (flatbröd av keso och ägg) som wrap
4. Smash-tacos (färs pressad mot tortillan i stekpannan)
5. Ugnsbakad fetaostpasta med körsbärstomater
6. Matig bönsallad (mealprep som håller flera dagar)
7. Dumplinglasagne (frysta dumplings i form med tomatsås och ost)
8. Kycklingspett med vitlök och parmesan i airfryer
9. Italienska köttbullar i tomatsås i ugn
10. Gochujang-nudlar med ägg
11. Krispig vitkål i ugn eller airfryer (kålbiffar)
12. Ägg-wrap (ägget blir själva "tortillan")
13. Krispig tofu i airfryer med soja och sötning
14. Smashad potatis med kyckling och sås
15. One-pot-pasta (allt i en kastrull)
16. Krämig kyckling med soltorkade tomater ("marry me"-kyckling)
17. Smörbönor i tomatsås med fetaost
18. Tortillapizza i airfryer
19. Rispappers-dumplings med färs eller tofu
20. Proteinglass med fryst banan och kvarg (efterrätt eller mellanmål)

### 3.6 Tydliga recept med bild
Varje recept har:
- **Bild som visar exakt den rätten.** Bilden får aldrig vara missvisande. Ordning för var bilden kommer ifrån:
  1. **Egna foton.** Kevin provlagar och granskar ändå recepten, så han fotar samtidigt. Det är bäst för både trovärdighet och upphovsrätt.
  2. **Bilder med fri licens**, till exempel Unsplash eller Pexels. Används bara om bilden verkligen visar samma rätt, och licens och fotograf sparas.
  3. **AI-bild som sista utväg**, märkt "AI-genererad bild".

  Bilder får aldrig tas från Google, matsajter, kedjor eller TikTok.
- Ingredienser med mängd för en portion, och för matlådor om det valts.
- Numrerade steg med tid och temperatur, till exempel "Airfryer 200 °C i 18 min, vänd efter halva tiden".
- Aktiv tid och total tid, svårighet, utrustning (spis, ugn, airfryer, mikro).
- Förvaring ("håller 3 dagar i kylen och går att frysa") och byten ("ingen airfryer? ugn 225 °C i 25 min").
- Allergener tydligt markerade (se 3.7).

### 3.7 Allergier: det som krävs
**Recepten**
- Varje recept och ingrediens taggas med EU:s 14 allergener: gluten, kräftdjur, ägg, fisk, jordnötter, soja, mjölk/laktos, nötter, selleri, senap, sesam, sulfiter, lupin och blötdjur.
- Kevin kontrollerar taggarna när han granskar receptet.
- Väljer kunden en allergi visas inga recept som innehåller den. Byten föreslår bara varor utan den.

**Ärlig text**
- Skriv aldrig "allergisäkert".
- Visa alltid texten "Kontrollera alltid förpackningen. Innehåll och spår kan variera mellan märken och butiker."

**GDPR** (allergier räknas som hälsouppgifter)
- **I testet** används allergivalen bara i webbläsaren för att filtrera recept. De sparas inte och skickas inte till väntelistan.
- Ska allergier sparas senare (i appen) krävs:
  - ett separat och uttryckligt samtycke för just allergier
  - att integritetssidan uppdateras
  - att uppgifterna går att radera
  - att de bara används för att välja recept

  Kevin godkänner det först.

### 3.8 Ett längre test som ändå känns lätt
- Ett steg per skärm, med en förloppsindikator ("Steg 3 av 7").
- Valfria frågor har knappen "Hoppa över".
- "Tillbaka" och "Ändra" fungerar utan att man tappar sina val.
- Förslag på ordning: budget, hur äter du, vad är viktigast, allergier/undvik, receptstil, tid, matlådor/frukost, butik, och sist resultatet.

### 3.9 Knappen "Nya recept" och byten
- Byt hela veckan, byt ett recept ("Byt det här"), och lås favoriter med ett hänglås.
- **Byta vara:** kunden väljer själv vilken vara som ska bytas. Förslagen har samma roll i maten (protein mot protein) och **ligger nära i pris**.
  - Prisdelen kräver riktiga priser med källa och datum, alltså fas B.
  - I testet visas förslag med samma roll och texten "Pris visas när MatKronan öppnar".
- Inköpslistan och recepten uppdateras direkt.

## 4. Receptbanken
- Börja med cirka 60 egna recept, så att alla kombinationer av kost, stil och allergier ger minst 5–7 rätter. Räkna ut täckningen och visa var det saknas recept.
- Varje recept har status **utkast**, **provlagat** eller **godkänt av Kevin**. Bara godkända recept visas på sajten.
- Ingredienserna kopplas till samma varulista som budgetmotorn (`lib/budget.ts`).
- Generatorn är vanlig kod med regler, inte AI. AI får hjälpa till att skriva receptutkast som Kevin granskar.

## 5. Regler som alltid gäller
- Inga påhittade siffror, omdömen eller löften (marknadsföringslagen). Inga priser utan källa och datum.
- Inga kedjelogotyper, produktbilder eller kopierade texter och bilder. Inget automatiskt hämtande från kedjornas sajter. Rör aldrig ICA:s data.
- Inga näringspåståenden utan källa. Visas protein per portion ska det räknas fram från Livsmedelsverkets livsmedelsdatabas, och källan ska anges.
- `npm test` och `npm run build` ska gå igenom, och sidan ska kollas i 390 px bredd innan publicering.
- Svara Kevin på svenska, kort, och avsluta med numrerade steg.

## 6. Ordning (Kevins prioritet)
1. **Flera matval samtidigt och receptstil** i testet, inklusive allergier som bara filtrerar i webbläsaren.
2. **Tydliga recept**: mängder, steg, båda tiderna, allergener och bild. Börja med recept för exempelveckorna.
3. **Det längre testet** med ett steg per skärm, tidsval, matlådor och frukost som tillval.
4. **"Nya recept", lås och byt recept** med en större receptbank.
5. **Byta varor med prisförslag** (fas B, kräver priser).
