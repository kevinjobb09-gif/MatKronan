# Prompt: Recept, matval och receptstilar i MatKronan

*Utkast 7 dec 2026. Klistras in i huvudchatten "Matkronan" först när Kevin har svarat på frågorna längst ner och sagt "ja, planera".*

---

## 1. Din uppgift

Du är utvecklare och produktansvarig för MatKronan (matkronan.se). Läs CLAUDE.md, GROWTH.md och TEAM.md först.

Du ska **inte skriva kod i det här steget**. Ditt första svar ska vara:

1. En plan som delar upp idéerna nedan i små steg som kan publiceras ett i taget.
2. För varje steg: vad det kräver (receptbank, databas, UI) och vad som kan ligga kvar som exempel i testet (fas A) och vad som hör till den riktiga appen (fas B).
3. Frågor till Kevin om sånt som är oklart.

Bygg ingenting förrän Kevin har sagt "ja, bygg steg X". Inget publiceras på main utan Kevins "ja, publicera".

## 2. Bakgrund och mål

I dag visar testet "Testa MatKronan" tre val: budget, ett matval (Vardaglig, Vegan eller Proteinmaxxare) och butik. Sedan visas en exempelvecka med inköpslista och fem recept. Recepten har bara en kort rad om hur man gör.

Kevin vill att MatKronan ska kännas som en riktig kock och planerare i fickan. Recepten ska gå att laga utan att man redan kan laga mat. Man ska kunna styra vad man äter. Utbudet ska vara så stort att det passar alla, från den som vill ha billig husmanskost till den som vill laga det som är trendigt på TikTok.

**Mål:** fler som gör hela testet och skriver upp sig, och att de som skriver upp sig känner att "det här är byggt för mig".

## 3. Funktionerna (utvecklade från Kevins idéer)

### 3.1 Tydliga recept med tillagning

Varje recept ska ha:
- **Ingredienser med mängd** för en portion, och hur mycket som blir över till en matlåda.
- **Numrerade steg** med tid och temperatur, till exempel "Airfryer 200 °C i 18 min, vänd efter halva tiden".
- **Total tid och svårighet** (lätt, medel).
- **Utrustning** som behövs: spis, ugn, airfryer, mikro eller vattenkokare.
- **Rester och förvaring**, till exempel "håller 3 dagar i kylen och går att frysa".
- **Byten**, till exempel "ingen airfryer? ugn 225 °C i 25 min" eller "byt nötfärs mot sojafärs".
- En rad om **varför receptet är billigt**, till exempel att det använder samma lök och samma burk tomater som receptet dagen innan.

Recepten skrivs själva. Kopiera inga recepttexter eller bilder från kedjor, matsajter eller TikTok-kreatörer. Formatet och idén får inspireras av trender. Inga näringspåståenden ("nyttig", "bantning") utan underlag. Proteinmängd per portion får bara visas om den räknas fram från en källa och källan anges.

### 3.2 Knappen "Nya recept"

- **Byt hela veckan:** ny uppsättning recept som passar samma budget, matval och stil.
- **Byt ett recept:** varje recept har en knapp "Byt det här".
- **Lås favoriter:** ett hänglås på recept man vill behålla när man byter resten.
- Inköpslistan uppdateras direkt när recepten byts.
- Motorn försöker välja recept som delar ingredienser, så att man inte köper en hel kruka koriander för en enda rätt (mindre svinn och lägre kostnad).

### 3.3 Välja, byta och ta bort varor

- **Vill ha med:** användaren väljer varor som ska finnas i veckan (till exempel tofu, ägg, kyckling). Recepten väljs runt dem.
- **Vill inte ha:** varor man inte tål eller inte gillar (till exempel svamp, koriander, laktos). De försvinner ur alla recept.
- **Byt ut vara:** på inköpslistan har varje vara en knapp "Byt" som visar alternativ med samma roll i maten. Ett protein byts mot ett protein, en kolhydrat mot en kolhydrat. Exempel: nötfärs blir sojafärs, kycklingfärs eller linser.
- **Har hemma:** bocka för det du redan har, så räknas det bort från listan. Det kopplar till "kommer ihåg vad du har hemma" i den riktiga appen.

### 3.4 Matpreferenser som flerval

Byt dagens tre kort mot tre grupper:

1. **Hur äter du?** (ett val): Allt möjligt, Vegetariskt, Vegan, Pescetarian (fisk men inte kött).
2. **Vad är viktigast?** (flera val): Proteinmaxxare, Billigast möjligt, Snabbt, Mättande, Mycket grönt.
3. **Undvik** (flera val, valfritt): laktos, gluten, nötter, fläsk, fisk, starkt.

Kombinationer ska fungera:
- Vegan och Proteinmaxxare ger tofu, tempeh, sojafärs, linser, kikärtor, edamame och proteinpasta.
- Allt möjligt och Billigast möjligt ger ägg, färs, kyckling, baljväxter, ris och frysta grönsaker.

"Allt möjligt" är standardvalet för den som inte vill välja.

### 3.5 Receptstil: "Vilken typ av recept vill du ha?"

Stilarna (flera val):
- **Klassiskt / vardag:** husmanskost och sånt alla känner igen, som korv stroganoff, pasta bolognese och fiskpinnar med potatismos.
- **Snabbt:** max 20 minuter.
- **Trendigt:** format som är populära just nu, till exempel airfryer-rätter, proteinbowls, "smash"-tacos, cottage cheese-recept, gochujang-nudlar och wraps.
- **Mealprep:** laga en gång och få 3–4 matlådor.
- **Världens kök:** indiskt, mexikanskt, asiatiskt, mellanöstern.
- **Studenthack:** så få ingredienser som möjligt, en kastrull, nästan ingen disk.

**Blandning:** användaren väljer flera stilar och får en mix, inte bara trendigt. Ett reglage eller val kan styra fördelningen, till exempel "Mest trendigt" som ger 3 trendiga och 2 vardag, eller "Lite trendigt" som ger 1 trendigt och 4 vardag.

**Kevins exempel:** Proteinmaxxare med Trendigt ska kunna ge *sötpotatis i airfryer med stekt nötfärs, en enkel sås (till exempel yoghurt eller kvarg med vitlök) och sallad*.

**Hur trender hålls aktuella:** en lista med trendiga *format* som uppdateras för hand, till exempel en gång i månaden, och som growth-chatten kan föreslå. Recepten skrivs själva. Inga kreatörers namn eller videor används utan tillstånd.

### 3.6 Köket du har

En fråga om utrustning: bara spis, ugn, airfryer, mikro. Recept som kräver något man inte har visas inte, eller visas med ett alternativ.

### 3.7 Portioner och matlådor

- Hur många äter du för? 1 eller 2 personer.
- Vill du ha matlåda till lunch? Ja eller nej. Recepten skalas och inköpslistan räknas om.

## 4. Receptbanken (förslag)

- Börja med **cirka 50–60 egna recept**, taggade med kost, stil, tid, utrustning, svårighet, huvudprotein och vilka basvaror de använder.
- Ingredienserna kopplas till samma varulista som budgetmotorn (`lib/budget.ts`), så att pris kan läggas på senare (källa och datum, inga hämtade kedjepriser).
- Motorn som väljer recept ska vara vanlig kod med tydliga regler, precis som budgetmotorn. AI får gärna hjälpa till att *skriva* recept som Kevin granskar, men AI:n väljer inte recept och räknar inte priser i tjänsten.
- Varje recept ska granskas av en människa (Kevin eller någon han litar på) innan det visas.

## 5. Föreslagen ordning (ändras efter Kevins svar)

1. **Steg 1 (fas A, liten):** tydligare recept med mängd och steg i exempelveckan, och flerval av matpreferens. Ger bättre videor direkt.
2. **Steg 2 (fas A):** frågan om receptstil, och knappen "Nya recept" som växlar mellan några färdiga exempelveckor.
3. **Steg 3 (fas B):** byt, ta bort och lägg till varor, "har hemma", utrustning och portioner, med riktig receptbank och receptmotor.
4. **Steg 4 (fas B):** priser per recept och vecka (källa och datum), favoriter och historik.

## 6. Regler som alltid gäller

- Inga påhittade siffror, omdömen eller löften (marknadsföringslagen). Exempelveckan visar inga priser utan källa och datum.
- Inga kedjelogotyper, produktbilder eller kopierade texter. Inget automatiskt hämtande från kedjornas sajter. Rör aldrig ICA:s data.
- GDPR: nya val som sparas i väntelistan kräver att samtyckestexten och integritetssidan uppdateras. Allergier räknas som känsliga uppgifter, så spara dem inte utan särskild anledning. Säg till Kevin först.
- `npm test` och `npm run build` ska gå igenom, och sidan ska kollas i 390 px bredd innan publicering.
- Svara Kevin på svenska, kort, och avsluta med numrerade steg.

---

## Frågor till Kevin (svara på så många du vill)

**Recept**
1. Ska recepten vara för **en person**, eller ska man kunna välja 1–2 personer direkt?
2. Hur lång får en vanlig vardagsrätt vara? Max **20, 30 eller 45 minuter**?
3. Ska alla middagar ge **matlåda** dagen efter, eller bara några?
4. Vill du ha **bilder** på recepten? Vi kan inte ta bilder från nätet. Alternativen är egna foton, AI-bilder märkta som AI, eller inga bilder.

**Matval och stil**

5. Vilka **stilar** är viktigast för dig: Klassiskt, Snabbt, Trendigt, Mealprep, Världens kök eller Studenthack? Ska någon bort eller läggas till?
6. Ska det finnas ett val som **"Billigast möjligt"**, även om maten blir enklare?
7. Ska **frukost och lunch** vara med, eller bara middag plus en enkel frukost som i dag?
8. Finns det trendiga rätter du själv vill ha med, utöver sötpotatisen med nötfärs? Skriv gärna 3–5 stycken.

**Varor**

9. När man byter en vara: ska **budgeten** kunna gå upp, eller ska MatKronan bara föreslå byten som håller budgeten?
10. Ska allergier finnas som val (till exempel nötter eller gluten)? Då behöver vi vara extra noga med GDPR och med att recepten verkligen saknar det.

**Testet kontra appen**

11. Vad är viktigast att få **in i testet först**, alltså det som syns i videor och på sajten? Mitt förslag är tydligare recept och flerval av matpreferens.
12. Ska testet bli **längre** (fler frågor) eller hållas på max 3–4 snabba val så att fler gör klart det?
13. Vem ska **granska recepten** innan de publiceras? Du själv, någon i familjen, en kompis som lagar mycket mat?

---

## Fler förslag i samma anda

- **"Töm kylen"-läge:** skriv vad du har hemma, så föreslår MatKronan recept som använder det först. Det passar ihop med bäst före-funktionen.
- **Restdag:** en dag i veckan är planerad för rester, så att inget slängs.
- **Startpaket för nyinflyttade:** en engångslista med kryddor och basvaror man behöver första månaden, uppdelad i "måste" och "bra att ha".
- **Köp i butiksordning:** inköpslistan sorteras efter avdelning (frukt och grönt, kyl, frys, torrvaror).
- **Kompisläge:** två kompisar som bor nära varandra delar storpack och lagar mealprep ihop. Det kan vara bra för korridorboende.
- **Betyg på recept:** tummen upp eller ner efter varje rätt, så blir nästa vecka mer din smak.
- **Säsong:** billigare råvaror vid rätt tid på året, till exempel kål och rotfrukter på vintern.
- **Pris per portion** när riktiga priser finns (med källa och datum), plus hur mycket som är kvar av veckans budget efter varje recept.

*(Growth-chatten kan göra en video per funktion när den är byggd: "Jag är vegan och proteinmaxxare, vad får jag?", "Trendiga recept på 2 500 kr i månaden", "Töm kylen-utmaningen".)*
