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
  timme smallint not null default extract(hour from now() at time zone 'Europe/Stockholm')::smallint,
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
