# MatKronan – projektkontext

Kevins tjänst (gymnasieelev, svara på svenska, förklara kort, avsluta med
numrerade steg). Bakgrund och beslut: IDEER.md i repot JARVIS
(kevinjobb09-gif/JARVIS) och prisrapporten "Matpriser från svenska kedjor".

- Målgrupp: nyflyttade studenter och ensamboende med liten budget.
- Fas nu: landningssida med väntelista (A). Själva tjänsten (B) byggs sen.
- Next.js (app router) + Supabase + Netlify. Kevins PowerShell: `npm.cmd`.
- Budgetmotorn (`lib/budget.ts`) är vanlig kod; AI:n räknar aldrig priser.
- Priser: inga officiella API:er. Hämta ALDRIG automatiskt från kedjornas
  sajter utan tillstånd, kopiera aldrig produktbilder/texter, rör aldrig ICA.
- GDPR: samtycke för väntelistan, data i EU, bara servern (service_role)
  skriver till `waitlist` (RLS på, inga policies).
- Inga påhittade siffror, omdömen eller löften (marknadsföringslagen).
- Fri handling: Kevin väljer själv; förslag = 15 % av budgeten, avrundat till
  50 kr, 100–800 kr. Basvaror vecka 1 (vecka 1 = 1/3 av matbudgeten) eller jämnt.

## Läge (30 nov 2026)
- Sajten är uppe på Netlify, väntelistan sparar i Supabase (projekt `matkronan`, EU).
  Medborgarhjälpens Supabase-projekt pausades för att få plats (gratisgränsen 2 projekt).
- Domänen matkronan.se köpt hos Strato ("Endast domännamn"), live via Netlify DNS (nsone-namnservrar;
  DNS-poster ändras i Netlify, inte Strato). http/www skickas till https://matkronan.se.
- Ikon: nr 2 (M med gul krona) i app/icon.png, favicon.ico, apple-icon.png, opengraph-image.png.
- Prislista: Google Sheets "MatKronan – prislista basvaror" (56 basvaror x 5 kedjor,
  delvis från Open Prices/ODbL – källan måste anges om priserna visas).
- 30 nov skickade Kevin mejl från kevinjobb09@gmail.com till Lidl, ICA (press@ica.se),
  Coop, Willys och Hemköp och frågade om standardpriser / lov att använda webbpriser.
  Inga svar än. Utan skriftligt ja: ingen automatisk prishämtning.
- Kontaktadress: hej.matkronan@gmail.com (NEXT_PUBLIC_CONTACT_EMAIL i Netlify). Mejlen till kedjorna
  gick från kevinjobb09@gmail.com, så deras svar kommer dit.
- Priser om kedjorna säger nej: egen prisdatabas från kvitton/butiksbesök, Open Prices (ODbL)
  och användarrapporter; visa alltid källa + datum, aldrig hämtat från kedjornas sajter.
