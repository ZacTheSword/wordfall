-- Wordfall: a leaderboard for each game mode (Classic, Puzzle Box, Bounty and the rest).
--
-- Each player's row in public.scores keeps their best score in each mode, posted through the same
-- server check as every other score (submit_score, from score-guard.sql), which now also takes the mode.
-- The leaderboard view shows it, and the game's Leaderboard page has a board for each mode.
--
-- Run this once in Supabase: Dashboard → SQL Editor → New query → paste → Run.
-- Needs schema.sql, score-guard.sql and accolades.sql first. Safe to run again. Until it has run, the
-- game posts scores the old way and the mode boards say they aren't switched on yet.

-- { "classic": { "s": 12345, "p": "normal" }, ... }: best score and the speed it was played at.
alter table public.scores add column if not exists modes jsonb not null default '{}'::jsonb;

-- submit_score gains the mode (p_variant). The old six-argument version goes, so the game's calls
-- can't match two functions.
drop function if exists public.submit_score(uuid, integer, boolean, date, jsonb, text);

create or replace function public.submit_score(p_ticket uuid, p_score integer, p_daily boolean, p_day date,
                                               p_tl jsonb default null, p_pace text default null,
                                               p_variant text default null)
returns integer
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  started timestamptz;
  secs numeric;
  utc_day date := (now() at time zone 'utc')::date;
  cur public.scores%rowtype;
  n integer;
  i integer;
  last_t numeric := -1;
  tl_ok boolean := false;
  res integer;
begin
  if me is null then raise exception 'Sign in to post scores' using errcode = 'P0001'; end if;
  if p_score is null or p_score < 1 or p_score > 99999999 then
    raise exception 'That score isn''t valid' using errcode = 'P0001';
  end if;
  -- Local dates run from 12 hours behind UTC to 14 ahead, so today is within a day of UTC's.
  if p_day is null or p_day < utc_day - 1 or p_day > utc_day + 1 then
    raise exception 'That day isn''t being played now' using errcode = 'P0001';
  end if;
  if p_pace is not null and p_pace not in ('slow', 'normal', 'fast') then p_pace := null; end if;

  -- The ticket: this player's, from run_start, not used before.
  update public.run_tickets set used_at = now()
    where id = p_ticket and user_id = me and used_at is null
    returning started_at into started;
  if started is null then
    raise exception 'That game wasn''t started with the server, or was already posted' using errcode = 'P0001';
  end if;
  secs := extract(epoch from now() - started);
  if p_score > public.score_cap(secs) then
    raise exception 'That score is too high for how long the game lasted' using errcode = 'P0001';
  end if;

  -- The score line is kept only when it fits the run: {day, t: [seconds], s: [scores]}, at most 60
  -- points, times in order and inside the run, scores never above the final one.
  if p_daily and p_tl is not null and jsonb_typeof(p_tl) = 'object'
     and jsonb_typeof(p_tl -> 't') = 'array' and jsonb_typeof(p_tl -> 's') = 'array'
     and pg_column_size(p_tl) < 8000 then
    n := jsonb_array_length(p_tl -> 't');
    if n between 2 and 60 and n = jsonb_array_length(p_tl -> 's') then
      tl_ok := true;
      for i in 0 .. n - 1 loop
        if jsonb_typeof(p_tl -> 't' -> i) <> 'number' or jsonb_typeof(p_tl -> 's' -> i) <> 'number'
           or (p_tl -> 't' ->> i)::numeric < last_t or (p_tl -> 't' ->> i)::numeric > secs + 10
           or (p_tl -> 's' ->> i)::numeric < 0 or (p_tl -> 's' ->> i)::numeric > p_score then
          tl_ok := false; exit;
        end if;
        last_t := (p_tl -> 't' ->> i)::numeric;
      end loop;
    end if;
  end if;
  if not tl_ok then p_tl := null; end if;

  select * into cur from public.scores where user_id = me for update;
  if not found then
    insert into public.scores (user_id, best, daily, day, daily_tl, best_pace, daily_pace, updated_at)
    values (me, p_score, case when p_daily then p_score else 0 end, p_day,
            case when p_daily then p_tl end, p_pace, case when p_daily then p_pace end, now());
    res := p_score;
  else

  update public.scores set
    best = greatest(cur.best, p_score),
    best_pace = case when p_score > cur.best then p_pace else cur.best_pace end,
    -- Same day: keep the better Today's drop. A new day: start that day's slate. An older day
    -- (a clock behind the last post) leaves the day alone.
    day = case when cur.day is null or p_day > cur.day then p_day else cur.day end,
    daily = case
      when cur.day = p_day then case when p_daily and p_score > cur.daily then p_score else cur.daily end
      when cur.day is null or p_day > cur.day then case when p_daily then p_score else 0 end
      else cur.daily end,
    daily_tl = case
      when cur.day = p_day then case when p_daily and p_score > cur.daily then p_tl else cur.daily_tl end
      when cur.day is null or p_day > cur.day then case when p_daily then p_tl end
      else cur.daily_tl end,
    daily_pace = case
      when cur.day = p_day then case when p_daily and p_score > cur.daily then p_pace else cur.daily_pace end
      when cur.day is null or p_day > cur.day then case when p_daily then p_pace end
      else cur.daily_pace end,
    updated_at = now()
  where user_id = me;
  res := greatest(cur.best, p_score);
  end if;

  -- The player's best in this game mode, for the mode boards.
  if p_variant in ('classic', 'rot', 'amnesia', 'bounty', 'puzzle', 'chaos', 'dig', 'blitz') then
    update public.scores set modes = jsonb_set(coalesce(modes, '{}'::jsonb), array[p_variant], jsonb_build_object('s', p_score, 'p', p_pace))
    where user_id = me and coalesce((modes -> p_variant ->> 's')::numeric, 0) < p_score;
  end if;
  return res;
end $$;

revoke all on function public.submit_score(uuid, integer, boolean, date, jsonb, text, text) from public, anon;
grant execute on function public.submit_score(uuid, integer, boolean, date, jsonb, text, text) to authenticated;

-- Players who already have runs saved to their account start with their best in each mode from them,
-- never above the best score the server has already checked.
update public.scores s set modes = coalesce((
  select jsonb_object_agg(x.v, jsonb_build_object('s', x.sc, 'p', null))
  from (
    select coalesce(r.data ->> 'variant', 'classic') as v,
           max(least((r.data ->> 'score')::numeric, s.best))::integer as sc
    from public.runs r
    where r.user_id = s.user_id
      and coalesce(r.data ->> 'variant', 'classic') in ('classic', 'rot', 'amnesia', 'bounty', 'puzzle', 'chaos', 'dig', 'blitz')
      and (r.data ->> 'score') ~ '^[0-9]{1,8}$'
    group by 1
  ) x where x.sc > 0), '{}'::jsonb)
where s.modes = '{}'::jsonb;

-- The board view gains the modes column (new columns always go on the end).
create or replace view public.leaderboard with (security_invoker = on) as
  select s.user_id as id, s.best, s.daily, s.day::text as day, p.username as name, p.icon,
         s.best_pace, s.daily_pace,
         coalesce((select sum(a.amount) from public.accolades a where a.user_id = s.user_id), 0)::integer as acc,
         s.modes
  from public.scores s
  join public.profiles p on p.id = s.user_id
  where p.username is not null;
grant select on public.leaderboard to anon, authenticated;

-- To check it worked:  select name, modes from public.leaderboard order by best desc limit 10;
