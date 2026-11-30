-- Keep each player's best run in each mode, not just their newest 100, so profiles can always show
-- everyone's all-time best. Runs a player left early never count as a best.
-- Run this in the Supabase SQL editor (it only replaces the trim trigger's function from player-sync.sql).
create or replace function public.trim_runs() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  delete from public.runs r
  where r.user_id = new.user_id
    and r.at < (select x.at from public.runs x where x.user_id = new.user_id order by x.at desc offset 99 limit 1)
    and r.at not in (
      select distinct on (coalesce(b.data->>'variant', 'classic')) b.at
      from public.runs b
      where b.user_id = new.user_id
        and coalesce(b.data->>'quit', 'false') <> 'true'
        and coalesce(b.data->>'onboard', 'false') <> 'true'
        and jsonb_typeof(b.data->'score') = 'number'
      order by coalesce(b.data->>'variant', 'classic'), (b.data->>'score')::numeric desc, b.at desc);
  return null;
end $$;
