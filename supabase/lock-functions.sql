-- Locks down functions the game never calls itself.
-- Run this after the other files, and again after re-running any of them:
-- a fresh "create function" gives everyone EXECUTE until it is taken away.
--
-- Trigger functions. Postgres checks EXECUTE only when a trigger is created,
-- not when it fires, so the triggers on chat, DMs, friends, scores, runs and
-- sign-up keep working. This only stops them being called through
-- /rest/v1/rpc/<name>, where they are SECURITY DEFINER and run as the owner.
revoke all on function public.chat_guard()       from public, anon, authenticated;
revoke all on function public.chat_trim()        from public, anon, authenticated;
revoke all on function public.dm_guard()         from public, anon, authenticated;
revoke all on function public.dm_trim()          from public, anon, authenticated;
revoke all on function public.friend_gone()      from public, anon, authenticated;
revoke all on function public.handle_new_user()  from public, anon, authenticated;
revoke all on function public.keep_daily_score() from public, anon, authenticated;
revoke all on function public.trim_runs()        from public, anon, authenticated;

-- ranked_season() opens the next season when the current one ends. The game
-- never calls it: ranked_me, ranked_find and the other ranked calls run it as
-- the owner, so they keep working without the grant.
revoke all on function public.ranked_season() from public, anon, authenticated;

-- Left callable on purpose (the game calls these):
--   anon + signed in: ranked_me
--   signed in only:   run_start, submit_score, accolade_pending, accolade_claim,
--                     is_admin (also used by the announcement and chat policies),
--                     ranked_find, ranked_cancel, ranked_start, ranked_report,
--                     ranked_result, ranked_noshow, ranked_reward_pending,
--                     ranked_reward_claim
-- The security advisor will keep listing those as warnings; that is expected.

-- To check it worked (all false):
--   select p.proname, has_function_privilege('anon', p.oid, 'execute') anon,
--          has_function_privilege('authenticated', p.oid, 'execute') signed_in
--   from pg_proc p where p.pronamespace = 'public'::regnamespace
--     and p.proname in ('chat_guard','chat_trim','dm_guard','dm_trim','friend_gone',
--                       'handle_new_user','keep_daily_score','trim_runs','ranked_season');
