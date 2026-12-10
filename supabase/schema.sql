-- Kör i Supabase: SQL Editor -> New query -> klistra in -> Run.
create table if not exists public.waitlist (
  id bigint generated always as identity primary key,
  email text not null unique,
  kedja text,
  profil text,
  manadsbudget integer,
  samtycke_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

-- Ingen får läsa eller skriva via den publika nyckeln.
-- Bara servern (service_role) kan lägga till rader.
alter table public.waitlist enable row level security;

-- Ge servern (service_role) rätt att lägga till rader. Nya Supabase-projekt
-- ger inte alltid den här rättigheten automatiskt.
grant usage on schema public to service_role;
grant select, insert on public.waitlist to service_role;

-- 5 dec 2026: matvalet från testet (Vardaglig / Vegan / Proteinmaxxare).
alter table public.waitlist add column if not exists kost text;

-- 6 dec 2026: cookiefri besöksstatistik (statistikchatten). Ingen IP, inget id
-- per person, ingen koppling till waitlist. Bara servern (service_role) skriver.
create table if not exists public.besok (
  id bigint generated always as identity primary key,
  dag date not null default (now() at time zone 'Europe/Stockholm')::date,
  timme smallint default extract(hour from now() at time zone 'Europe/Stockholm')::smallint,
  handelse text not null check (handelse in
    ('visning','test_start','exempelvecka','anmalan_test','anmalan_lista','dela')),
  kalla text check (char_length(kalla) <= 40),
  medium text check (char_length(medium) <= 40),
  kampanj text check (char_length(kampanj) <= 40),
  hanvisning text check (char_length(hanvisning) <= 100),
  enhet text check (enhet in ('mobil','dator'))
);
alter table public.besok enable row level security;
grant select, insert on public.besok to service_role;
create index if not exists besok_dag on public.besok (dag);

-- 9 dec 2026: nya testet (receptplanen).
-- 1) Väntelistan sparar ätstil, vad som är viktigast, receptstil och antal rätter.
--    Allergier sparas ALDRIG på väntelistan.
alter table public.waitlist add column if not exists ata text;
alter table public.waitlist add column if not exists viktigast text[];
alter table public.waitlist add column if not exists stil text[];
alter table public.waitlist add column if not exists antal_ratter smallint;

-- 2) Anonym allergiräkning: händelsen 'allergi' + kolumnen varde. Raderna har
--    bara dag + allergen (timme, källa, enhet osv. är tomma). Visas bara när
--    minst 5 har valt samma allergen.
alter table public.besok add column if not exists varde text;
alter table public.besok alter column timme drop not null;
alter table public.besok drop constraint if exists besok_handelse_check;
alter table public.besok add constraint besok_handelse_check check (handelse in
  ('visning','test_start','exempelvecka','anmalan_test','anmalan_lista','dela','allergi'));
alter table public.besok drop constraint if exists besok_varde_check;
alter table public.besok add constraint besok_varde_check check (
  (handelse = 'allergi' and varde in ('gluten','kraftdjur','agg','fisk','jordnotter','soja','mjolk',
     'laktos','notter','selleri','senap','sesam','sulfiter','lupin','blotdjur')
   and kalla is null and medium is null and kampanj is null and hanvisning is null
   and enhet is null and timme is null)
  or (handelse <> 'allergi' and varde is null));

-- 10 dec 2026: nyhetsbrevet (eget, frivilligt samtycke). Tidpunkten då man sa ja.
alter table public.waitlist add column if not exists nyhetsbrev_at timestamptz;

-- 10 dec 2026 (statistikchatten): landningssidan. Bara sökvägen (t.ex. /recept/x),
-- utan frågor, och bara på 'visning'. Allergirader har alltid sida = null.
alter table public.besok add column if not exists sida text;
alter table public.besok drop constraint if exists besok_sida_check;
alter table public.besok add constraint besok_sida_check check (
  sida is null or (handelse = 'visning' and char_length(sida) <= 100 and sida like '/%'));
