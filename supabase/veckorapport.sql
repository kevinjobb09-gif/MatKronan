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
where dag >= current_date - 28 and handelse <> 'allergi'
group by 1, 2
order by 1 desc, besok desc;

-- Väntelistan per vecka och matval (ingen mejladress visas):
-- select date_trunc('week', created_at)::date as vecka, coalesce(kost,'-') as kost, count(*)
-- from public.waitlist group by 1, 2 order by 1 desc, 3 desc;

-- Allergier i testet, senaste 4 veckorna. Visas bara när minst 5 har valt samma.
-- select case when count(*) >= 5 then varde else 'färre än 5' end as allergi,
--        case when count(*) >= 5 then count(*) end as antal
-- from public.besok where handelse = 'allergi' and dag >= current_date - 28
-- group by varde order by 2 desc nulls last;

-- Nyhetsbrev (när kolumnen nyhetsbrev_at finns): antal per vecka, inga mejladresser.
-- select date_trunc('week', nyhetsbrev_at)::date as vecka, count(*) as nya_nyhetsbrev
-- from public.waitlist where nyhetsbrev_at is not null group by 1 order by 1 desc;

-- Landningssidor, senaste 4 veckorna: var besökarna kommer in, per källa.
-- select coalesce(sida, '(okänd)') as landningssida,
--        coalesce(kalla, case when hanvisning is null then 'direkt/okänd' else 'via ' || hanvisning end) as kalla,
--        count(*) as besok
-- from public.besok where handelse = 'visning' and dag >= current_date - 28
-- group by 1, 2 order by 3 desc limit 30;
