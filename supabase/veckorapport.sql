-- Veckorapport (statistikchatten). Kör i Supabase: SQL Editor -> New query -> Run.
-- Visar bara sammanräknade siffror, inga mejladresser. Senaste 4 veckorna.
select
  date_trunc('week', dag)::date as vecka,
  coalesce(kalla, case when hanvisning is null then 'direkt/okänd' else 'via ' || hanvisning end) as kalla,
  count(*) filter (where handelse = 'visning')        as besok,
  count(*) filter (where handelse = 'test_start')     as startar_testet,
  count(*) filter (where handelse = 'exempelvecka')   as exempelvecka,
  count(*) filter (where handelse in ('anmalan_test','anmalan_lista')) as anmalningar,
  count(*) filter (where handelse = 'anmalan_test')   as varav_i_testet,
  count(*) filter (where handelse = 'dela')           as delningar,
  round(100.0 * count(*) filter (where handelse in ('anmalan_test','anmalan_lista'))
        / nullif(count(*) filter (where handelse = 'visning'), 0), 1) as procent_anmalda
from public.besok
where dag >= current_date - 28
group by 1, 2
order by 1 desc, besok desc;

-- Väntelistan per vecka och matval (ingen mejladress visas):
-- select date_trunc('week', created_at)::date as vecka, coalesce(kost,'-') as kost, count(*)
-- from public.waitlist group by 1, 2 order by 1 desc, 3 desc;
