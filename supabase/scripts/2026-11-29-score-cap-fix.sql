-- ALREADY APPLIED to the live database on 29 Nov 2026. Kept for the record; do not run it again.
-- The score_cap function it set is now part of migrations/20261128000000_score_guard.sql.

-- Wordfall: a higher score limit, so Puzzle Box scores aren't turned away.
--
-- score-guard.sql first allowed 2,000 points plus 450 a second of real game time. That was set from
-- Classic runs (about 170 points a second), but Puzzle Box is limited by its box, not the clock, and its
-- biggest bonuses (the x1.5 bonus word, the wildcard) land all at once at the end: a 2:22 daily run
-- scored 81,780 and was refused, because the limit for that time was 65,900.
--
-- Now any game can post up to 200,000, plus 1,000 a second on top for longer games. Made-up scores in
-- the millions, and scores posted without playing, are still stopped.
--
-- Run this once in Supabase: Dashboard -> SQL Editor -> New query -> paste -> Run. Safe to run again.

create or replace function public.score_cap(secs numeric) returns integer
language sql immutable set search_path = '' as $$
  select least(99999999, floor(200000 + 1000 * greatest(secs, 0)))::integer
$$;

-- One-off (29 Nov 2026): put back Beguile's 81,780 Today's drop run that the old limit refused.
-- Their score line from the earlier 18,060 run is cleared so nobody races a line that stops short.
-- If accolades.sql has run, its trigger copies the new daily score into daily_scores too.
update public.scores set
  best = greatest(best, 81780),
  daily = greatest(daily, 81780),
  daily_tl = case when daily < 81780 then null else daily_tl end,
  updated_at = now()
where user_id = (select id from public.profiles where username = 'Beguile')
  and day = '2026-11-29';

-- Check it: Beguile should be on top with 81,780.
select p.username, s.daily, s.best, s.day from public.scores s join public.profiles p on p.id = s.user_id
where s.day = '2026-11-29' order by s.daily desc limit 5;
