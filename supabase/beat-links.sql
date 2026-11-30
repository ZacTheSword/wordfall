-- Short Beat my run links (?b=) name a run only by the time it ended, so the game looks runs up by `at` alone.
-- The runs table's key is (user_id, at), which can't serve that; this index can. Safe to run more than once.
create index if not exists runs_at_idx on public.runs (at);
