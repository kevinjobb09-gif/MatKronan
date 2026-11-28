# MatKronan

Matbudgeten som börjar med dina pengar. Just nu: en sida med väntelista
(Next.js + Supabase, publiceras på Netlify).

## Köra på din dator (PowerShell)

PowerShell blockerar `npm.ps1`, så skriv `npm.cmd` istället för `npm`.

```powershell
npm.cmd install
copy .env.example .env.local   # fyll i värdena
npm.cmd run dev                # öppna http://localhost:3000
npm.cmd test                   # testar budgetuträkningen och formuläret
```

## Sätta upp Supabase (en gång)

1. Skapa ett projekt på supabase.com. Välj region **EU** (t.ex. Stockholm eller Frankfurt).
2. SQL Editor → New query → klistra in `supabase/schema.sql` → Run.
3. Project Settings → API: kopiera **Project URL** och **service_role**-nyckeln.

## Publicera på Netlify

1. Add new site → Import from GitHub → välj `MatKronan`.
2. Site configuration → Environment variables: lägg in
   `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` och `NEXT_PUBLIC_CONTACT_EMAIL`.
3. Deploy. Testa att skriva upp dig och kolla att raden syns i Supabase
   (Table Editor → waitlist).

## Regler

- `service_role`-nyckeln är hemlig: bara i `.env.local` och Netlify, aldrig i git.
- AI:n räknar aldrig priser eller budget. Det gör koden i `lib/budget.ts`.
- Inga påhittade siffror eller löften i texterna (marknadsföringslagen).
