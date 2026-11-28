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
