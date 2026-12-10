-- Wordfall: Ranked. Rated one-on-one Duels, matched and rated by the server.
--
--   1. Find match calls ranked_find() every 2 seconds. The server pairs you with the waiting player
--      closest to your rating (within ±100 at first, 10 more for every second you wait). After 20
--      seconds with nobody in range it gives you a ranked bot instead.
--   2. The server picks the mode, speed and seed. Both games join the match's live room and play the
--      normal five-minute Duel.
--   3. At the end each game reports its own score and the score it saw for the other player
--      (ranked_report). Leaving reports a loss. The server rates the match when both reports agree,
--      when one player has left, or 9 minutes after the match was made if only one report came in.
--   4. Ratings are Glicko-2, one update per match. Tiers come from the rating: Bronze under 1200,
--      Silver, Gold (1400-1599), Platinum, Diamond, and Master from 2000.
--   5. Seasons last 4 weeks and roll over by themselves. A new season pulls ratings halfway back to
--      1500 and asks for 3 placement matches (5 in your first season). Your peak tier pays gems once
--      the season is over (ranked_reward_claim).
--
-- What the server checks: only matches it made are rated; you can only report on your own matches,
-- once; scores are capped by the real time since the match was made (score_cap, from score-guard.sql);
-- the mode and speed must be the ones it set; each player's score must be close to what the other
-- player saw, or the match is voided and counted as a dispute for both; at most 3 rated matches a day
-- against the same player. It can't replay a match, so a game edited while it's played can still lie
-- about its own board.
--
-- Bot matches count half, and they can't lift you past Gold: from Platinum up they don't change your
-- rating at all.
--
-- Run this once in Supabase: Dashboard -> SQL Editor -> New query -> paste -> Run.
-- Needs schema.sql and score-guard.sql (or score-cap.sql) first. Safe to run again.

-- ---------- Seasons ----------
create table if not exists public.ranked_seasons (
  id integer primary key,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  modes text[] not null default array['classic'],
  pace text not null default 'normal',
  constraint ranked_season_order check (ends_at > starts_at),
  constraint ranked_season_modes check (cardinality(modes) between 1 and 8
    and modes <@ array['classic', 'rot', 'amnesia', 'bounty', 'puzzle', 'chaos', 'dig', 'blitz']),
  constraint ranked_season_pace check (pace in ('slow', 'normal', 'fast'))
);
-- Season 1 starts at midnight UTC today and lasts 4 weeks. Each next season copies the last one's
-- length, modes and speed. To change a coming season's modes: update public.ranked_seasons set modes = ...
insert into public.ranked_seasons (id, starts_at, ends_at)
  values (1, date_trunc('day', now() at time zone 'utc') at time zone 'utc', (date_trunc('day', now() at time zone 'utc') + interval '28 days') at time zone 'utc')
  on conflict (id) do nothing;

-- ---------- Each player's rating in each season ----------
create table if not exists public.ranked_players (
  user_id uuid not null references public.profiles (id) on delete cascade,
  season integer not null references public.ranked_seasons (id) on delete cascade,
  rating double precision not null default 1500,
  rd double precision not null default 350,          -- how unsure the rating is
  vol double precision not null default 0.06,        -- Glicko-2 volatility
  games integer not null default 0,
  wins integer not null default 0,
  losses integer not null default 0,
  draws integer not null default 0,
  bot_games integer not null default 0,
  need integer not null default 5,                   -- placement matches before the tier shows
  peak double precision not null default 0,          -- best rating once placed
  streak integer not null default 0,                 -- +3: three wins in a row, -2: two losses
  disputes integer not null default 0,
  last_at timestamptz,
  primary key (user_id, season)
);
create index if not exists ranked_players_board on public.ranked_players (season, rating desc);

-- ---------- The queue ----------
create table if not exists public.ranked_queue (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  season integer not null,
  rating double precision not null,
  joined_at timestamptz not null default now(),
  seen_at timestamptz not null default now()
);

-- ---------- Matches ----------
create table if not exists public.ranked_matches (
  id uuid primary key default gen_random_uuid(),
  season integer not null references public.ranked_seasons (id) on delete cascade,
  mode text not null,
  pace text not null,
  seed bigint not null,
  a uuid not null references public.profiles (id) on delete cascade,     -- hosts the match room
  b uuid references public.profiles (id) on delete cascade,              -- null: a ranked bot
  bot jsonb,                                                             -- { "n": name, "r": rating }
  a_rating double precision not null,
  b_rating double precision not null,
  created_at timestamptz not null default now(),
  deadline timestamptz not null,
  a_rep jsonb,                                       -- { s: own score, o: other's score seen, of: o was their final, f: left }
  b_rep jsonb,
  state text not null default 'live' check (state in ('live', 'rated', 'void', 'disputed', 'cancelled')),
  winner smallint,                                   -- 1: a, 2: b, 0: draw
  a_delta double precision,
  b_delta double precision,
  a_after double precision,
  b_after double precision,
  settled_at timestamptz
);
create index if not exists ranked_matches_a on public.ranked_matches (a, created_at desc);
create index if not exists ranked_matches_b on public.ranked_matches (b, created_at desc);
create index if not exists ranked_matches_live on public.ranked_matches (deadline) where state = 'live';

-- ---------- Season rewards that have been claimed ----------
create table if not exists public.ranked_rewards (
  user_id uuid not null references public.profiles (id) on delete cascade,
  season integer not null references public.ranked_seasons (id) on delete cascade,
  tier integer not null,
  gems integer not null,
  claimed_at timestamptz not null default now(),
  primary key (user_id, season)
);

-- Everyone can read seasons, ratings and matches (the boards and profiles show them). Nobody writes
-- these tables directly: only the functions below do.
grant usage on schema public to anon, authenticated;
alter table public.ranked_seasons enable row level security;
alter table public.ranked_players enable row level security;
alter table public.ranked_queue enable row level security;
alter table public.ranked_matches enable row level security;
alter table public.ranked_rewards enable row level security;
revoke all on public.ranked_seasons, public.ranked_players, public.ranked_queue, public.ranked_matches, public.ranked_rewards
  from public, anon, authenticated;
grant select on public.ranked_seasons, public.ranked_players, public.ranked_matches to anon, authenticated;
grant select on public.ranked_rewards to authenticated;
drop policy if exists "ranked seasons are public" on public.ranked_seasons;
create policy "ranked seasons are public" on public.ranked_seasons for select using (true);
drop policy if exists "ranked ratings are public" on public.ranked_players;
create policy "ranked ratings are public" on public.ranked_players for select using (true);
drop policy if exists "ranked matches are public" on public.ranked_matches;
create policy "ranked matches are public" on public.ranked_matches for select using (true);
drop policy if exists "read own ranked rewards" on public.ranked_rewards;
create policy "read own ranked rewards" on public.ranked_rewards for select to authenticated using (auth.uid() = user_id);

-- ---------- Small helpers ----------
-- Tier from a rating: 0 Bronze, 1 Silver, 2 Gold, 3 Platinum, 4 Diamond, 5 Master.
create or replace function public.ranked_tier(p_rating double precision) returns integer
language sql immutable set search_path = '' as $$
  select case when p_rating < 1200 then 0 when p_rating < 1400 then 1 when p_rating < 1600 then 2
              when p_rating < 1800 then 3 when p_rating < 2000 then 4 else 5 end
$$;

-- What a season's peak tier pays.
create or replace function public.ranked_gems(p_tier integer) returns integer
language sql immutable set search_path = '' as $$
  select (array[50, 100, 150, 250, 400, 600])[greatest(0, least(5, p_tier)) + 1]
$$;

-- Does a player's own score fit what the other player saw? A final view (the other game heard this
-- one's end-of-match summary) must match closely. Otherwise the view is the last live score, which
-- can't be higher than the final one, and end bonuses such as the bonus word can at most about double it.
create or replace function public.ranked_fits(p_self integer, p_view integer, p_final boolean) returns boolean
language sql immutable set search_path = '' as $$
  select p_self is null or p_view is null
      or (coalesce(p_final, false) and abs(p_self - p_view) <= greatest(50, p_view * 0.02))
      or (not coalesce(p_final, false) and p_self >= p_view - 50 and p_self <= p_view * 2.5 + 2000)
$$;

-- Glicko-2's volatility equation (step 5 of Glickman's paper).
create or replace function public.ranked_gf(x double precision, dlt double precision, phi double precision,
                                            v double precision, a double precision, tau double precision)
returns double precision
language sql immutable set search_path = '' as $$
  select exp(x) * (dlt * dlt - phi * phi - v - exp(x)) / (2 * power(phi * phi + v + exp(x), 2)) - (x - a) / (tau * tau)
$$;

-- One Glicko-2 update for one match. s is 1 for a win, 0 for a loss, 0.5 for a draw. idle_days widens
-- the rating's uncertainty for time away before the match.
create or replace function public.ranked_glicko(r double precision, rd double precision, vol double precision,
                                                orat double precision, ord double precision, s double precision,
                                                idle_days double precision default 0,
                                                out nr double precision, out nrd double precision, out nvol double precision)
language plpgsql immutable set search_path = '' as $$
declare
  q constant double precision := 173.7178;
  tau constant double precision := 0.5;
  mu double precision := (r - 1500) / q;
  phi double precision := least(rd, 350) / q;
  muj double precision := (orat - 1500) / q;
  phij double precision := least(ord, 350) / q;
  g double precision;
  e double precision;
  v double precision;
  dlt double precision;
  a double precision;
  aa double precision;
  bb double precision;
  cc double precision;
  fa double precision;
  fb double precision;
  fc double precision;
  k integer := 1;
  i integer;
  sig double precision;
  phis double precision;
  phin double precision;
begin
  if coalesce(idle_days, 0) > 0 then
    phi := least(350 / q, sqrt(phi * phi + vol * vol * least(idle_days, 365)));
  end if;
  g := 1 / sqrt(1 + 3 * phij * phij / (pi() * pi()));
  e := 1 / (1 + exp(-g * (mu - muj)));
  v := 1 / (g * g * e * (1 - e));
  dlt := v * g * (s - e);
  a := ln(vol * vol);
  aa := a;
  if dlt * dlt > phi * phi + v then
    bb := ln(dlt * dlt - phi * phi - v);
  else
    while public.ranked_gf(a - k * tau, dlt, phi, v, a, tau) < 0 and k < 60 loop
      k := k + 1;
    end loop;
    bb := a - k * tau;
  end if;
  fa := public.ranked_gf(aa, dlt, phi, v, a, tau);
  fb := public.ranked_gf(bb, dlt, phi, v, a, tau);
  for i in 1 .. 100 loop
    exit when abs(bb - aa) <= 0.000001 or fb = fa;
    cc := aa + (aa - bb) * fa / (fb - fa);
    fc := public.ranked_gf(cc, dlt, phi, v, a, tau);
    if fc * fb <= 0 then
      aa := bb;
      fa := fb;
    else
      fa := fa / 2;
    end if;
    bb := cc;
    fb := fc;
  end loop;
  sig := least(0.2, exp(aa / 2));
  phis := sqrt(phi * phi + sig * sig);
  phin := 1 / sqrt(1 / (phis * phis) + 1 / v);
  nr := 1500 + q * (mu + phin * phin * g * (s - e));
  nrd := greatest(45, least(350, q * phin));
  nvol := sig;
end $$;

-- The current season, making the next ones when a season has ended.
create or replace function public.ranked_season() returns integer
language plpgsql security definer set search_path = '' as $$
declare
  s public.ranked_seasons;
  nid integer;
begin
  select * into s from public.ranked_seasons order by id desc limit 1;
  if not found then
    insert into public.ranked_seasons (id, starts_at, ends_at)
      values (1, date_trunc('day', now() at time zone 'utc') at time zone 'utc', (date_trunc('day', now() at time zone 'utc') + interval '28 days') at time zone 'utc')
      on conflict (id) do nothing;
    select * into s from public.ranked_seasons order by id desc limit 1;
  end if;
  while s.ends_at <= now() loop
    nid := s.id + 1;
    insert into public.ranked_seasons (id, starts_at, ends_at, modes, pace)
      values (nid, s.ends_at, s.ends_at + (s.ends_at - s.starts_at), s.modes, s.pace)
      on conflict (id) do nothing;
    select * into s from public.ranked_seasons where id = nid;
  end loop;
  return s.id;
end $$;

-- A player's row for a season, made on first use: 1500 and 5 placement matches in their first
-- season, otherwise halfway back to 1500 from their last season and 3 placement matches.
create or replace function public.ranked_row(p_user uuid, p_season integer) returns public.ranked_players
language plpgsql security definer set search_path = '' as $$
declare
  cur public.ranked_players;
  prev public.ranked_players;
begin
  select * into cur from public.ranked_players where user_id = p_user and season = p_season;
  if found then return cur; end if;
  select * into prev from public.ranked_players
    where user_id = p_user and season < p_season and games > 0 order by season desc limit 1;
  if prev.user_id is null then
    insert into public.ranked_players (user_id, season) values (p_user, p_season)
      on conflict (user_id, season) do nothing;
  else
    insert into public.ranked_players (user_id, season, rating, rd, vol, need)
      values (p_user, p_season, 1500 + (prev.rating - 1500) / 2, greatest(least(prev.rd, 350), 250), prev.vol, 3)
      on conflict (user_id, season) do nothing;
  end if;
  select * into cur from public.ranked_players where user_id = p_user and season = p_season;
  return cur;
end $$;

-- Where a player stands on their season's board: { rank, of } once placed.
create or replace function public.ranked_place(p_user uuid, p_season integer) returns jsonb
language sql stable security definer set search_path = '' as $$
  select case when r.games >= r.need then jsonb_build_object(
      'rank', 1 + (select count(*) from public.ranked_players o join public.profiles p on p.id = o.user_id
                   where o.season = r.season and o.games >= o.need and p.username is not null and o.rating > r.rating),
      'of', (select count(*) from public.ranked_players o join public.profiles p on p.id = o.user_id
             where o.season = r.season and o.games >= o.need and p.username is not null))
    end
  from public.ranked_players r where r.user_id = p_user and r.season = p_season
$$;

-- A player's season row as the game reads it.
create or replace function public.ranked_card(p_user uuid, p_season integer) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('rating', round(r.rating::numeric, 1), 'rd', round(r.rd::numeric, 1), 'games', r.games,
    'wins', r.wins, 'losses', r.losses, 'draws', r.draws, 'need', r.need, 'peak', round(r.peak::numeric, 1),
    'streak', r.streak, 'tier', public.ranked_tier(r.rating), 'place', public.ranked_place(r.user_id, r.season))
  from public.ranked_players r where r.user_id = p_user and r.season = p_season
$$;

-- ---------- Settling a match ----------
create or replace function public.ranked_settle(p_id uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare
  m public.ranked_matches;
  pa public.ranked_players;
  pb public.ranked_players;
  fa boolean;
  fb boolean;
  sa double precision;            -- a's result: 1 win, 0 loss, 0.5 draw
  sc_a integer;
  sc_b integer;
  na record;
  nb record;
  ra double precision;
  rda double precision;
  vola double precision;
  ida double precision;
  idb double precision;
begin
  select * into m from public.ranked_matches where id = p_id for update;
  if not found or m.state <> 'live' then return; end if;
  fa := coalesce((m.a_rep ->> 'f')::boolean, false);
  fb := coalesce((m.b_rep ->> 'f')::boolean, false);

  if m.b is null then
    -- A ranked bot: only the player reports, with the bot's score as the score they saw.
    if m.a_rep is null then
      if now() < m.deadline then return; end if;
      sa := 0;   -- never came back: counted as leaving
    elsif fa then
      sa := 0;
    else
      sc_a := (m.a_rep ->> 's')::integer;
      sc_b := (m.a_rep ->> 'o')::integer;
      sa := case when sc_a > coalesce(sc_b, 0) then 1 when sc_a < coalesce(sc_b, 0) then 0 else 0.5 end;
    end if;
  elsif m.a_rep is not null and m.b_rep is not null then
    if fa and fb then
      update public.ranked_matches set state = 'void', settled_at = now() where id = p_id;
      return;
    elsif fa then
      sa := 0;
    elsif fb then
      sa := 1;
    else
      sc_a := (m.a_rep ->> 's')::integer;
      sc_b := (m.b_rep ->> 's')::integer;
      if not public.ranked_fits(sc_a, (m.b_rep ->> 'o')::integer, (m.b_rep ->> 'of')::boolean)
         or not public.ranked_fits(sc_b, (m.a_rep ->> 'o')::integer, (m.a_rep ->> 'of')::boolean) then
        update public.ranked_matches set state = 'disputed', settled_at = now() where id = p_id;
        update public.ranked_players set disputes = disputes + 1
          where season = m.season and user_id in (m.a, m.b);
        return;
      end if;
      sa := case when sc_a > sc_b then 1 when sc_a < sc_b then 0 else 0.5 end;
    end if;
  elsif m.a_rep is not null or m.b_rep is not null then
    -- One report so far. Leaving settles at once; anything else waits for the deadline, then stands.
    if m.a_rep is not null and fa then
      sa := 0;
    elsif m.b_rep is not null and fb then
      sa := 1;
    elsif now() < m.deadline then
      return;
    elsif m.a_rep is not null then
      sc_a := (m.a_rep ->> 's')::integer;
      sc_b := coalesce((m.a_rep ->> 'o')::integer, 0);
      sa := case when sc_a > sc_b then 1 when sc_a < sc_b then 0 else 0.5 end;
    else
      sc_b := (m.b_rep ->> 's')::integer;
      sc_a := coalesce((m.b_rep ->> 'o')::integer, 0);
      sa := case when sc_a > sc_b then 1 when sc_a < sc_b then 0 else 0.5 end;
    end if;
  else
    if now() < m.deadline then return; end if;
    update public.ranked_matches set state = 'void', settled_at = now() where id = p_id;
    return;
  end if;

  -- Rate it.
  perform public.ranked_row(m.a, m.season);
  select * into pa from public.ranked_players where user_id = m.a and season = m.season for update;
  ida := coalesce(extract(epoch from now() - pa.last_at) / 86400, 0);
  if m.b is null then
    vola := pa.vol;
    if pa.rating >= 1600 then
      ra := pa.rating; rda := pa.rd;                       -- bots don't move you from Platinum up
    else
      select * into na from public.ranked_glicko(pa.rating, pa.rd, pa.vol, coalesce((m.bot ->> 'r')::double precision, pa.rating), 80, sa, ida);
      ra := pa.rating + (na.nr - pa.rating) / 2;           -- bot matches count half
      rda := pa.rd + (na.nrd - pa.rd) / 2;
      vola := na.nvol;
      if ra > pa.rating then ra := least(ra, 1599.9); end if;   -- and can't lift you past Gold
    end if;
    update public.ranked_players set
      rating = ra, rd = rda, vol = vola, games = games + 1, bot_games = bot_games + 1,
      wins = wins + (sa = 1)::integer, losses = losses + (sa = 0)::integer, draws = draws + (sa = 0.5)::integer,
      streak = case when sa = 1 then greatest(streak, 0) + 1 when sa = 0 then least(streak, 0) - 1 else 0 end,
      peak = case when games + 1 >= need then greatest(peak, ra) else peak end,
      last_at = now()
    where user_id = m.a and season = m.season;
    update public.ranked_matches set state = 'rated', settled_at = now(),
      winner = case when sa = 1 then 1 when sa = 0 then 2 else 0 end,
      a_delta = ra - pa.rating, a_after = ra
    where id = p_id;
    return;
  end if;

  perform public.ranked_row(m.b, m.season);
  select * into pb from public.ranked_players where user_id = m.b and season = m.season for update;
  idb := coalesce(extract(epoch from now() - pb.last_at) / 86400, 0);
  select * into na from public.ranked_glicko(pa.rating, pa.rd, pa.vol, pb.rating, pb.rd, sa, ida);
  select * into nb from public.ranked_glicko(pb.rating, pb.rd, pb.vol, pa.rating, pa.rd, 1 - sa, idb);
  update public.ranked_players set
    rating = na.nr, rd = na.nrd, vol = na.nvol, games = games + 1,
    wins = wins + (sa = 1)::integer, losses = losses + (sa = 0)::integer, draws = draws + (sa = 0.5)::integer,
    streak = case when sa = 1 then greatest(streak, 0) + 1 when sa = 0 then least(streak, 0) - 1 else 0 end,
    peak = case when games + 1 >= need then greatest(peak, na.nr) else peak end,
    last_at = now()
  where user_id = m.a and season = m.season;
  update public.ranked_players set
    rating = nb.nr, rd = nb.nrd, vol = nb.nvol, games = games + 1,
    wins = wins + (sa = 0)::integer, losses = losses + (sa = 1)::integer, draws = draws + (sa = 0.5)::integer,
    streak = case when sa = 0 then greatest(streak, 0) + 1 when sa = 1 then least(streak, 0) - 1 else 0 end,
    peak = case when games + 1 >= need then greatest(peak, nb.nr) else peak end,
    last_at = now()
  where user_id = m.b and season = m.season;
  update public.ranked_matches set state = 'rated', settled_at = now(),
    winner = case when sa = 1 then 1 when sa = 0 then 2 else 0 end,
    a_delta = na.nr - pa.rating, b_delta = nb.nr - pb.rating, a_after = na.nr, b_after = nb.nr
  where id = p_id;
end $$;

-- Settle matches whose time is up (there's no scheduler: whoever calls a ranked function next does it).
create or replace function public.ranked_sweep() returns void
language plpgsql security definer set search_path = '' as $$
declare
  x record;
begin
  for x in select id from public.ranked_matches where state = 'live' and deadline < now() order by deadline limit 25 loop
    perform public.ranked_settle(x.id);
  end loop;
end $$;

-- A match as one player's game reads it.
create or replace function public.ranked_view(p_id uuid, p_me uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'state', case when m.state = 'live' then 'match' else m.state end,
    'id', m.id, 'season', m.season, 'mode', m.mode, 'pace', m.pace, 'seed', m.seed,
    'host', m.a = p_me, 'created', m.created_at, 'deadline', m.deadline, 'now', now(),
    'bot', m.bot,
    'opp', case when m.b is null then null else jsonb_build_object(
      'id', o.id, 'name', o.username, 'icon', o.icon,
      'rating', round((case when m.a = p_me then m.b_rating else m.a_rating end)::numeric, 1)) end,
    'rating', round((case when m.a = p_me then m.a_rating else m.b_rating end)::numeric, 1),
    'reported', (case when m.a = p_me then m.a_rep else m.b_rep end) is not null,
    'result', case when m.state = 'rated' then jsonb_build_object(
      'won', case when m.winner = 0 then null else (m.winner = 1) = (m.a = p_me) end,
      'draw', m.winner = 0,
      'delta', round((case when m.a = p_me then m.a_delta else m.b_delta end)::numeric, 1),
      'after', round((case when m.a = p_me then m.a_after else m.b_after end)::numeric, 1),
      'opp_delta', round((case when m.a = p_me then m.b_delta else m.a_delta end)::numeric, 1),
      'mine', case when m.a = p_me then m.a_rep -> 's' else m.b_rep -> 's' end,
      'theirs', case when m.a = p_me then coalesce(m.b_rep -> 's', m.a_rep -> 'o') else coalesce(m.a_rep -> 's', m.b_rep -> 'o') end) end,
    'card', public.ranked_card(p_me, m.season))
  from public.ranked_matches m
  left join public.profiles o on o.id = case when m.a = p_me then m.b else m.a end
  where m.id = p_id and p_me in (m.a, m.b)
$$;

-- ---------- What the game calls ----------
-- Your season: { season: {id, starts, ends, modes, pace}, card: {...}, live: match id or null }.
create or replace function public.ranked_me() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  s integer;
  ss public.ranked_seasons;
begin
  s := public.ranked_season();
  select * into ss from public.ranked_seasons where id = s;
  perform public.ranked_sweep();
  return jsonb_build_object(
    'season', jsonb_build_object('id', ss.id, 'starts', ss.starts_at, 'ends', ss.ends_at, 'modes', to_jsonb(ss.modes), 'pace', ss.pace),
    'now', now(),
    'card', case when me is null then null else public.ranked_card(me, s) end,
    'queued', me is not null and exists (select 1 from public.ranked_queue where user_id = me));
end $$;

-- Search for a match. Call it every 2 seconds while searching. Returns
--   { state: 'wait', waited, range, searching }, or a match (see ranked_view) once you're paired.
create or replace function public.ranked_find() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  s integer;
  ss public.ranked_seasons;
  mine public.ranked_players;
  q public.ranked_queue;
  o public.ranked_queue;
  live public.ranked_matches;
  waited double precision;
  rng double precision;
  mid uuid;
  names text[] := array['Kai', 'Noor', 'Leo', 'Mia', 'Zed', 'Ola', 'Rin', 'Ivy', 'Bo', 'Sol', 'Tam', 'Uma', 'Pip', 'Rex', 'Lux', 'Ada', 'Gus', 'Fen', 'Juno', 'Vik'];
begin
  if me is null then raise exception 'Sign in to play Ranked' using errcode = 'P0001'; end if;
  if not exists (select 1 from public.profiles where id = me and username is not null) then
    raise exception 'Pick a username to play Ranked' using errcode = 'P0001';
  end if;
  s := public.ranked_season();
  select * into ss from public.ranked_seasons where id = s;
  -- One matchmaker at a time, so two searches can't both take the same player.
  perform pg_advisory_xact_lock(hashtext('wordfall-ranked-queue'));
  perform public.ranked_sweep();

  -- Already paired? A match made in the last minute that this game hasn't reported on is yours to play.
  -- An older one was left: it counts as a loss before you search again.
  select * into live from public.ranked_matches
    where state = 'live' and me in (a, b) and (case when a = me then a_rep else b_rep end) is null
    order by created_at desc limit 1;
  if found then
    if live.created_at > now() - interval '60 seconds' then
      delete from public.ranked_queue where user_id = me;
      return public.ranked_view(live.id, me);
    end if;
    if live.a = me then
      update public.ranked_matches set a_rep = jsonb_build_object('s', 0, 'f', true, 'at', now()) where id = live.id;
    else
      update public.ranked_matches set b_rep = jsonb_build_object('s', 0, 'f', true, 'at', now()) where id = live.id;
    end if;
    perform public.ranked_settle(live.id);
  end if;

  mine := public.ranked_row(me, s);
  delete from public.ranked_queue where seen_at < now() - interval '10 seconds' or season <> s;
  insert into public.ranked_queue as rq (user_id, season, rating) values (me, s, mine.rating)
    on conflict (user_id) do update set seen_at = now(), rating = excluded.rating;
  select * into q from public.ranked_queue where user_id = me;
  waited := extract(epoch from now() - q.joined_at);
  rng := least(400, 100 + 10 * waited);

  -- The closest player in range (either player's range will do), at most 3 rated matches a day apart.
  select * into o from public.ranked_queue x
    where x.user_id <> me and x.season = s and x.seen_at > now() - interval '6 seconds'
      and abs(x.rating - q.rating) <= greatest(rng, least(400, 100 + 10 * extract(epoch from now() - x.joined_at)))
      and (select count(*) from public.ranked_matches h
           where h.created_at > now() - interval '1 day' and h.state in ('live', 'rated')
             and ((h.a = me and h.b = x.user_id) or (h.b = me and h.a = x.user_id))) < 3
    order by abs(x.rating - q.rating), x.joined_at
    limit 1;
  if found then
    delete from public.ranked_queue where user_id in (me, o.user_id);
    -- Whoever has waited longer hosts the room.
    insert into public.ranked_matches (season, mode, pace, seed, a, b, a_rating, b_rating, deadline)
      values (s, ss.modes[1 + floor(random() * cardinality(ss.modes))::integer], ss.pace, floor(random() * 4294967296)::bigint,
              case when o.joined_at <= q.joined_at then o.user_id else me end,
              case when o.joined_at <= q.joined_at then me else o.user_id end,
              case when o.joined_at <= q.joined_at then o.rating else q.rating end,
              case when o.joined_at <= q.joined_at then q.rating else o.rating end,
              now() + interval '9 minutes')
      returning id into mid;
    return public.ranked_view(mid, me);
  end if;

  -- Nobody in range for 20 seconds: a ranked bot rated close to you.
  if waited >= 20 then
    delete from public.ranked_queue where user_id = me;
    insert into public.ranked_matches (season, mode, pace, seed, a, b, bot, a_rating, b_rating, deadline)
      values (s, ss.modes[1 + floor(random() * cardinality(ss.modes))::integer], ss.pace, floor(random() * 4294967296)::bigint,
              me, null,
              jsonb_build_object('n', names[1 + floor(random() * cardinality(names))::integer],
                                 'r', round((mine.rating + random() * 60 - 30)::numeric)),
              mine.rating, round((mine.rating + random() * 60 - 30)::numeric), now() + interval '9 minutes')
      returning id into mid;
    -- The bot's rating is the one shown: keep b_rating and bot.r the same number.
    update public.ranked_matches set b_rating = (bot ->> 'r')::double precision where id = mid;
    return public.ranked_view(mid, me);
  end if;

  return jsonb_build_object('state', 'wait', 'waited', round(waited::numeric, 1), 'range', round(rng::numeric),
    'searching', (select count(*) from public.ranked_queue where season = s and seen_at > now() - interval '6 seconds'),
    'bot_in', greatest(0, round((20 - waited)::numeric)));
end $$;

-- Stop searching. A match made in the last 30 seconds that nobody has played yet is called off too.
create or replace function public.ranked_cancel() returns void
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
begin
  if me is null then return; end if;
  delete from public.ranked_queue where user_id = me;
  update public.ranked_matches set state = 'cancelled', settled_at = now()
    where state = 'live' and me in (a, b) and created_at > now() - interval '30 seconds'
      and a_rep is null and b_rep is null;
end $$;

-- The other player never joined the match room: call the match off, with no rating change.
-- Only in the first minute, before anyone has reported.
create or replace function public.ranked_noshow(p_match uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
begin
  if me is null then raise exception 'Sign in to play Ranked' using errcode = 'P0001'; end if;
  update public.ranked_matches set state = 'cancelled', settled_at = now()
    where id = p_match and state = 'live' and me in (a, b) and b is not null
      and created_at < now() - interval '15 seconds' and created_at > now() - interval '60 seconds'
      and a_rep is null and b_rep is null;
  return public.ranked_view(p_match, me);
end $$;

-- Report your result. p_score is your own final score, p_opp the other player's score as your game
-- saw it (for a bot match, the bot's score), p_opp_final whether that was their end-of-match summary.
-- p_left reports leaving the match, which counts as a loss. Returns the match (see ranked_view); its
-- result is there once the match is settled.
create or replace function public.ranked_report(p_match uuid, p_score integer, p_opp integer, p_opp_final boolean,
                                                p_left boolean, p_mode text, p_pace text)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  m public.ranked_matches;
  rep jsonb;
  secs numeric;
begin
  if me is null then raise exception 'Sign in to play Ranked' using errcode = 'P0001'; end if;
  select * into m from public.ranked_matches where id = p_match for update;
  if not found or me not in (m.a, coalesce(m.b, m.a)) then
    raise exception 'That isn''t your ranked match' using errcode = 'P0001';
  end if;
  if m.state = 'live' and (case when m.a = me then m.a_rep else m.b_rep end) is null then
    if coalesce(p_left, false) then
      rep := jsonb_build_object('s', greatest(0, least(coalesce(p_score, 0), 99999999)), 'f', true, 'at', now());
    else
      if p_mode is distinct from m.mode or p_pace is distinct from m.pace then
        raise exception 'That match was played with a different mode or speed' using errcode = 'P0001';
      end if;
      if p_score is null or p_score < 0 or p_score > 99999999 then
        raise exception 'That score isn''t valid' using errcode = 'P0001';
      end if;
      secs := extract(epoch from now() - m.created_at);
      if p_score > public.score_cap(secs) then
        raise exception 'That score is too high for how long the match lasted' using errcode = 'P0001';
      end if;
      rep := jsonb_build_object('s', p_score,
        'o', case when p_opp between 0 and 99999999 then p_opp end,
        'of', coalesce(p_opp_final, false), 'at', now());
    end if;
    if m.a = me then
      update public.ranked_matches set a_rep = rep where id = p_match;
    else
      update public.ranked_matches set b_rep = rep where id = p_match;
    end if;
  end if;
  perform public.ranked_settle(p_match);
  return public.ranked_view(p_match, me);
end $$;

-- Read your match again (to see it settle). Settles it if its time is up.
create or replace function public.ranked_result(p_match uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
begin
  if me is null then raise exception 'Sign in to play Ranked' using errcode = 'P0001'; end if;
  perform public.ranked_settle(p_match);
  return public.ranked_view(p_match, me);
end $$;

-- Seasons that have ended where you placed and haven't claimed your reward yet.
create or replace function public.ranked_reward_pending()
returns table (season integer, tier integer, peak integer, gems integer)
language sql stable security definer set search_path = '' as $$
  select r.season, public.ranked_tier(r.peak), round(r.peak)::integer, public.ranked_gems(public.ranked_tier(r.peak))
  from public.ranked_players r
  join public.ranked_seasons s on s.id = r.season
  where r.user_id = auth.uid() and s.ends_at <= now() and r.games >= r.need and r.peak > 0
    and not exists (select 1 from public.ranked_rewards w where w.user_id = r.user_id and w.season = r.season)
  order by r.season desc
$$;

-- Claim a finished season's reward. The server works out the gems from your peak. Returns what was
-- paid (0 if it was already claimed).
create or replace function public.ranked_reward_claim(p_season integer) returns integer
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  r public.ranked_players;
  t integer;
  g integer;
begin
  if me is null then raise exception 'Sign in to claim rewards' using errcode = 'P0001'; end if;
  if not exists (select 1 from public.ranked_seasons where id = p_season and ends_at <= now()) then
    raise exception 'That season isn''t over yet' using errcode = 'P0001';
  end if;
  select * into r from public.ranked_players where user_id = me and season = p_season;
  if not found or r.games < r.need or r.peak <= 0 then
    raise exception 'You didn''t place that season' using errcode = 'P0001';
  end if;
  t := public.ranked_tier(r.peak);
  g := public.ranked_gems(t);
  insert into public.ranked_rewards (user_id, season, tier, gems) values (me, p_season, t, g)
    on conflict (user_id, season) do nothing;
  if not found then return 0; end if;
  return g;
end $$;

-- ---------- The board ----------
-- Everyone in a season with a username. The game shows players who have finished placement.
create or replace view public.ranked_board with (security_invoker = on) as
  select r.season, r.user_id as id, p.username as name, p.icon,
         round(r.rating::numeric, 1) as rating, r.games, r.wins, r.losses, r.draws, r.need,
         r.games >= r.need as placed, round(r.peak::numeric, 1) as peak, r.streak, r.last_at
  from public.ranked_players r
  join public.profiles p on p.id = r.user_id
  where p.username is not null;
grant select on public.ranked_board to anon, authenticated;

-- ---------- Who may call what ----------
revoke all on function public.ranked_tier(double precision) from public;
revoke all on function public.ranked_gems(integer) from public;
revoke all on function public.ranked_fits(integer, integer, boolean) from public;
revoke all on function public.ranked_gf(double precision, double precision, double precision, double precision, double precision, double precision) from public;
revoke all on function public.ranked_glicko(double precision, double precision, double precision, double precision, double precision, double precision, double precision) from public;
grant execute on function public.ranked_tier(double precision) to anon, authenticated;
grant execute on function public.ranked_gems(integer) to anon, authenticated;
-- Internal: only the functions above use these.
revoke all on function public.ranked_row(uuid, integer) from public, anon, authenticated;
revoke all on function public.ranked_place(uuid, integer) from public, anon, authenticated;
revoke all on function public.ranked_card(uuid, integer) from public, anon, authenticated;
revoke all on function public.ranked_settle(uuid) from public, anon, authenticated;
revoke all on function public.ranked_sweep() from public, anon, authenticated;
revoke all on function public.ranked_view(uuid, uuid) from public, anon, authenticated;
-- ranked_season() is only called by the ranked functions here, which run as the owner.
revoke all on function public.ranked_season() from public, anon, authenticated;
-- The game's calls.
revoke all on function public.ranked_me() from public;
revoke all on function public.ranked_find() from public, anon;
revoke all on function public.ranked_cancel() from public, anon;
revoke all on function public.ranked_noshow(uuid) from public, anon;
revoke all on function public.ranked_report(uuid, integer, integer, boolean, boolean, text, text) from public, anon;
revoke all on function public.ranked_result(uuid) from public, anon;
revoke all on function public.ranked_reward_pending() from public, anon;
revoke all on function public.ranked_reward_claim(integer) from public, anon;
grant execute on function public.ranked_me() to anon, authenticated;
grant execute on function public.ranked_find() to authenticated;
grant execute on function public.ranked_cancel() to authenticated;
grant execute on function public.ranked_noshow(uuid) to authenticated;
grant execute on function public.ranked_report(uuid, integer, integer, boolean, boolean, text, text) to authenticated;
grant execute on function public.ranked_result(uuid) to authenticated;
grant execute on function public.ranked_reward_pending() to authenticated;
grant execute on function public.ranked_reward_claim(integer) to authenticated;

-- To check it worked:  select public.ranked_season();  select * from public.ranked_seasons;
-- Players with the most disputes this season (a dispute voids a match whose two reports disagree):
--   select p.username, r.disputes, r.games from public.ranked_players r join public.profiles p on p.id = r.user_id
--   where r.season = public.ranked_season() and r.disputes > 0 order by r.disputes desc;
-- To keep someone out of Ranked, remove their queue row and set their profile's username to null.
