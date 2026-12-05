-- Wordfall: Ranked lobbies of 5. Run this after ranked.sql (which made the seasons, ratings and queue).
--
--   1. Find match calls ranked_find() every 2 seconds. It gathers up to 4 other players near your
--      rating (within ±100 at first, 10 more for every second you wait). A full lobby of 5 starts at
--      once. Otherwise, 20 seconds into your search, the match starts with whoever is there, and ranked
--      bots rated near the group take the empty seats.
--   2. The server picks the mode, speed and seed. Everyone joins the match's live room and plays the
--      normal five-minute battle. The game that made the match hosts it and runs the bots, and tells
--      the server who started (ranked_start).
--   3. At the end each game reports its own score and the scores it saw for everyone else
--      (ranked_report). Places go by score; leaving puts you below everyone who stayed.
--   4. Each player is rated against every other player in the match, as if they'd played them one at a
--      time: finishing above someone is a win against them, below a loss, level a draw (Glicko-2, one
--      update per match). Games against bots count half and can't lift you past Gold; from Platinum
--      up they don't count at all. Wins, streaks and the season record count first places.
--
-- What the server checks, on top of ranked.sql's checks: a player's score has to fit what at least
-- half of the others saw (their end-of-match views), or that player isn't rated and gets a dispute;
-- the rest of the lobby is still rated. Someone who never joined the room isn't rated. A game that
-- never reports counts as leaving, on the score the others saw. At most 3 rated matches a day with
-- the same player.
--
-- Run once in Supabase: Dashboard -> SQL Editor -> New query -> paste -> Run. Safe to run again.
-- One-on-one matches still running when it runs are called off.

-- ---------- Matches of up to 5 ----------
alter table public.ranked_matches add column if not exists size smallint not null default 2;
alter table public.ranked_matches add column if not exists bots jsonb;        -- [{ "id": "bot-0", "n": name, "r": rating }]
alter table public.ranked_matches add column if not exists started jsonb;     -- user ids the host's game started with
alter table public.ranked_matches add column if not exists outcome jsonb;     -- [{ id, n, s: score, p: place, l: left, h: human }] once rated

-- Who plays in each match (a is still the host).
create table if not exists public.ranked_seats (
  match_id uuid not null references public.ranked_matches (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  rating double precision not null,                  -- at the start of the match
  rd double precision not null,
  rep jsonb,                                         -- { s: own score, o: { id: score seen }, of: views were final, f: left, at }
  score integer,
  place smallint,
  delta double precision,
  after double precision,
  state text check (state in ('rated', 'left', 'disputed', 'noshow')),
  primary key (match_id, user_id)
);
create index if not exists ranked_seats_user on public.ranked_seats (user_id);
alter table public.ranked_seats enable row level security;
revoke all on public.ranked_seats from public, anon, authenticated;
grant select on public.ranked_seats to anon, authenticated;
drop policy if exists "ranked seats are public" on public.ranked_seats;
create policy "ranked seats are public" on public.ranked_seats for select using (true);

update public.ranked_matches m set state = 'cancelled', settled_at = now()
  where m.state = 'live' and not exists (select 1 from public.ranked_seats s where s.match_id = m.id);

-- ---------- Glicko-2 for several games at once ----------
-- games: [{ "r": their rating, "d": their RD, "s": 1 / 0.5 / 0, "w": weight (bots 0.5) }].
create or replace function public.ranked_glicko_n(r double precision, rd double precision, vol double precision,
                                                  games jsonb, idle_days double precision default 0,
                                                  out nr double precision, out nrd double precision, out nvol double precision)
language plpgsql immutable set search_path = '' as $$
declare
  q constant double precision := 173.7178;
  tau constant double precision := 0.5;
  mu double precision := (r - 1500) / q;
  phi double precision := least(rd, 350) / q;
  x jsonb;
  muj double precision;
  phij double precision;
  w double precision;
  sc double precision;
  g double precision;
  e double precision;
  vs double precision := 0;
  ds double precision := 0;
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
  for x in select value from jsonb_array_elements(coalesce(games, '[]'::jsonb)) loop
    muj := ((x ->> 'r')::double precision - 1500) / q;
    phij := least((x ->> 'd')::double precision, 350) / q;
    w := coalesce((x ->> 'w')::double precision, 1);
    sc := (x ->> 's')::double precision;
    g := 1 / sqrt(1 + 3 * phij * phij / (pi() * pi()));
    e := 1 / (1 + exp(-g * (mu - muj)));
    vs := vs + w * g * g * e * (1 - e);
    ds := ds + w * g * (sc - e);
  end loop;
  if vs <= 0 then
    nr := r; nrd := greatest(45, least(350, q * phi)); nvol := vol;
    return;
  end if;
  v := 1 / vs;
  dlt := v * ds;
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
  nr := 1500 + q * (mu + phin * phin * ds);
  nrd := greatest(45, least(350, q * phin));
  nvol := sig;
end $$;

-- ---------- Settling a match ----------
create or replace function public.ranked_settle(p_id uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare
  m public.ranked_matches;
  host_rep jsonb;
  rw record;
  bj jsonb;
  ids text[] := '{}';
  hum boolean[] := '{}';
  nm text[] := '{}';
  rt double precision[] := '{}';
  rdv double precision[] := '{}';
  reps jsonb[] := '{}';
  sc integer[] := '{}';
  lft boolean[] := '{}';
  ex text[] := '{}';
  pl integer[];
  vals integer[];
  n integer;
  i integer;
  j integer;
  k integer;
  views integer;
  fits integer;
  pa public.ranked_players;
  gh jsonb;
  ga jsonb;
  sres double precision;
  res double precision;
  idle double precision;
  nh record;
  na record;
  fr double precision;
  has_bots boolean;
  anyrated boolean := false;
  outc jsonb;
begin
  select * into m from public.ranked_matches where id = p_id for update;
  if not found or m.state <> 'live' then return; end if;
  -- Wait for everyone who started (everyone, until the host says who did), up to the deadline.
  if now() < m.deadline and exists (select 1 from public.ranked_seats s where s.match_id = p_id and s.rep is null
       and (m.started is null or m.started ? s.user_id::text)) then
    return;
  end if;
  select s.rep into host_rep from public.ranked_seats s where s.match_id = p_id and s.user_id = m.a;

  for rw in select s.user_id, s.rating, s.rd, s.rep, p.username from public.ranked_seats s
            join public.profiles p on p.id = s.user_id where s.match_id = p_id order by s.user_id loop
    ids := array_append(ids, rw.user_id::text); hum := array_append(hum, true); nm := array_append(nm, rw.username);
    rt := array_append(rt, rw.rating); rdv := array_append(rdv, rw.rd); reps := array_append(reps, rw.rep);
    sc := array_append(sc, null::integer); lft := array_append(lft, false); ex := array_append(ex, null::text);
  end loop;
  for bj in select value from jsonb_array_elements(coalesce(m.bots, '[]'::jsonb)) loop
    ids := array_append(ids, bj ->> 'id'); hum := array_append(hum, false); nm := array_append(nm, bj ->> 'n');
    rt := array_append(rt, coalesce((bj ->> 'r')::double precision, 1500)); rdv := array_append(rdv, 80::double precision);
    reps := array_append(reps, null::jsonb); sc := array_append(sc, null::integer); lft := array_append(lft, false); ex := array_append(ex, null::text);
  end loop;
  n := coalesce(array_length(ids, 1), 0);
  if n = 0 then
    update public.ranked_matches set state = 'void', settled_at = now() where id = p_id;
    return;
  end if;
  has_bots := coalesce(jsonb_array_length(m.bots), 0) > 0;

  -- Everyone's score.
  for i in 1 .. n loop
    if hum[i] then
      if m.started is not null and not (m.started ? ids[i]) then
        ex[i] := 'noshow';
        continue;
      end if;
      -- What the others who stayed to the end saw of this player.
      vals := '{}'; views := 0; fits := 0;
      for j in 1 .. n loop
        if j <> i and hum[j] and reps[j] is not null and not coalesce((reps[j] ->> 'f')::boolean, false)
           and (reps[j] -> 'o') ? ids[i] then
          vals := array_append(vals, (reps[j] -> 'o' ->> ids[i])::integer);
          views := views + 1;
          if reps[i] is not null and public.ranked_fits((reps[i] ->> 's')::integer, (reps[j] -> 'o' ->> ids[i])::integer,
                                                       coalesce((reps[j] ->> 'of')::boolean, false)) then
            fits := fits + 1;
          end if;
        end if;
      end loop;
      if reps[i] is null then
        lft[i] := true;   -- never reported: counted as leaving, on the score the others saw
        sc[i] := coalesce((select percentile_disc(0.5) within group (order by x) from unnest(vals) x), 0);
      elsif coalesce((reps[i] ->> 'f')::boolean, false) then
        lft[i] := true;
        sc[i] := (reps[i] ->> 's')::integer;
      else
        sc[i] := (reps[i] ->> 's')::integer;
        if views > 0 and fits * 2 < views then ex[i] := 'disputed'; end if;
      end if;
    else
      -- A bot: the host's game ran it, so its view counts; without it, the highest score anyone saw.
      if host_rep is not null and (host_rep -> 'o') ? ids[i] then
        sc[i] := (host_rep -> 'o' ->> ids[i])::integer;
      else
        sc[i] := coalesce((select max((x -> 'o' ->> ids[i])::integer) from unnest(reps) x
                           where x is not null and (x -> 'o') ? ids[i]), 0);
      end if;
    end if;
  end loop;

  -- Places among everyone rated: those who stayed above those who left, then by score.
  pl := array_fill(0, array[n]);
  for i in 1 .. n loop
    if ex[i] is null then
      k := 1;
      for j in 1 .. n loop
        if j <> i and ex[j] is null and ((lft[i] and not lft[j]) or (lft[i] = lft[j] and sc[j] > sc[i])) then
          k := k + 1;
        end if;
      end loop;
      pl[i] := k;
    end if;
  end loop;

  -- Rate each player against everyone else in the match.
  for i in 1 .. n loop
    if not hum[i] or ex[i] is not null then continue; end if;
    perform public.ranked_row(ids[i]::uuid, m.season);
    select * into pa from public.ranked_players where user_id = ids[i]::uuid and season = m.season for update;
    idle := coalesce(extract(epoch from now() - pa.last_at) / 86400, 0);
    gh := '[]'::jsonb; ga := '[]'::jsonb;
    for j in 1 .. n loop
      if j = i or ex[j] is not null then continue; end if;
      sres := case when pl[i] < pl[j] then 1 when pl[i] > pl[j] then 0 else 0.5 end;
      if hum[j] then
        gh := gh || jsonb_build_array(jsonb_build_object('r', rt[j], 'd', rdv[j], 's', sres, 'w', 1));
        ga := ga || jsonb_build_array(jsonb_build_object('r', rt[j], 'd', rdv[j], 's', sres, 'w', 1));
      elsif pa.rating < 1600 then
        ga := ga || jsonb_build_array(jsonb_build_object('r', rt[j], 'd', rdv[j], 's', sres, 'w', 0.5));
      end if;
    end loop;
    select * into nh from public.ranked_glicko_n(pa.rating, pa.rd, pa.vol, gh, idle);
    select * into na from public.ranked_glicko_n(pa.rating, pa.rd, pa.vol, ga, idle);
    fr := na.nr;
    if fr > 1599.9 and fr > nh.nr then fr := greatest(nh.nr, 1599.9); end if;   -- bots can't lift you past Gold
    -- First place is a win (a draw if shared); anything else a loss.
    res := case when pl[i] <> 1 then 0
                when (select count(*) from unnest(pl, ex) as u(up, ue) where u.up = 1 and u.ue is null) > 1 then 0.5
                else 1 end;
    update public.ranked_players set
      rating = fr, rd = na.nrd, vol = na.nvol, games = games + 1, bot_games = bot_games + has_bots::integer,
      wins = wins + (res = 1)::integer, losses = losses + (res = 0)::integer, draws = draws + (res = 0.5)::integer,
      streak = case when res = 1 then greatest(streak, 0) + 1 when res = 0 then least(streak, 0) - 1 else 0 end,
      peak = case when games + 1 >= need then greatest(peak, fr) else peak end,
      last_at = now()
    where user_id = pa.user_id and season = m.season;
    update public.ranked_seats set score = sc[i], place = pl[i], delta = fr - pa.rating, after = fr,
      state = case when lft[i] then 'left' else 'rated' end
    where match_id = p_id and user_id = pa.user_id;
    anyrated := true;
  end loop;

  for i in 1 .. n loop
    if hum[i] and ex[i] is not null then
      update public.ranked_seats set state = ex[i], score = sc[i] where match_id = p_id and user_id = ids[i]::uuid;
      if ex[i] = 'disputed' then
        update public.ranked_players set disputes = disputes + 1 where user_id = ids[i]::uuid and season = m.season;
      end if;
    end if;
  end loop;

  select coalesce(jsonb_agg(jsonb_build_object('id', u.uid, 'n', u.unm, 's', u.usc, 'p', u.upl, 'l', u.ulf, 'h', u.uh)
                            order by u.upl, u.usc desc), '[]'::jsonb) into outc
  from unnest(ids, nm, sc, pl, lft, hum, ex) as u(uid, unm, usc, upl, ulf, uh, uex) where u.uex is null;
  update public.ranked_matches set state = case when anyrated then 'rated' else 'void' end, settled_at = now(), outcome = outc
  where id = p_id;
end $$;

-- ---------- A match as one player's game reads it ----------
create or replace function public.ranked_view(p_id uuid, p_me uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'state', case when m.state = 'live' then 'match' else m.state end,
    'id', m.id, 'season', m.season, 'mode', m.mode, 'pace', m.pace, 'seed', m.seed,
    'host', m.a = p_me, 'created', m.created_at, 'deadline', m.deadline, 'now', now(), 'size', m.size,
    'bots', coalesce(m.bots, '[]'::jsonb), 'started', m.started,
    'players', (select coalesce(jsonb_agg(jsonb_build_object('id', s.user_id, 'name', p.username, 'icon', p.icon,
                  'rating', round(s.rating::numeric, 1), 'rd', round(s.rd::numeric, 1), 'host', s.user_id = m.a) order by s.rating desc), '[]'::jsonb)
                from public.ranked_seats s join public.profiles p on p.id = s.user_id where s.match_id = m.id),
    'rating', round(ms.rating::numeric, 1),
    'reported', ms.rep is not null,
    'outcome', m.outcome,
    'result', case when m.state = 'rated' then jsonb_build_object('place', ms.place, 'of', jsonb_array_length(coalesce(m.outcome, '[]'::jsonb)),
                'delta', round(coalesce(ms.delta, 0)::numeric, 1), 'after', round(coalesce(ms.after, ms.rating)::numeric, 1),
                'mine', ms.score, 'st', ms.state) end,
    'card', public.ranked_card(p_me, m.season))
  from public.ranked_matches m
  join public.ranked_seats ms on ms.match_id = m.id and ms.user_id = p_me
  where m.id = p_id
$$;

-- ---------- What the game calls ----------
-- Search. Call it every 2 seconds while searching. Returns
--   { state: 'wait', waited, range, searching, found, bot_in }, or the match (see ranked_view) once it's made.
create or replace function public.ranked_find() returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  s integer;
  ss public.ranked_seasons;
  mine public.ranked_players;
  q public.ranked_queue;
  live public.ranked_matches;
  waited double precision;
  rng double precision;
  grp uuid[];
  mid uuid;
  nb integer;
  mean double precision;
  v_bots jsonb := '[]'::jsonb;
  nm text;
  i integer;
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

  -- Already given a seat in a match made in the last minute, and not reported on yet: yours to play.
  -- An older one you never finished counts as leaving it. One that started without you isn't yours.
  select m.* into live from public.ranked_matches m
    join public.ranked_seats t on t.match_id = m.id and t.user_id = me
    where m.state = 'live' and t.rep is null and (m.started is null or m.started ? me::text)
    order by m.created_at desc limit 1;
  if found then
    if live.created_at > now() - interval '60 seconds' then
      delete from public.ranked_queue where user_id = me;
      return public.ranked_view(live.id, me);
    end if;
    update public.ranked_seats set rep = jsonb_build_object('s', 0, 'f', true, 'at', now())
      where match_id = live.id and user_id = me;
    perform public.ranked_settle(live.id);
  end if;

  mine := public.ranked_row(me, s);
  delete from public.ranked_queue where seen_at < now() - interval '10 seconds' or season <> s;
  insert into public.ranked_queue as rq (user_id, season, rating) values (me, s, mine.rating)
    on conflict (user_id) do update set seen_at = now(), rating = excluded.rating;
  select * into q from public.ranked_queue where user_id = me;
  waited := extract(epoch from now() - q.joined_at);
  rng := least(400, 100 + 10 * waited);

  -- Up to 4 others in range (either one's range will do), closest first, at most 3 rated matches together today.
  select array_agg(c.user_id order by c.d, c.joined_at) into grp from (
    select x.user_id, abs(x.rating - q.rating) as d, x.joined_at
    from public.ranked_queue x
    where x.user_id <> me and x.season = s and x.seen_at > now() - interval '6 seconds'
      and abs(x.rating - q.rating) <= greatest(rng, least(400, 100 + 10 * extract(epoch from now() - x.joined_at)))
      and (select count(*) from public.ranked_seats sa
           join public.ranked_seats sb on sb.match_id = sa.match_id and sb.user_id = x.user_id
           join public.ranked_matches h on h.id = sa.match_id
           where sa.user_id = me and h.created_at > now() - interval '1 day' and h.state in ('live', 'rated')) < 3
    order by abs(x.rating - q.rating), x.joined_at
    limit 4) c;

  -- A full lobby starts now. Otherwise, 20 seconds into your search, the match starts with whoever is
  -- here and ranked bots rated near the group take the empty seats.
  if coalesce(cardinality(grp), 0) >= 4 or waited >= 20 then
    grp := array[me] || coalesce(grp, '{}'::uuid[]);
    nb := 5 - cardinality(grp);
    select avg(x.rating) into mean from public.ranked_queue x where x.user_id = any(grp);
    for i in 0 .. nb - 1 loop
      select u.n into nm from unnest(names) as u(n)
        where not (v_bots @> jsonb_build_array(jsonb_build_object('n', u.n))) order by random() limit 1;
      v_bots := v_bots || jsonb_build_array(jsonb_build_object('id', 'bot-' || i, 'n', nm,
                                                               'r', round((coalesce(mean, mine.rating) + random() * 120 - 60)::numeric)));
    end loop;
    insert into public.ranked_matches (season, mode, pace, seed, a, b, bot, a_rating, b_rating, deadline, size, bots)
      values (s, ss.modes[1 + floor(random() * cardinality(ss.modes))::integer], ss.pace, floor(random() * 4294967296)::bigint,
              me, null, null, q.rating, q.rating, now() + interval '9 minutes', 5, v_bots)
      returning id into mid;
    insert into public.ranked_seats (match_id, user_id, rating, rd)
      select mid, p.user_id, p.rating, p.rd from public.ranked_players p where p.season = s and p.user_id = any(grp);
    delete from public.ranked_queue where user_id = any(grp);
    return public.ranked_view(mid, me);
  end if;

  return jsonb_build_object('state', 'wait', 'waited', round(waited::numeric, 1), 'range', round(rng::numeric),
    'searching', (select count(*) from public.ranked_queue where season = s and seen_at > now() - interval '6 seconds'),
    'found', 1 + coalesce(cardinality(grp), 0),
    'bot_in', greatest(0, round((20 - waited)::numeric)));
end $$;

-- The host's game started the match with these players (user ids). Anyone else never joined.
create or replace function public.ranked_start(p_match uuid, p_ids jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
begin
  if me is null or jsonb_typeof(p_ids) <> 'array' then return; end if;
  update public.ranked_matches m set started = (
      select coalesce(jsonb_agg(x), '[]'::jsonb) from jsonb_array_elements_text(p_ids) x
      where x in (select s.user_id::text from public.ranked_seats s where s.match_id = m.id))
    where m.id = p_match and m.a = me and m.state = 'live' and m.started is null;
end $$;

-- Stop searching. A match made in the last 30 seconds that hasn't started loses your seat (and is called
-- off if you'd have hosted it).
create or replace function public.ranked_cancel() returns void
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
begin
  if me is null then return; end if;
  delete from public.ranked_queue where user_id = me;
  update public.ranked_matches m set state = 'cancelled', settled_at = now()
    where m.state = 'live' and m.a = me and m.started is null and m.created_at > now() - interval '30 seconds'
      and not exists (select 1 from public.ranked_seats s where s.match_id = m.id and s.rep is not null);
  delete from public.ranked_seats s using public.ranked_matches m
    where s.match_id = m.id and s.user_id = me and s.rep is null and m.started is null
      and m.created_at > now() - interval '30 seconds' and (m.state = 'cancelled' or m.a <> me);
end $$;

-- The match never got going (the host never started it, or vanished as it started): call it off, with no
-- rating change. Only in its first minute, before anyone has reported, and not by someone it started without.
create or replace function public.ranked_noshow(p_match uuid) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
begin
  if me is null then raise exception 'Sign in to play Ranked' using errcode = 'P0001'; end if;
  if not exists (select 1 from public.ranked_seats where match_id = p_match and user_id = me) then
    raise exception 'That isn''t your ranked match' using errcode = 'P0001';
  end if;
  update public.ranked_matches m set state = 'cancelled', settled_at = now()
    where m.id = p_match and m.state = 'live' and (m.started is null or m.started ? me::text)
      and m.created_at < now() - interval '15 seconds' and m.created_at > now() - interval '60 seconds'
      and not exists (select 1 from public.ranked_seats s where s.match_id = m.id and s.rep is not null);
  return public.ranked_view(p_match, me);
end $$;

-- Report your result: your own final score, the scores you saw for everyone else ({ user id or bot id:
-- score }), whether those were their end-of-match scores, and whether you left (which puts you below
-- everyone who stayed). Returns the match (see ranked_view); its result is there once it's settled.
drop function if exists public.ranked_report(uuid, integer, integer, boolean, boolean, text, text);
create or replace function public.ranked_report(p_match uuid, p_score integer, p_seen jsonb, p_final boolean,
                                                p_left boolean, p_mode text, p_pace text)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  m public.ranked_matches;
  ms public.ranked_seats;
  v_rep jsonb;
  v_seen jsonb := '{}'::jsonb;
  k text;
  val text;
  secs numeric;
begin
  if me is null then raise exception 'Sign in to play Ranked' using errcode = 'P0001'; end if;
  select * into m from public.ranked_matches where id = p_match for update;
  select * into ms from public.ranked_seats where match_id = p_match and user_id = me;
  if m.id is null or ms.user_id is null then
    raise exception 'That isn''t your ranked match' using errcode = 'P0001';
  end if;
  if m.state = 'live' and ms.rep is null then
    -- Scores seen for the others: their user ids and the match's bot ids, whole numbers only.
    if jsonb_typeof(p_seen) = 'object' then
      for k, val in select e.key, e.value #>> '{}' from jsonb_each(p_seen) e loop
        if (k in (select s.user_id::text from public.ranked_seats s where s.match_id = p_match and s.user_id <> me)
            or k in (select x ->> 'id' from jsonb_array_elements(coalesce(m.bots, '[]'::jsonb)) x))
           and val ~ '^\d{1,8}$' then
          v_seen := v_seen || jsonb_build_object(k, val::integer);
        end if;
      end loop;
    end if;
    if coalesce(p_left, false) then
      v_rep := jsonb_build_object('s', greatest(0, least(coalesce(p_score, 0), 99999999)), 'o', v_seen, 'f', true, 'at', now());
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
      v_rep := jsonb_build_object('s', p_score, 'o', v_seen, 'of', coalesce(p_final, false), 'at', now());
    end if;
    update public.ranked_seats set rep = v_rep where match_id = p_match and user_id = me;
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

-- ---------- Who may call what ----------
revoke all on function public.ranked_glicko_n(double precision, double precision, double precision, jsonb, double precision) from public;
revoke all on function public.ranked_settle(uuid) from public, anon, authenticated;
revoke all on function public.ranked_view(uuid, uuid) from public, anon, authenticated;
revoke all on function public.ranked_find() from public, anon;
revoke all on function public.ranked_start(uuid, jsonb) from public, anon;
revoke all on function public.ranked_cancel() from public, anon;
revoke all on function public.ranked_noshow(uuid) from public, anon;
revoke all on function public.ranked_report(uuid, integer, jsonb, boolean, boolean, text, text) from public, anon;
revoke all on function public.ranked_result(uuid) from public, anon;
grant execute on function public.ranked_find() to authenticated;
grant execute on function public.ranked_start(uuid, jsonb) to authenticated;
grant execute on function public.ranked_cancel() to authenticated;
grant execute on function public.ranked_noshow(uuid) to authenticated;
grant execute on function public.ranked_report(uuid, integer, jsonb, boolean, boolean, text, text) to authenticated;
grant execute on function public.ranked_result(uuid) to authenticated;
