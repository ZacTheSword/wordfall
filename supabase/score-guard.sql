-- Wordfall: scores are checked by the server before they reach the leaderboard.
--
-- Before this file, the game wrote straight into public.scores, so anyone signed in could post any
-- number from the browser console. Now:
--   1. Every game asks for a run ticket when it starts (run_start). The server notes the time.
--   2. At the end the game posts its score against that ticket (submit_score). Each ticket counts once,
--      and the score can't be more than a fast player could make in the real time since the ticket
--      was issued. Today's drop scores must be for a day that is still being played somewhere.
--   3. Players can no longer insert or update public.scores themselves; only submit_score can.
--
-- This can't prove a run was played fairly (that would need the server to replay it), but it stops
-- made-up scores, scores posted without playing, and impossible jumps.
--
-- Run this once in Supabase: Dashboard → SQL Editor → New query → paste → Run.
-- Needs schema.sql first. Safe to run again. Until it has run, the game keeps posting the old way.

-- How high a score can be for how long the game lasted: up to 200,000 for any game, plus 1,000 a
-- second. Puzzle Box is limited by its box, not the clock, and its end bonuses land all at once, so a
-- per-second rate alone turned away real runs (see score-cap.sql).
create or replace function public.score_cap(secs numeric) returns integer
language sql immutable set search_path = '' as $$
  select least(99999999, floor(200000 + 1000 * greatest(secs, 0)))::integer
$$;

-- Columns older files add, in case they haven't been run.
alter table public.scores add column if not exists daily_tl jsonb;
alter table public.scores add column if not exists best_pace text;
alter table public.scores add column if not exists daily_pace text;

-- Run tickets: written and read only by the functions below.
create table if not exists public.run_tickets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  started_at timestamptz not null default now(),
  used_at timestamptz
);
create index if not exists run_tickets_user on public.run_tickets (user_id, started_at desc);
alter table public.run_tickets enable row level security;
revoke all on public.run_tickets from public, anon, authenticated;

-- A new game: hands back a ticket id. Tickets last 6 hours; at most 20 games can start a minute.
create or replace function public.run_start() returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  t uuid;
begin
  if me is null then raise exception 'Sign in to post scores' using errcode = 'P0001'; end if;
  if not exists (select 1 from public.profiles where id = me) then
    raise exception 'No profile yet' using errcode = 'P0001';
  end if;
  delete from public.run_tickets where user_id = me and started_at < now() - interval '6 hours';
  if (select count(*) from public.run_tickets where user_id = me and started_at > now() - interval '1 minute') >= 20 then
    raise exception 'Too many games started at once' using errcode = 'P0001';
  end if;
  insert into public.run_tickets (user_id) values (me) returning id into t;
  return t;
end $$;

-- A finished game. p_day is the player's own date (Today's drop runs on local days), p_tl the
-- Today's drop score line other players race against. Returns the player's best after this run.
create or replace function public.submit_score(p_ticket uuid, p_score integer, p_daily boolean, p_day date,
                                               p_tl jsonb default null, p_pace text default null)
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
    return p_score;
  end if;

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
  return greatest(cur.best, p_score);
end $$;

revoke all on function public.run_start() from public, anon;
revoke all on function public.submit_score(uuid, integer, boolean, date, jsonb, text) from public, anon;
grant execute on function public.run_start() to authenticated;
grant execute on function public.submit_score(uuid, integer, boolean, date, jsonb, text) to authenticated;

-- Players can still read every score, but can't write their own row any more.
revoke insert, update on public.scores from authenticated;
drop policy if exists "post own score" on public.scores;
drop policy if exists "update own score" on public.scores;

-- Scores posted before this file ran stay as they are. To look over today's board by hand:
--   select d.day, p.username, d.score from public.daily_scores d join public.profiles p on p.id = d.user_id
--   order by d.day desc, d.score desc limit 20;
-- and to remove one bad entry:  delete from public.daily_scores where day = '2026-11-28' and user_id = '…';
