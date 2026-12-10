# Wordfall database

The database is built by the migrations in `migrations/`, applied in filename order. Every schema
change from now on goes in a new migration file; nothing is pasted into the SQL Editor by hand.

## Making a change

```sh
supabase migration new short_name      # creates migrations/<timestamp>_short_name.sql
# write the SQL, then try it on a local or branch database
supabase db push                       # applies the new migrations to the linked project
```

If this folder has no `config.toml` yet, run `supabase init` once (it leaves `migrations/` alone),
then `supabase link --project-ref <ref>`.

## Where the old files went

These migrations replace the 17 files that used to sit in this folder and were run by hand. Applied
in order, they build the same schema the live database has (tables, columns, constraints, indexes,
policies, grants, views, triggers, realtime tables, and every function body).

| Migration | Old file |
| --- | --- |
| `20261125200000_accounts_and_leaderboard` | the first part of `schema.sql` (profiles, scores, leaderboard). `fix-permissions.sql` only repeated its grants. |
| `20261126000000_player_sync` | `player-sync.sql` |
| `20261126000100_daily_timeline` | `daily-timeline.sql` |
| `20261126000200_score_speed` | `score-speed.sql` |
| `20261126000300_profiles_public_runs` | `profiles.sql` |
| `20261126000400_chat` | `chat.sql` |
| `20261126000500_admins` | `admins.sql` |
| `20261126000600_friends` | `friends.sql` |
| `20261128000000_score_guard` | `score-guard.sql` (with the higher score cap from `score-cap.sql`) |
| `20261128000100_accolades` | `accolades.sql` |
| `20261130000000_mode_boards` | `mode-boards.sql` (replaces `submit_score` with the 7-argument version) |
| `20261130000100_best_runs` | `best-runs.sql` (replaces `trim_runs`) |
| `20261205000000_ranked` | `ranked.sql` |
| `20261205000100_ranked_battles` | `ranked-battles.sql` (replaces `ranked_find`, `ranked_report` and others) |
| `20261210000000_beat_links_index` | `beat-links.sql`. **Not yet on the live database.** |

`scripts/` holds one-off data fixes that are not part of the schema. They have already been run and
must not be run again.

Comments inside the migrations still name the old files (for example "see chat.sql"); the table
above says where each one went.
