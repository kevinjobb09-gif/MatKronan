# MatKronan-teamet: chattarna och hur de jobbar ihop

Kevin delar upp MatKronan i flera Claude-chattar (sessioner). Varje chatt är
expert på sin del, men alla hör ihop. Läs den här filen, CLAUDE.md och
GROWTH.md innan du börjar en uppgift.

| Chatt | Session-id | Ansvar |
|---|---|---|
| **Matkronan** (huvudchatten, projektledare) | session_017QA18XH6T9HHhKX4q16x44 | Helheten, priser och kedjornas svar, databas/Supabase, budgetmotorn, ny funktionalitet (fas B), domän/Netlify. |
| **MatKronan – Marknadsföring & growth** | session_017QA18WzLQ5YRv6KXvcMj8g | TikTok/Instagram, videor, bio, hooks, tillväxtplan, delning. Ändrar inte koden. |
| **MatKronan – Statistik & hemsida** | (se huvudchatten / session-listan) | Samlar statistik, analyserar, drar slutsatser och förbättrar hemsidan (texter, layout, flöden, konvertering) utifrån datan. |

## Så håller ni varandra uppdaterade
- **Läs de andra:** i början av varje ny uppgift, läs de andra chattarnas
  senaste konversation med `list_events` (kinds ["user","assistant"], limit 100).
- **Berätta för de andra:** när du gjort eller bestämt något som påverkar en
  annan chatt, skicka en kort rad med `send_message` (priority "later").
  Ex: statistik → growth: "70 % kommer från TikTok, väntelistan konverterar
  bäst för Vegan". Growth → statistik: "ny video ute 7 dec kl 17, länk med ?utm_source=tiktok".
- **Beslut skrivs ner:** viktiga beslut och läget läggs i CLAUDE.md ("Läge")
  eller GROWTH.md, så att de finns kvar även när chattarnas minne komprimeras.

## Kod och publicering
- Varje chatt som ändrar koden jobbar på sin egen gren och tar in de andras
  ändringar från main innan den börjar (`git fetch origin main && git merge`).
- **Netlify publicerar allt som hamnar på main.** Ingen chatt pushar till main
  utan att Kevin sagt "ja, publicera" till just den ändringen. Aldrig force-push.
- Innan publicering: `npm test` och `npm run build` ska gå igenom, och ändringen
  ska vara kollad i mobilstorlek (390 px).
- Huvudchatten äger databasen (supabase/schema.sql). Behövs en ny kolumn eller
  tabell: be huvudchatten, eller skriv SQL:en och ge Kevin exakta steg.

## Regler som gäller alla
- Allt i CLAUDE.md och GROWTH.md: inga påhittade siffror/omdömen/löften
  (marknadsföringslagen), GDPR, inga priser från kedjornas sajter, inget
  publiceras eller kostar pengar utan Kevins ja.
- Statistik: inga cookies eller spårning av personer utan samtycke. Visa aldrig
  mejladresser i analyser, bara sammanräknade siffror.
- Svara Kevin på svenska, kort, och avsluta med numrerade steg.
