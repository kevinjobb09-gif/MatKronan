# MatKronan – statistik (statistikchattens anteckningar)

Status 9 dec 2026: LIVE (main = bb7f2bc): räknaren, anmälan i testet, dela-knappen och anonym allergiräkning. OBS: från 9 dec betyder `exempelvecka` "nådde resultatet i nya testet (steg 9)", före 9 dec "valde matval". Jämför inte veckorna rakt av. Veckorapport: supabase/veckorapport.sql.

## Mätning (egen räknare i Supabase)
- Ingen cookie, ingen localStorage/sessionStorage, ingen IP sparas, inget id per person.
- Varje sidvisning och några händelser skickas till `/api/besok` och sparas som en rad
  i tabellen `besok` (Supabase, EU): dag, händelse, källa (utm_source), medium, kampanj,
  hänvisande domän (bara domänen, t.ex. `l.instagram.com`) och mobil/dator.
- Händelser: `visning`, `test_start` (första valet i testet), `exempelvecka`, `anmalan_test`, `anmalan_lista`, `dela`
  (matval gjort).
- Källan sparas INTE på väntelista-raden, så mejl och källa kopplas aldrig ihop.
- Rapport: sammanräknade siffror per vecka och källa. Inga mejladresser.

## Veckans siffror (läses av varje söndag)
| Siffra | Hur | Tumregel (justeras efter vecka 1–2) |
|---|---|---|
| Besök | `visning` per vecka | Ska växa med antalet videor |
| Startar testet | `test_start` / `visning` | Under 30 %: toppen av sidan lockar inte |
| Når exempelveckan | `exempelvecka` / `test_start` | Under 50 %: testet är för krångligt |
| Skriver upp sig | `anmalan` / `visning` | Under 2 %: problem. 5 % eller mer: bra |
| Bästa kanalen | `anmalan` per källa | Gör mer av den som ger flest anmälningar |
| Söktrafik (när Search Console är kopplat) | Klick och visningar i Google Search Console, plus vilka sökord som ger klick | Följ trenden vecka för vecka |

Tumreglerna är våra egna startgränser, inte branschfakta. Under ca 100 besök
från en källa: dra inga slutsatser om den källan.

## Länkar per kanal
Små bokstäver, inga mellanslag. Samma länk varje gång i samma kanal.

| Kanal | Länk |
|---|---|
| TikTok-bio | https://matkronan.se/?utm_source=tiktok&utm_medium=bio |
| Instagram-bio | https://matkronan.se/?utm_source=instagram&utm_medium=bio |
| Instagram-story (länkdekal) | https://matkronan.se/?utm_source=instagram&utm_medium=story&utm_campaign=NAMN |
| Snapchat / DM till kompisar | https://matkronan.se/?utm_source=snapchat&utm_medium=dm |
| Dela-knapp på sajten (om den byggs) | https://matkronan.se/?utm_source=delning |
| Affisch / QR-kod i skolan | https://matkronan.se/?utm_source=affisch&utm_medium=qr |

`utm_campaign` = videons/storyns namn, t.ex. `video-a`, `vegan-2000`.
Biolänken kan bara vara en, så per video går bara att mäta i stories, DM och kommentarsvar.

## Allergier (live 9 dec, byggt av huvudchatten, granskat av statistikchatten)
- Händelse `allergi` + ny kolumn `varde` i `besok`. Check-lista = receptbankens id:n
  (EU:s 14 + laktos): gluten, kraftdjur, agg, fisk, jordnotter, soja, mjolk, notter,
  selleri, senap, sesam, sulfiter, lupin, blotdjur, laktos.
- På allergi-rader sparas BARA dag + varde (källa, medium, kampanj, hänvisning, enhet,
  timme = null). Max en gång per allergen och sidvisning, när man går vidare i steget.
- Rapporten visar en allergen först vid minst 5 under perioden, annars "färre än 5".
- Anropas från components/steg/Allergier.tsx via `rakna('allergi', varde)`.
  Integritetssidan får en mening om det.

## Flera sidor (huvudchattens fa8ecc6, inte publicerat 10 dec)
- `visning` räknas en gång per hel sidladdning (Matning i layout), inte per flik man klickar på.
  Det motsvarar ungefär ett besök.
- `exempelvecka` = når /vecka från testet.
- Förslag som väntar på Kevin: kolumnen `sida` (landningssida, bara sökvägen) på `visning`,
  så att vi ser vilka recept- och guidesidor Google skickar folk till.
