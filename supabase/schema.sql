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
