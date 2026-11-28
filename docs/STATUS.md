# The Slate — Status

**The one file that answers "what's left."** Reconciled 2026-08-13 against the
code on `claude/status-md-tasks-ivmbtb`. Week 0 is **Sat Aug 29** — 16 days.

**That was true on 2026-08-13 and stopped being true on 08-14**, when reading
the live database against `jobs.yml` turned up six things in the NFL lane — §2.1d.
Two of them are launch-relevant and neither is NFL-specific in its consequence:
the scheduled push **cannot send at all** (`PUSH-11`, which takes OPS-2 down
with it), and the watchdog's liveness gate is CFB-only (`NFL-22`), so it is
switched off during exactly the weeks the NFL is the only football being played.
Everything else still unchecked in §2 is owner-run (09:P-16), a dispatch
(`--tune-fcs`, `observe-scoreboard`, Q8), or a dated watch.
*(The original sentence here read "**As of 2026-08-13, §2 has no code or docs
work left in it**" and is kept as what was believed, not deleted — it was
accurate against the code and wrong about the scheduler, which is the third time
that seam has produced a finding: SCHED-1, P1-9b, and now PUSH-11.)*

**§4 was opened early, 2026-08-13, by owner decision** — the post-launch queue
is marked "deliberately not before Aug 29" and eleven rows were pulled forward
anyway because §2 had nothing buildable left. Landed: the four security rows
(P2-5, SEC-01, SEC-02, P2-2/SEC-08) as migrations 0038–0040, five UX rows, and
five ops/data-quality rows including migration 0041. **Migrations 0038–0041 were
applied to the live project on 2026-08-13**, in order and after the build
carrying their dependent code deployed — see the Database row in §1 for what was
verified afterwards and why the ordering was load-bearing. *(This paragraph said
they had "NOT been applied" until 2026-08-14; it was written before the apply and
never updated. The Database row was right the whole time — when a §-header
paragraph and a §1 row disagree, the row is reconciled and the paragraph is
prose.)*
**Nine tracked rows described their own defect wrongly**, and in four cases the
wrong detail changed the fix. Each correction is in the row.

§1's numbers are point-in-time and go stale between reconciliations; the boxes
do not, because they are checked in the commit that lands the fix. If §1
disagrees with a box, trust the box.

Every open item in this repo lives here, once, with its original audit ID. If
it isn't in this file, it isn't queued. Boxes are checked in the commit that
lands the fix, so the file is truthful at every commit.

## Which document is which

| File | What it is | Live? |
|---|---|---|
| **`docs/STATUS.md`** (this file) | Every open item, one list | ✅ **the tracker** |
| `docs/CHANGELOG.md` | What shipped + the decisions table (incl. rejections) | ✅ append here on every change |
| `docs/SPEC.md` | What we're building and why | ✅ |
| `docs/DESIGN.md` | Design rules; read before UI work | ✅ |
| `docs/BRAND.md` | Brand System v1.0 — the mark, the palette, the launch surfaces | ✅ identity spec |
| **`audit/`** (14 files) | Four point-in-time passes, Aug 6 → Aug 12. **`audit/README.md` is the index** — it says which pass is which and, more usefully, how to resolve an ID: the number in `04:DQ-13` is the file. | 📕 all history, nothing open |

Historical documents are kept intact and are not edited to look better in
hindsight. When one of them contradicts this file, **this file is right** — its
rows were decided by reading code, not by reading commit messages.

---

## 1. Where we stand

| | |
|---|---|
| **Ships Aug 29?** | Yes. `audit/KICKOFF_READINESS.md` §1, unhedged, after two revisions. |
| **Build** | **1,983 tests across 131 files**, all green in-session 2026-08-28 along with `npm run typecheck`, lint and `next build` — run after the SEAT-1…3/SURV-5 batch (§4). **DB suite: 367 passed, 0 failed** against a real Postgres 16 cluster — 40 new assertions (`managed-members.sql`, new, plus the extreme section of `survivor.sql`), and a night-shift defect fixed in `daily-games.sql` on the way: its "today" seeds used bare `current_date` (UTC) while the reveal policies gate on America/Chicago — the exact seam its own +30 assertions test from the other side — so between 00:00 and 06:00 UTC the three "today is readable" assertions failed and, worse, a downstream FK violation aborted the suite midway (66 assertions now run where ~30 did). Verified failing identically on the parent commit with this batch stashed, so the red was the suite's, not this change's. Previously: **1,914 tests across 127 files**, all green in-session 2026-08-22 along with `npm run typecheck`, lint and `next build` — run after HUB-3's third pass. Previously: **1,907 tests across 127 files**, all green in-session 2026-08-22 along with `npm run typecheck`, lint and `next build` — run after HUB-3's affordance fix. Previously: **1,903 tests across 127 files**, all green in-session 2026-08-22 along with `npm run typecheck`, lint and `next build` — run after HUB-3. Previously: **1,892 tests across 127 files**, all green in-session 2026-08-22 along with `npm run typecheck`, lint and `next build` — run after HUB-2's visual pass. Previously: **1,890 tests across 127 files**, all green in-session 2026-08-22 along with `npm run typecheck`, lint and `next build` — run after HUB-2. Previously: **1,881 tests across 127 files**, all green in-session 2026-08-22 along with `npm run typecheck`, lint and `next build` — run after HUB-1. Previously: **1,875 tests across 127 files**, all green in-session 2026-08-22 along with `npm run typecheck`, lint and `next build` — run after AUTH-4's eight-digit correction. Previously: **1,873 tests across 127 files**, all green in-session 2026-08-22 along with `npm run typecheck`, lint and `next build` — run after AUTH-4 (§2.1j). Eleven are new and seven of them drive the real component under jsdom rather than a pure function, because the defect AUTH-4 was most likely to ship — verifying a signup code as type `email` — lives in the wiring, not in any function worth unit-testing. Both mutations were checked failing. Previously: **1,862 tests across 126 files**, all green in-session 2026-08-21 along with `npm run typecheck` and lint — run after WEEK0-1 (§2.1j); eight of them are new and the source scan among them was checked failing against the pre-fix file. `next build` was NOT re-run for that batch and did not need to be: it changes one `scripts/` emit and one test, no route, no component, no migration. Previously: **1,773 tests across 124 files**, all green in-session 2026-08-20 along with `npm run typecheck`, lint and `next build` — run after OPS-4b (§2.1h); seven of them are new and cover the cancelled-run path. The kill was also reproduced outside vitest, since that is the half a unit test cannot reach: a real `npx tsx` process under `bash -c`, SIGTERM to the shell and SIGKILL to the tree, and the id file still readable afterwards — which is exactly what the `if: cancelled()` step depends on. Previously: **1,316 tests across 98 files**, all green in-session 2026-08-18 along with `tsc` and lint, and `next build` compiles clean — run after the SURV-1…SURV-4 batch in §2.1g. The DB suite was **not** re-run for that batch and did not need to be: it changes no migration, no RPC and no policy, and `supabase/tests/survivor.sql`'s 27 assertions cover rules the UI now merely reports. *(**Superseded 2026-08-19.** This said the one `tsc` complaint, `LayoutProps` in `src/app/layout.tsx`, was Next's generated route types being absent until a build has run. True, and it made a bare `tsc --noEmit` look permanently dirty — so a REAL type error hid in the noise and reached a Vercel deploy on 08-19 after `npm test` and `npm run lint` both passed. `npx next typegen` generates those types in about a second without a build, and the check is now **`npm run typecheck`** (`next typegen && tsc --noEmit`), which is clean. Run it before pushing; CI has always run both steps and would have caught it, but not before a red deploy.)* Previously: **975 tests across 71 files**, all green in-session 2026-08-15 along with `tsc`, lint and `next build`, after the owner-report batch in §2.1e and the AUTH-2 proxy change. **257 DB assertions** against a real Postgres 16 cluster, 0 failed — 27 of them new in `supabase/tests/survivor.sql`, and three of those were rewritten after they passed for the wrong reason (the `raises` helper accepts any error, and the seed was refusing the pick on start-week rather than on the rule under test). Previously: **861 tests across 63 files**, all green in-session 2026-08-14 after the NFL and betting batches (the "659 across 47" here was 08-13's number and is superseded). Previously: **659 tests across 47 files**, `tsc`, lint and `next build` clean — all run in-session 2026-08-13 after the §4 pull-forward below, and green on CI for PRs #58/#59/#60. **155 DB assertions** (was 129), run in-session against a real Postgres 16 cluster rather than carried from CI; the 26 new ones were each checked to fail against the pre-fix schema. *(Run `npm ci` first: a stale `node_modules` fails two suites on missing deps and looks like a regression.)* |
| **Scheduler** | 111 completed runs. Reds to date: one watchdog firing correctly on a cold `job_runs` table, and runs #107–109 — the backup verification sequence, each a real defect, all closed. |
| **Regressions** | 0. Nothing correct was later undone (`KICKOFF_READINESS` §5). |
| **CFBD** | Tier 2, 30,000 calls/month, confirmed against ~10k of use. All 11 endpoints probed live and reachable, including `/scoreboard`. |
| **Model in code** | `2026.7.0` (PR #180, 2026-10-08) — no prior blend, K 0.35 (DECAY-2). Built on `2026.6.0` (healthy-succession coaching) and `2026.5.0`: tilt carry, `baseHfa` 3.0, centered team-HFA, portal fix, market-anchored tier recentre. *(This row read `2026.5.0` until 2026-10-08, one version stale.)* |
| **Database** | **81 migration files, 81 recorded rows, in sync — counted, not inferred.** Numbering runs to **0083** with the two known gaps, 0004 and 0060 (83 − 2 = 81). Verified live 2026-09-04 after **0083** (log bets for a member, LOGF-4 in §4) was applied ahead of its PR's merge; ordering was free both ways (a nullable column old code never writes, a function only the new proxy path calls, and two policies whose self branch is unchanged). Previously: **80 migration files, 80 recorded rows, in sync — counted, not inferred.** Numbering runs to **0082** with the two known gaps, 0004 and 0060 (82 − 2 = 80). Verified live 2026-08-28 after **0081** (managed seats) and **0082** (extreme survivor) were applied in order, ahead of PR #160's merge — the ordering that direction was load-bearing (SEAT-4 in §4: the new build's actions name arguments only these migrations create, while the old build's calls still match the recreated functions). Read back after applying: `managed_members` present with RLS on and 2 policies, `acting_user`/`is_managed_seat` present, `make_pick` at 5 arguments and `make_survivor_pick` at 4, `survivor_picks` on its six-column key, `survivor_pools.format` present with the one existing pool at classic, and both "admins read seat …" policies on `picks`/`survivor_picks`. Previously: **76 migration files, 76 recorded rows, in sync — counted, not inferred.** Numbering runs to **0078** with two gaps, 0004 and 0060 (78 − 2 = 76). Verified live 2026-08-20 after **0078** (LIVE-3/LIVE-4) was applied and read back: `games.last_play_at` present, `live_heartbeat` with **RLS on, 0 policies, 0 grants to `anon`/`authenticated`** — the same deny-all shape `api_call_log` uses — and the edge function beating into it within 9 seconds. Ordering was free both ways: a nullable column nothing read yet, and a new table nothing running touches. Previously: **75 migration files, 75 recorded rows, in sync — genuinely, and counted.** Numbering ran to 0077 with **two** gaps, 0004 and 0060 (77 − 2 = 75). Restored 2026-08-20 by filing MIG-1's missing migration as 0077, byte-identical to what production ran. *(Superseding, from earlier the same day:)* ⚠️ **74 migration files, 75 recorded rows — and the two numbers had not actually agreed for some time.** Verified live 2026-08-20 after **0076** (OPS-4b, §2.1h) was applied as `20260820195625`; it changes two rows in `job_runs`, no schema, so no advisor surface moved. Counting the directory rather than trusting the number that has been carried in this row: **the repo has 74 `.sql` files with gaps at 0004 AND 0060** — only the 0004 gap has ever been recorded here — and the live ledger has **75 rows**, one of which, `consensus_excludes_aggregates_per_market` (`20260819034059`), **has no file in the repo at all**. Both are tracked in §2.1h. The "74 files, 74 rows, in sync" this row claimed after 0075 was therefore wrong in both halves and happened to net out. Previously (and kept as what was believed): **74 migration files, 74 recorded rows, in sync** — verified live 2026-08-20 after **0075** (`crowd_signs`, FUN-10) was applied ahead of PR #103's deploy; ordering free (new table, nothing running reads it). Read back after applying: RLS on, 4 policies, 0 anon policies, 0 TRUNCATE grants to `anon`/`authenticated`. Previously: **69 migration files, 69 recorded rows, in sync** — verified live 2026-08-18 after **0071** (PRAC-1's three practice pools) was applied to `mjijyutmbtnwcjspozsx`. Ordering was free: new tables nothing in the running code reads. Verified after applying: all three present with RLS on, **0 policies** each — the same deny-all shape the answer-key tables use, and for the same reason, since each payload *is* an answer key — and **0 write grants** to `anon` or `authenticated`. Previously: **68 migration files, 68 recorded rows, in sync** — verified live 2026-08-18 after **0067, 0068, 0069 and 0070** were applied to `mjijyutmbtnwcjspozsx` in that order, ahead of the deploy carrying the three replacement games. **The order was load-bearing this time**, unlike the last pass: 0067 adds `games.home_conference`, and `sync-games` in the new build writes it — its `sink.upsert` throws on a PostgREST error, so deploying first would have failed the daily games sync on every run with *column games.home_conference does not exist*. All four are inert against the code that was running (two nullable columns, eight season rows nothing reads at runtime, and ten tables no old path touches), which is what made applying them first safe. Verified after applying: **12 CFB seasons** (2015–2026) with **exactly one `is_current`** — the invariant a ninth `true` row would break, taking `fetchCurrentSeasonWeek` and the whole slate down; both new columns present and **0 rows backfilled** into them, which is deliberate (filling them from `teams.conference` would destroy the distinction they exist for, unrecoverably); all **12 new tables** present with RLS on; the four answer-key tables (`tape_questions`, `chains_cards`, `dc_puzzle_groups`, `dc_facts`/`dc_fact_teams`) carrying **0 policies** — RLS on with no policy denies every row, which is the design rather than an omission; **0 write grants** to `anon` or `authenticated` across all twelve; and `tape_leaderboard`, `chains_leaderboard`, `dc_leaderboard` all executable by `authenticated` and **not** by `anon`. Security advisors show **8 new rows and both patterns are pre-existing**: five `rls_enabled_no_policy` INFOs on the answer-key tables — which is the design, the same deny-all shape `api_call_log` and `deleted_wagers` already carry — and three `authenticated_security_definer_function_executable` WARNs on the new boards, the definer-RPC pattern there are now 40 of, `gtg_leaderboard` among them. **Nothing new is anon-executable**: the nine anon findings are all the pre-existing `*_revealed` gates and none of the three new boards is in that list. No new advisor CATEGORY appeared. Locally, all 68 apply to a throwaway cluster with **381 pgTAP assertions passing, 0 failed**. **The three backfill jobs then ran green** (BF-4): games 3,968 → **10,378**, 2015–22 all carrying kickoff-time conferences, line coverage 95–100% per season, polls 15–16 weeks a season — and The Tape's eligible deck measured at **8,902 games** against the ~400 floor that would have forced a redesign. 2023–25 still show `home_conference` null, exactly as predicted, because the workflow passes no `--force`; tracked in DC-3. Previously: **64 migration files, 64 recorded rows, in sync** — verified live 2026-08-18 after 0064, 0065 and 0066 were applied to `mjijyutmbtnwcjspozsx` in that order, ahead of the deploy carrying GRP-1/GRP-2. The order was load-bearing between 0065 and 0066 only (Postgres refuses to use a new enum value in the transaction that adds it); all three are inert against the running code, which is why they went first rather than after. Verified after applying: all 3 new functions present, `add_group_member_by_name` executable by `authenticated` and **not** by `anon`, `search_group_candidates` likewise, `added_to_group` on the `notification_kind` enum, and its `notification_settings` row seeded enabled + default_enabled with `lead_minutes` 0 and the copy carrying `{{group}}` and `{{admin}}`. Security advisors show 3 new rows and they are all the pre-existing definer-RPC pattern (37 of them now); nothing anon-executable was added. Previously: **52 migration files, 52 recorded rows, in sync** — verified live 2026-08-15 after `0053_survivor_pools` was applied as `20260815044806`. Its ordering did not matter, unlike 0047's and 0052's: no old code reads `survivor_pools`/`survivor_picks` and no new code path runs before it, so it went in ahead of the deploy. Verified after applying: `groups_kind_check` accepts `'survivor'`, **0** TRUNCATE grants to `anon`/`authenticated` on either new table, `survivor_picks` grants only `SELECT`, 5 policies and 4 functions present, `create_survivor_group` executable by `authenticated` and not by `anon`, and **0** survivor groups created — the probe stopped on the sign-in guard rather than writing a row. Previously **51 migration files, 51 recorded rows, in sync** — verified live 2026-08-15 after PR #76 merged. 0049/0050/0051 were applied **before** the merge and 0052 **after the deploy was confirmed live**, which is the whole reason 0050 was split: 0050 only adds `is_current_user_admin()` and is inert against the old code, while 0052's revoke would have denied the running code's `select("is_admin")` and broken every admin gate. Deploy confirmed by `/ledger/stats` answering 200 in production — a route that exists only in the new build — not by a status badge. Verified after applying: **0 public tables grant TRUNCATE** to `anon` or `authenticated` (was 32), `is_current_user_admin` executable by `authenticated` and not by `anon`, `group_game_pick_counts` executable, `profiles.is_admin` no longer readable by `authenticated` while `display_name` and `timezone` still are, and twelve production routes serving 200 with `/admin` still returning its 404 body to an anonymous caller. Previously: **47 migration files, 47 recorded rows, in sync** — verified live 2026-08-14 after 0046/0047/0048 were applied to `mjijyutmbtnwcjspozsx` in that order, which was load-bearing: **0047 had to land before the code that stops sending `reason_tag` deployed**, or every bet insert would have failed the NOT NULL. Verified after applying: `deleted_wagers` and `scoring_plays` exist, `admin_remove_pick` is present, `bets.reason_tag` is nullable, `deleted_wagers` has no grant to either API role, and `scoring_plays` grants SELECT only. *(File count is 47 against numbers running to 0048 because **0004 does not exist** — a pre-existing gap, confirmed by counting the directory rather than trusting a number in this file.)* One thing that verification turned up and did not fix: **TRUNCATE is granted to `anon` and `authenticated` on every public table**, project-wide and pre-existing — see §6. Previously: **40 migration files, 40 recorded rows, in sync** — verified live 2026-08-13 after PR #58 merged and deployed. 0038–0041 were applied in order once the production build carried the code they depend on, which was the whole reason they waited: 0039 makes `join_group` return null on a bad code (the old action read that as success), 0040 revokes `is_admin` from anon while the old `fetchProfiles` still did `select("*")`, and 0041 renames a column the old `build-preseason` still wrote — which would have failed `preseason-refresh`, the job the Aug 26 checkpoint waits on. Verified after applying: join codes mint at 10 Crockford characters, `normalize_join_code('il o-1')` → `1101`, `group_join_attempts` exists deny-all, and anon can read neither `groups.join_code` nor `profiles.is_admin`. Before this pass it was 36/36, and 0034–0037 **are applied** — an earlier version of this row said 0034 and 0035 were "not yet applied to the live project" and gave the count as 32/32, and both were stale by the time they were written. It matters because two ticked rows depend on them: P1-1's re-pick fix *is* 0034 (`make_pick` confirmed carrying it live), and OPS-2's watchdog push needs 0036's enum value and 0037's `notification_settings` row — `notifyWatchdog` returns `{notified: 0, errors: 0}` when that row is missing (`notify-jobs.ts:375`), so it would have been a silent no-op. Both confirmed live, along with 2 admin push subscriptions for it to reach. The `0017` ledger gap (DB-3) was repaired 08-12. 0031–0033 add the push tables. `ratings` 138 @ wk0, `team_hfa` 138, `games` 888 (**wk0 = 8 Aug 29–30, wk1 = 91 Sep 3–7**), `rivalries` 29, `predictions` 0 and every week-0/1 game freezable, jobs running today. Advisors clean — the four findings are the intentional deny-all tables and the by-design definer functions. |
| **Model in production** | ✅ **`2026.5.0`, loaded 2026-08-19** — and not the stale-talent build Q1 authorised. Dispatched `preseason-refresh` (run **32301198359**, #285, 20:56 UTC, on `5bdfe1f`) and `verify-preseason` read the write back rather than trusting the exit code: **138** week-0 ratings, `model_version 2026.5.0` against code 2026.5.0, `team_hfa` **138 rows at 1 distinct `blended_hfa`**, `preseason_components` **138 with 0 `talent_stale`**, halves mismatched **0**, games already final **0**, `Done: 2421 rows loaded`. **The `blended_hfa` count is the tell that could not be faked** — production carried **70** distinct values that morning, which only an older build produces, so this is a fresh build rather than an old board relabelled. **`0 talent_stale` while the same run's probe still shows `/talent?year=2026` empty is CFBD-4/5 working as designed**: the composite is unpublished, the substitute is healthy, and a healthy substitute is READY rather than degraded — the season opens with the incoming class in the number instead of 2025's. Confirmed on the surfaces the same day: `/model` serves 2026.5.0 and renders the substitute note affirmatively, `/ratings` renders Off/Def. **One invariant is unevaluable and says so**: this project has never written a prior-season board, so the chain check has nothing to compare 2026 against — reported as a notice, not counted as a pass. **What it retires:** the Aug 22 force need never fire, and the Aug 26 checkpoint drops from emergency to re-verification. *(Kept below as what was believed until the load, not deleted — the row was accurate every day it was written and the escalation it describes is why the load was possible at all.)* Previously: ⚠️ `2026.2.0`. **Four versions behind**, pricing every cross-classification opener ~10 points toward the G5. Waiting on CFBD to publish 2026 talent; `preseason-refresh` retries daily and loads itself the first morning `--check` is green. **Talent is the only red gate** — confirmed against the Aug 17 11:15 UTC run, which prints one line per failing input and printed exactly one; returning production, portal, coaches, week-1 lines and the tier recentre all passed, and the build reached a full 138-team board on the 2025 file before refusing to load it. Since 2026-08-18 `cfbd-probe` prints the row count per input, so this row's claim stops being an inference. **Ends Aug 22 either way** — Q1 was answered yes that day and the escalation is in `jobs.yml`: from the 22nd the daily refresh loads the best build available rather than declining, so production stops being four versions behind whether or not CFBD has published. **Superseded 2026-08-19 by CFBD-5, in the better direction:** `--tune-talent-source` adopted the recruiting-class substitute on evidence, so once that merges the first daily refresh builds READY on the current classes — incoming freshmen included — and loads 2026.5.0 without waiting for the composite or the 22nd. The Aug 22 force remains as a backstop that should now never fire. |
| **The edge verdict** | b₁ = 0.035 (t = 0.84) for the model vs 0.987 (t = 22.81) for the market, n = 2611; flagged edges 49.2% ATS vs the close. Edges are **information, not bets** — and no model-accuracy work belongs in the next 17 days. |

**What's built:** slate, game page (live), pick'em with O/U + weekly grid +
weekly winners, betting groups + boards, ledger with reason-tag audit and units
curve, receipts, rankings, standings, recap, postseason ingestion + UI,
rivalries, watchability, movement charts, SP+/FPI/Elo side-by-side, `/model`,
`/rules`, `/me`, PWA manifest + icons, OG share images, CSV export, cover-flip
detection, job-run observability + watchdog.

**Phase 1 is ~92% built** (`audit/01-feature-inventory.md`). What follows is the
other 8% plus the deliberate deferrals.

---

## 2. Blocking Week 0 — do these first

Dated per `KICKOFF_READINESS` §10. **The code and docs in this section are
done as of 2026-08-13** — what remains is the owner-run items and the dated
watches, plus two migrations to apply.

### 2.1 Now (Aug 12–14)

- [x] **CFBD key — rotation declined, 2026-08-12, owner call.** The key was
      pasted into a chat transcript to run the Aug 12 probe and backtest. Not
      rotating is defensible and is recorded rather than nagged about: the key
      grants **read-only** public sports data on Tier 2, no writes, no personal
      data, no billing surface. The whole worst case is quota theft — someone
      burning the 30,000/month against an expected ~10,000 — and that failure is
      already instrumented: every call meters into `api_call_log`,
      `scoreboard-loop` throttles at 80% and refuses to poll at 95%
      (`scoreboard-loop.ts:100-112`). **What to watch instead of rotating:** the
      monthly call count on the admin freshness card. A jump toward 24,000 with
      no matching activity is the tell, and the consequence of ignoring it is
      degraded live scores on a Saturday, not a breach. Revisit only if the
      transcript is ever shared outside the account.
- [x] **P1-9a** `SUPABASE_DB_URL` set — **by the owner, 2026-08-12.** It had been
      empty in all 98 runs, so the weekly `pg_dump` had never executed and the
      append-only `predictions` / `picks` / `bets` had no copy beyond the 7-day
      PITR window — by elimination the largest open risk in the product. The
      secret existing is not yet proof the dump runs; the row below is.
      **Where it came from:** the **`Connect` button in the dashboard top bar**
      for project
      `the-cfb-slate` (ref `mjijyutmbtnwcjspozsx`, us-east-2) —
      `dashboard/project/mjijyutmbtnwcjspozsx?showConnect=true`. *Not* Settings →
      Database, which in the current UI holds only pool sizing; the strings live
      in the Connect modal. Take the **Session pooler** row (IPv4-compatible),
      **URI** tab:
      `postgresql://postgres.mjijyutmbtnwcjspozsx:[PASSWORD]@aws-N-us-east-2.pooler.supabase.com:5432/postgres`.
      The other two rows both fail here and fail confusingly: **Direct
      connection** resolves `db.<ref>.supabase.co`, which is IPv6-only while
      Actions runners are not, and **Transaction pooler** (6543) drops the
      session-level features `pg_dump` needs. Copy the host from the modal —
      the `aws-0-`/`aws-1-` prefix varies by provisioning date. Password: reset
      at Settings → Database → Database password if unknown; nothing else in
      this repo uses it (the app talks REST with the service-role key).
      Then GitHub → Settings → Secrets and variables → Actions → `SUPABASE_DB_URL`.
- [x] **`backup` is dispatchable, and can now fail.** It was cron-only
      (`0 15 * * 0`), so the secret above could not be verified until a Sunday —
      the next proofs being Aug 16, Aug 23, then **Aug 30, after launch**. Added
      to the `workflow_dispatch` list. Adding the dispatch surfaced the reason it
      mattered: the step ran `pg_dump … | gzip > file` under Actions' default
      `bash -e`, which is **not** `pipefail`, so a `pg_dump` that died on a bad
      password closed the pipe, gzip compressed nothing, the step exited **0**,
      and a 20-byte artifact uploaded as the week's backup. Now `set -o
      pipefail`, `gzip -t`, and an assertion that every one of the 11 tables
      emitted its `COPY` block. Verified against a stubbed `pg_dump` in all
      three modes: good → green, auth failure → red, partial → red naming the
      missing tables.
- [x] **The backup runs, proved on real rows.** Run #110, `jobs · backup`,
      green 2026-08-12 20:26 UTC: `wrote backup-20260812.sql.gz (16K, 11
      tables)`, artifact `db-backup` 14,261 bytes, 90-day retention. **P1-9a is
      closed** — the append-only `predictions` / `picks` / `bets` now have a
      copy outside the 7-day PITR window, which was the largest open risk in the
      product by elimination.
      **Three red runs (#107–109) and two silent misfires, five distinct
      defects** — an earlier note here said "five red runs", which conflated
      defects with runs and is corrected: two of the five never produced a red
      run at all, which was the point. Wrong task dispatched → a *green* run of
      `refresh-lines` (`run-name`, #42); `backup` unfindable at position 14 of
      20 → no run to look at (moved first, #43); unqualified pooler username
      (preflight, #45); `pg_dump` 16 against a 17.6 server (client major
      pinned, #46); and `postgresql-client-17` not installable from the stock
      image, which the PGDG fallback caught on its first real run. None of the
      three reds would have been *visible* a week ago — the step exited 0 with a
      20-byte artifact regardless.
- [x] **P1-9b — the scheduler now has a witness outside itself, 2026-08-13.**
      Proved on run #122, `jobs · backup`: `dead-man ping ok — backup
      (HTTP 200)`. **This was the only thing that catches the scheduler dying
      entirely** — `watchdogJob` cannot report its own death, and OPS-2's push
      is sent by that job, so a total stop takes both down. It is now the one
      alert that does not depend on this repo running at all.
      **Proven for `backup` only.** The other five slugs are configured but
      unobserved until their first cron fires — `watchdog` at 20:00 UTC,
      `refresh-lines` at 22:00, `sync-games` 09:00, `ratings-update` and
      `backup` Sunday, `keepalive` Sep 1. A slug that does not match its check
      now says so in the run log rather than passing silently, so the next
      firing of each is its own proof. **Watch that `watchdog` goes green
      tonight**; it is the one carrying the load.
      **Two wrong values first, and the failure mode is the point.** Run #120
      was green with the secret set and pinged nothing: `curl: (3) URL
      rejected: No host part in the URL` — malformed, never sent. Run #121,
      `(22) 404` — well-formed, delivered, but the value was an API key rather
      than the project ping key, which healthchecks answers identically to a
      missing check. Both runs were green, because `curl -fsS … > /dev/null ||
      true` discarded the outcome. **A dead-man switch that did not exist was
      indistinguishable from one that did**, which is exactly the defect the
      backup step above was fixed for. The step now reports (below), so #122
      is the first run whose green means anything.
      **The recipe, for when this is rebuilt.** `jobs.yml` pings
      `"$HEALTHCHECK_PING_URL/<task>"` —
      that is healthchecks' *slug* form, so the secret is the project's **ping
      key** URL, `https://hc-ping.com/<ping-key>` (Project Settings → Ping
      key), and **not** a check's UUID URL: a UUID with a task name appended
      matches nothing. **No trailing slash** — one makes every ping `//<task>`
      and 404s forever, silently.
      Six checks, each schedule type **Cron**, timezone **UTC**, slug exactly
      the task name, cron string copied from `jobs.yml`: `watchdog`
      `0 8,14,20 * * *` grace 2 h; `refresh-lines` `0 12,22 * * *` grace 2 h;
      `sync-games` `0 9 * * *` grace 2 h; `ratings-update` `0 13 * * 0` grace
      6 h; `backup` `0 15 * * 0` grace 6 h; `keepalive` `0 6 1 * *` grace
      48 h. Grace is not padding: Actions cron lags 5–30 min by design (the
      `jobs.yml` header budgets for it), so anything under an hour alerts on a
      healthy scheduler. **`watchdog` is the one that matters** — it pings
      3×/day, and the step is `if: success()`, so a red watchdog *withholds*
      its ping and that single check covers both "a data job went silent" and
      "the scheduler is gone". Do it first if only one gets done.
      Those slugs only, and **do not append `?create=1`.** All 24 task names
      ping, so auto-provisioning would create a check for each — 24 against
      the free tier's 20, at a default period nobody chose. An unmatched slug
      404s and is reported as a `::notice::`, which is the designed behaviour,
      not a gap.
      Route the alerts **anywhere but email**: P1-8 below is the evidence —
      nine delivered failure emails, zero opened. Everything but SMS, voice
      and WhatsApp is on the free tier (ntfy, Telegram, Pushover, Discord,
      Slack all qualify); the requirement is a channel that is not the GitHub
      notification stream, the same reasoning that produced OPS-2.
      **Verify without waiting on a cron:** `backup` is dispatchable and
      read-only, so dispatch `jobs · backup` and read the Dead-man ping step —
      `dead-man ping ok — <task> (HTTP 200)` on success, and a `::warning::`
      naming the URL's required shape when the request never lands. That
      reporting is what made #120 and #121 diagnosable in one run each; before
      it, all three runs looked the same from the outside.
- [x] **P1-8 — answered 2026-08-13, and the answer changes P1-9b's shape.** The
      Aug 10 email **arrived**: `Run failed: jobs - main (de8e7f2)`, 09:26 UTC,
      inbox, "Failed in 19 seconds" — the watchdog on a cold `job_runs` table,
      exactly as described. So the channel works.
      **It is also still unread, and so are eight others** from Aug 10–12,
      including all three `jobs · backup` failures. Nine delivered alerts, zero
      opened. They arrive in a stream of a few hundred GitHub notifications and
      look identical to a Vercel build comment. An alert channel that delivers
      into a place nobody reads is not much better than one that does not fire,
      which is why OPS-2 below was built rather than just ticking this row.
- [x] **OPS-2 — the watchdog buzzes a phone**, 2026-08-13. A fifth notification
      kind (`watchdog`, migrations 0036/0037 — split for the enum reason
      0032/0033 were), sent to admins from inside `watchdogJob` immediately
      before it throws. Deduped on the **UTC date**, not the run: the watchdog
      fires 3–4× daily, so keying on the problem alone would nag until the job
      recovered. Swallows its own errors, so a push failure can never replace
      the fault it is reporting — asserted in a test, along with the admin
      audience and the no-admins/no-keys/switched-off paths. 8 tests.
      **Explicitly not a replacement for P1-9b**, and the code says so.
- [x] **P1-8 — the original row, superseded by the answer above.** This is the
      question; the ticked row three above it is the answer, recorded 2026-08-13
      (the Aug 10 email arrived, and eight others did too, all unread). The box
      should have been checked in that commit and was not — ticked 2026-08-14 on
      re-reading, with the duplicate left in place rather than deleted so the
      question it asked stays legible. · human, done
- [x] **P0-4** Run 2026-08-12: `ratings` **138** rows, all week 0, all
      `2026.2.0` (expected ~136 ✓, and it confirms the four-versions-behind
      row above); `team_hfa` **138**; `line_snapshots` **808**. Also
      `preseason_components` 138, `system_ratings` 138, `poll_rankings` 25,
      `games` 888. The season is ingested and bootstrapped.

### 2.1b Found in the live database, 2026-08-12

- [x] **DB-1 — cleared.** Every one of the **99 week-1 games** carried **three
      frozen `predictions` rows** — 297 total, from three `load-preseason
      --bootstrap` runs on Aug 5 15:38, Aug 5 16:26 and Aug 7 04:44 at model
      versions `2026.1.0`/`2026.2.0`/`2026.3.0` (the duplication the changelog's
      Operations note warns about). `freezeJob` drops any game already carrying a
      frozen row (`jobs-core.ts:1004-1008`), so the Thursday freeze before the
      openers would have returned `{frozen: 0, already_frozen: 99}` **and gone
      green** — shipping Week 1 receipts computed on Aug 5 against Aug 5 lines,
      keeping 2026.5.0's tier recentre out of the openers entirely, triple-counting
      every game in the grader, and leaving `total: 57.0` (audit bug #4's constant)
      inside the receipts table.
      **Migration `0028_clear_bootstrap_predictions.sql`, applied 2026-08-12:**
      297 → 0, scoped to season 2026, unstarted games, the three superseded model
      versions, and ungraded rows only, with a guard that aborts above 3 rows per
      game. `predictions` is now empty and all 99 games are freezable. The
      append-only guarantee is restored rather than bent — every receipt in the
      table from here was written by a freeze.
- [x] **DB-2 — withdrawn. There was no defect.** An earlier pass called 400 of
      the 808 `line_snapshots` rows duplicates. **That was wrong:** the grouping
      key omitted `provider`, and the pairs are DraftKings and Bovada captured at
      the same instant with genuinely different numbers (−28.5 vs −25.5 on the
      first game checked). Grouped on the full column set there are **zero**
      duplicates. That is a two-book consensus working exactly as designed, and
      the table was left untouched by 0028. Recorded rather than deleted, because
      a wrong finding that reached a merged PR is worth more visible than tidy.
- [x] **DB-5 — Week 0 is a week again.** CFBD merged it into week 1: 99 games
      across Aug 29–Sep 7, two Saturdays and ten days in one bucket, which put
      the Sep 5 Georgia opener on the same slate as games played the weekend
      before and gave that slate seven day-tabs. Since every surface keys on
      `week`, the split belongs at ingest: `scripts/lib/weeks.ts` (pure, 9 tests)
      finds the largest gap inside an over-long week 1 and assigns the earlier
      cluster to week 0 — derived from the kickoffs, not dated to 2026, and a
      no-op in seasons CFBD labels correctly. Wired into `sync-games.ts`;
      backfilled onto the stored rows by
      `0029_backfill_week_zero.sql` (applied — seam at the 4.83-day hole before
      Sep 3, **8 games → week 0, 91 stay in week 1**).
      Also: the eight `week >= 1` route validators that would have 404'd the new
      slate are now one shared `src/lib/week-range.ts` (`UX-17` aligned their
      numbers; this removes the copies), and the week selector offers Week 0 only
      when the season has one (`minWeek` on the cached season pointer).
      **Follow-up:** the board moved with its games — see DB-6.
- [x] **DB-6 — the crew's board follows its games to Week 0.** The one
      `group_week_config` row sat at week 1 with four handpicked games —
      TCU/North Carolina, Virginia/NC State, Stanford/Hawai'i, UNLV/Memphis —
      **all of which kick Aug 29–30**, so 0029 moved every one of them to week 0.
      It was always a Week 0 board; there had been no Week 0 to file it under.
      Left alone it misfiles both ways: `group_week_games_for` resolves a
      handpicked board from `group_week_games` and never re-checks `games.week`
      (`0020:175-182`), so the board would render Aug 29 games under a "Week 1"
      heading beside a slate starting Sep 3. `0030_move_board_to_week_zero.sql`
      (applied) moves the config and its pins together — copy the parent, move
      the children, drop the old parent, because the composite FK forbids
      updating either table alone — keeping mode, markets, conference, min-picks
      and `updated_by` exactly as set. Verified: board at week 0, 4 pinned games,
      all `games.week = 0`, unlocked.
- [x] **DB-7 — Week 1 board created, full slate.** `group_week_config` for
      (2026, week 1, regular): `selection_mode = full_slate`, markets
      `[spread, total]`, min-picks 0 — matching the Week 0 board. Written as
      ordinary app data, not a migration: a migration inserting one group's
      config would be meaningless on a fresh project where that group UUID does
      not exist. Verified via `group_week_game_ids`: **resolves to all 91 games**,
      0 materialised, which is correct for `full_slate` while unlocked — the
      `freeze-groups` job materialises `group_week_games` and stamps `locked_at`
      at the first kickoff (`0020:175-190`).
      **Two consequences worth watching.** 91 games × 2 markets = 182 pickable
      legs per person; `min_picks_per_week` is 0, so nobody is *required* to
      pick, but the board page is now long. And this is the realistic load case
      for `09:P-10` (board picks-query collapse) and for the `09:P-16` rehearsal
      — seed week 1, not a 10-game week.
- [x] **DB-3 — `0017_rivalries_seed` recorded in the ledger**, 2026-08-12.
      The seed had reached the database by some other path (29 rivalries live)
      but had no row in `supabase_migrations`, so a `db push` against a fresh
      project or a restore would not reproduce this database from the repo.
      Repaired by recording version `20260806061800`; 32 files now match 32
      recorded rows. **Correction:** an intermediate version of this entry
      claimed re-running the seed would duplicate rows or hit a constraint. It
      would not — the insert carries a `where not exists` guard on the pair in
      both directions. That was a grep for `on conflict` finding nothing and
      concluding the worst.
- [ ] **DB-4 — no postseason rows** (`games` is 888, all `season_type =
      'regular'`). Expected — CFBD publishes bowls in December — but it means
      the postseason ingestion path shipped in `§23 #35` has never run against
      real rows. Re-check in November. · watch

### 2.1c Found in the scheduler, 2026-08-13

- [x] **SCHED-1 — the notification crons had never been able to fire.**
      `jobs.yml` declared six of them — `0 15 * * 6`, `0 18 * * 6`,
      `0 22 * * 4,5` for `notify-picks-due` and `45 15 * * 6`, `15 19 * * 6`,
      `15 23 * * 6` for `notify-log-bets` — and **none of the six appeared in
      the `Resolve task from schedule` case.** Each resolved to
      `task=unknown`, fell through the `Run job` case to
      `*) … exit 1`, and went red. `workflow_dispatch` was broken the same
      way: both tasks were offered in the dropdown but had no `Run job`
      branch, so a manual run failed too. Net: **six red runs a week and not
      one notification ever sent.**
      PUSH-3 and PUSH-9 are ticked above and both are honest — the delivery
      path really was verified end to end on a real iPhone, and
      `run-job.ts:39-40` really does register both jobs. What was missing was
      the wiring between the cron and the job, which is the one seam neither
      the iPhone test nor any unit test crossed. **Week 0's picks-due nudge
      would not have gone out.**
      Fixed by adding both mappings to the resolve case and both task names to
      the shared `run-job.ts` branch. **It was ~9 days from catching itself:**
      `watchdogJob` began covering these two jobs on 08-12 (PUSH-10), gated on
      a scheduled game inside the next week, so it would have gone red for the
      first time around Aug 22 — the gate working exactly as designed, just
      later than reading the file.
      Guarded by `scripts/lib/jobs-yml.test.ts`, which parses the workflow the
      way bash reads it and asserts every cron resolves to a task, every task
      has a command, and no two tasks claim one cron string. Verified against
      the pre-fix file: 6 orphan crons before, 0 after.

### 2.1d Found in the NFL lane, 2026-08-14

The NFL preseason has been running for a week, which makes it the first real
traffic any of this machinery has carried. Everything below was found by reading
the live database and `jobs.yml` together, not by reading either alone — which
is the same seam `SCHED-1` sat in.

- [x] **PUSH-11 — the scheduled push cannot send, and never could.** Wired
      2026-08-14: the three keys now sit in `jobs.yml`'s `env:` block.
      **Guarded so it cannot come back**, and the guard is the interesting part —
      `jobs-yml.test.ts` now reads the required key names *out of
      `pushConfigured()` itself* rather than hardcoding them, so adding a third
      required key to `push.ts` fails the workflow test instead of silently
      disabling scheduled push a second time. Checked failing against the
      pre-fix file: both keys reported missing.
      **Not verified end to end from here**, deliberately. The proof is a
      dispatch of `jobs · notify-picks-due` returning something other than
      `{"skipped": "no vapid keys"}` — but that job sends real pushes to real
      crew members with open picks, and firing it to satisfy a checkbox is not
      mine to do. Dispatch it against this branch, or let the first scheduled
      run be the proof, and read `job_runs.detail`.
      *(Secret names are `.env.example`'s. If repo settings use different ones,
      only the `${{ secrets.… }}` side changes — the left-hand names are what
      `push.ts` reads. A wrong name degrades to today's skip, not a red run.)*
      `jobs.yml`'s `env:` block passes five secrets and **none of them is a VAPID
      key**, so `pushConfigured()` (`src/lib/push.ts:58`) is false in every
      Actions run. Live proof, not inference: `notify-picks-due` on 08-13 22:36
      returned `{"skipped":"no vapid keys"}`.
      **This takes OPS-2 down with it.** `notifyWatchdog` opens with
      `if (problems.length === 0 || !pushConfigured()) return {notified: 0,
      errors: 0}` (`notify-jobs.ts:370`) — so the watchdog's phone buzz, the
      thing built *because* nine failure emails went unread, silently sends
      nothing and reports success. OPS-2 has never had a chance to fire (the one
      red watchdog run is 08-10, three days before it shipped) and could not have
      if it had.
      **PUSH-3/PUSH-9 are not wrong.** The iPhone test went through the Vercel
      app, where the keys *are* set; nothing ever exercised the Actions
      environment. Exactly SCHED-1's shape — a path verified end to end on both
      sides of a seam nobody crossed.
      **The secrets already exist** — owner confirmed 2026-08-14, and push does
      send from `/admin` and the `/me` test button. That is not a contradiction,
      it is the reason this was invisible: an Actions secret is not an
      environment variable until the YAML maps it, and `/admin` runs on Vercel,
      which has its own env. So the two verified paths and the broken one never
      touched.
      Fix is therefore **three lines of `env:` in `jobs.yml`** and nothing else —
      `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`, each
      `${{ secrets.… }}`. Cheapest item on this list by some distance.
      **Do it before Week 0**: it is the alerting channel P1-8 concluded was
      needed. · XS
- [x] **NFL-22 — the watchdog is blind to the NFL, including to NFL liveness.**
      Fixed 2026-08-14. Both gates now read `seasonIdsForYear(SEASON)` — the
      helper that already existed for exactly this — and four NFL jobs joined
      the verdict: `nfl-sync-games` (30 h), `nfl-refresh-lines` (26 h),
      `nfl-lines-close` and `nfl-grade` (80 h).
      **Why those two get 80 h and the notify jobs could not get a horizon at
      all**: the NFL ingest jobs are *chained onto their CFB counterparts* in
      the `Run job` case, so they fire daily year-round with no offseason
      silence to tolerate, and the two with their own crons have a widest real
      gap of 72 h (Fri→Mon for grading, Mon→Thu for the close pass). 80 leaves
      Actions' 5–30 min lag room without blunting the check. All four record an
      `ok` run when they no-op, which is what makes an absence check mean
      anything for them.
      The new fields are **optional**, so the change cannot make a caller that
      never read the NFL start going red — asserted. `detail` now also reports
      `leagues`, because before this the CFB-only gate and a correct one looked
      identical from outside. 6 new tests, 43 in the file.
      *(Still not watched: the `scoreboard-loop-nfl` idle marker. It is an
      `idleSkip` bookkeeping row rather than a job, and `scoreboard-loop` itself
      is already checked.)*
      `watchdogVerdict` checks `refresh-lines`, `sync-games`, `scoreboard-loop`,
      `notify-picks-due`, `notify-log-bets` and nothing else; the live
      `detail.checked` confirms it. None of `nfl-sync-games`,
      `nfl-refresh-lines`, `nfl-lines-close` or `nfl-grade` is watched, so any
      of them can go silent without a red run.
      **The worse half is not the missing rows.** Both gates inside
      `watchdogJob` are `.eq("season_id", SEASON)` — CFB only
      (`jobs-core.ts:247-260`). The scoreboard check only fires when a **CFB**
      game is live, so through the whole NFL preseason — the only football being
      played right now — the freshness check that exists to catch a dead live
      layer is switched off. It will be switched off again for every NFL-only
      Sunday of the regular season.
      `NFL-6` records "watchdog rows for NFL job ages" as deferred, which is the
      cheap half; this gate is the half that matters and was not written down
      anywhere. · S–M
- [x] **NFL-23 — the close-pass crons missed the slot the preseason kicks in.**
      Fixed 2026-08-14. Seven cron entries added and `45 23 * * 0,1,4,6` widened
      to `* * *`; every addition closes a named slot that exists in `games`, and
      the set was verified by query rather than by reading it — coverage goes
      from 29 of 49 preseason and 39 of 272 regular-season games *uncovered* to
      **zero**, excluding 24 rows stamped Sun 05:00 UTC that are week-18 and
      flex placeholders rather than real times.
      The tell: preseason kicks at 23:00 and 23:30 UTC, i.e. **before** the
      23:45 pass, and `--burst` filters `start_ts > now()`, so a game that has
      already kicked can never be picked up afterwards.
      **Two corrections to how this row was first written, both mine.**
      *(a) The counts were 30 and 40.* My coverage query did day-of-week
      arithmetic without wrapping the week, so a Saturday-night cron was scored
      as not covering a Sunday-morning kick. Redone with minutes-mod-10080: 29
      and 39. The shape of the finding survived; two of its numbers did not,
      which is why they are restated here rather than quietly edited.
      *(b) "Four games never got a line at all" was true and misleading.* Those
      four have zero snapshots, but the daily non-burst chain
      (`refresh-lines → nfl-refresh-lines`) had run exactly once at that point
      and skipped, so the absence is mostly a one-day-old-wiring artifact. The
      chain snapshots the whole earliest unplayed week twice a day — the 08-14
      12:41 run wrote 10 rows covering tonight's kicks — so upcoming games do
      get a line. **What these crons actually buy is a capture near kickoff**,
      i.e. a real close and therefore real CLV, not the difference between a
      line and no line. Recorded because the stronger claim reached a commit
      message. · S
- [x] **OPS-19 — every idle skip reached `job_runs` as the same flat "idle".**
      Found and fixed 2026-08-14 while trying to explain why `nfl-refresh-lines`
      reported `idle` 35 minutes before a kickoff. `idleSkip` returned a bare
      boolean and both callers turned it into `{"skipped": "idle"}`, so the row
      a human reads could not tell **`next_game_gt_7d`** — a correct offseason
      no-op — from **`no_scheduled_games`**, which during a bootstrap is a real
      fault wearing a green run. The console log had always distinguished them;
      nothing that survives the run did.
      Now returns the reason string, still truthy, so every call site is
      unchanged (`scoreboard-loop`'s `cfbIdle && nflIdle` included). 1 new test
      asserting the two reasons differ, and the two existing `toBe(true)`
      assertions tightened to name their reason.
      *(This did not explain the 23:25 run — that window has manual runs
      interleaved with scheduled ones and I could not attribute it honestly.
      The observability gap is real and fixed on its own merits; the anomaly is
      left unexplained rather than given a story.)* · S
- [x] **NFL-24 — withdrawn 2026-08-14. There was no mismatch, and the error was
      mine.** This row claimed `NFL-4`'s "TNF Sep 10 — close pass at 23:45 UTC
      Thu" contradicted the stored kickoff. Checked against ESPN directly
      (`scoreboard?dates=2026&seasontype=2&week=1`): the feed returns event
      `401872656` at `2026-09-10T00:20Z`, **character-identical to the stored
      row**, so the ingest is right.
      What I got wrong was assuming one game. Week 1 opens with **two**
      standalone night games, and they are not the same fixture:
      New England at Seattle kicks Wed Sep 9 8:20 pm ET (Thu 00:20 UTC), and
      San Francisco at the Rams kicks **Thu Sep 10** 8:35 pm ET (Fri 00:35
      UTC). `NFL-4` names the second one, and a Thursday 23:45 UTC pass lands 50
      minutes before it — exactly as that row intended. I read "the opener" into
      a row that never said it.
      **One real thing came out of the wrong finding**: the Wednesday opener
      genuinely had no close pass, because nothing in the old cron set ran on a
      Wednesday. `NFL-23`'s widening of `45 23 * * 0,1,4,6` to `* * *` covers it
      (Wed 23:45 → Thu 01:25). Recorded rather than deleted, because a wrong
      finding that reached a commit message is worth more visible than tidy —
      the same reason `DB-2` is still in this file. · withdrawn
- [x] **SCORE-1 (residue) — the scoring timeline has never seen a live game.**
      **It has now, and it works.** Checked 2026-08-15 against the preseason
      slate: **63 scoring plays across 10 games**, newest written minutes
      earlier, with three games still live. The job, its ESPN summary parsing
      and its `gamesNeedingScoring` gate are all exercised against real rows.
      That also made `NFL-18` a read rather than a build. Original note:
      `scoring_plays` is empty for **both** leagues. Not a defect: SCORE-1
      merged 08-14 16:17 and the only NFL live window so far closed 08-14 04:00,
      so the 78-tick loop that ran through it was running the previous code. It
      means the job, its ESPN summary parsing and its `gamesNeedingScoring` gate
      are unobserved against real rows — the same status `observe-scoreboard`
      has for CFB, and with the same remedy: watch one, once. · watch
- [x] **NFL-25 — no NFL venues, so no venue line on the card.** Fixed
      2026-08-14 in `nfl-sync-games`, and the fix was smaller than the finding:
      **`parseEvent` has always extracted the venue** — `espnId`, `name`,
      `city`, `state`, `indoor` — and the job simply never wrote it. Venues are
      upserted *before* games, because `games.venue_id` is a foreign key and a
      game carrying an id with no row behind it fails the insert.
      Ids go through `nflVenueId`, the same offset scheme team ids use, so an
      ESPN stadium cannot land on a CFBD one. Logic lives in a pure
      `nflVenueRow` in `scripts/lib/nfl.ts` rather than inline in the script,
      with 6 tests.
      **This does not unlock weather, and that is a feed limit, not an
      oversight.** ESPN's scoreboard venue carries a name, a city, a state and
      `indoor`, and **no coordinates**. `weatherJob` needs
      `latitude`/`longitude`, so NFL weather stays exactly where `NFL-6` has it,
      blocked on a source of coordinates. `dome` takes `indoor` because the
      column is NOT NULL and that is the honest answer; everything else stays
      null rather than invented — there is a test asserting the coordinates are
      *absent*, so a later change cannot quietly fill them with something
      plausible.
      **Verified against real ESPN JSON, not a fixture**: week 1 gives 16 games,
      16 distinct venues, every id ≥ 100000, Ford Field `dome: true`, Lumen
      Field `dome: false`, and the Melbourne Cricket Ground row that the
      international game needs. **Not run against production** — the sandbox
      proxy 403s the API from `node` (curl works, Actions works), so the next
      scheduled `sync-games` is what actually writes these rows. · S

### 2.1e Owner report from using the site, 2026-08-15

Seven items, reported by the owner while using the live site rather than while
reading it. Six landed in this commit; what is left open is one apply and two
deliberate deferrals, each recorded below with what it would take.

- [x] **DB-8 — migration `0053_survivor_pools.sql`.** **Applied to
      `mjijyutmbtnwcjspozsx` 2026-08-15**, recorded as `20260815044806`. Ordering
      did not matter here, unlike 0047 and 0052: nothing in the old code reads
      the new tables and nothing in the new code path runs before the migration,
      so it went in ahead of the deploy.
      Verified live afterwards, not assumed: `groups_kind_check` reads
      `kind = ANY (ARRAY['pickem','betting','survivor'])`; **0** TRUNCATE grants
      to `anon` or `authenticated` on either new table (0049's posture holds for
      tables added after it); `survivor_picks` grants `SELECT` and nothing that
      writes; 5 RLS policies and all 4 functions present;
      `create_survivor_group` executable by `authenticated` and **not** by
      `anon`. A probe call confirmed the definer body runs and stops on its
      sign-in guard — `execute_sql` has no `auth.uid()` — leaving
      `groups where kind = 'survivor'` at **0 rows**, so nothing was created in
      production to test it.

- [x] **AUTH-1 — sign-up failed with a bare red `{}`.** The `{}` is
      `JSON.stringify` of a `Response` object: `@supabase/auth-js` builds the
      message for every 5xx with `_getErrorMessage(error)` passing the response
      rather than its parsed body (`dist/main/lib/fetch.js:34-42`), and a
      `Response` has no own enumerable properties. So **any** 500 from GoTrue
      arrives with its reason discarded, which is why reading our own code would
      never have found this.
      Two live causes sit behind it: the invite-only trigger (`handle_new_user`,
      0002) raising for an address not on `invite_allowlist` — which aborts the
      `auth.users` insert and returns 500 `unexpected_failure`, the raise message
      lost — and a custom SMTP sender that cannot authenticate, also a 500.
      `LoginForm` now identifies a brand-new address *before* the signup path, by
      asking for a sign-in with `shouldCreateUser: false`: an existing account
      gets its link from that call, and anything else comes back as a clean 422
      `otp_disabled`. A 500 is then attributable by which call raised it. Costs
      no extra email — the probe only sends when the account already exists.
      Pinned by `LoginForm.test.tsx`, including that the rendered string can
      never be `{}` or empty.

- [x] **AUTH-2 — Supabase revokes the session about once a day; "it's not
      keeping me logged in on a device forever anymore".** Not a cookie
      lifetime and not a code bug: **refresh-token rotation with reuse
      detection** is on, so replaying any already-used refresh token revokes the
      **whole token family**, including the token that is currently valid.
      Proven in the live auth logs, not inferred — three in one evening:
      `22:33:13 "Possible abuse attempt: 41"`, `02:19:59 "…: 42"`,
      `02:22:40 "…: 57"`, all `refresh_token_already_used`, all 400. The kill is
      visible in the table too: token 55 was the live token and its `updated_at`
      is stamped `22:33:13`, the same instant token 41 was flagged — flagging the
      old one revoked the live one. Then a **108-request storm** 23:23–23:25
      replayed the dead token from **ten different Vercel IPs plus the phone**,
      and the owner gave up and requested a fresh magic link at 02:22:51.
      Two things feed it. The replayed tokens are **stale, not concurrent** —
      token 42 was created 08-13 05:24 and presented again 08-15 02:19, two days
      later, from a Vercel IP, so some client sent a two-day-old cookie. And the
      app had **far too many independent refreshers**: 629 `/user` calls in one
      hour, because the proxy ran `getUser()` on every matched request *and*
      `/api/ticker` and `/api/slate` each call it again. Almost certainly why it
      started recently — the 30s ticker, the moving home page and the live slate
      all landed in the last few days, and each is another serverless instance
      presenting the cookie. *(That last sentence is inference. The revocations
      are not.)*
      **Ruled out with evidence:** time-boxed sessions are **off** (`not_after`
      null on all four rows in `auth.sessions`), so no expiry setting is doing
      this; `createBrowserClient` is a singleton in the browser, so it is not
      duplicate client instances; and the 400-day cookie config is correct.
      **Fixed by a project setting, not by code: "Detect and revoke potentially
      compromised refresh tokens" was unchecked by the owner 2026-08-15.**
      Raising the reuse interval instead would only have covered refreshes
      colliding within seconds, and the tokens here were hours and days old. The
      trade — a stolen refresh token stays usable until sign-out — is the one
      this product already made when it chose invite-only with 400-day sessions.
      **Not yet confirmed by a clean week.** The proof is `auth_logs` carrying no
      `refresh_token_already_used` for several days across a real
      sleep/wake cycle on the phone; until then this is "the mechanism is
      removed", not "observed fixed". Query:
      `select count(*) from logs where source='auth_logs' and
      JSONExtractString(event_message,'error_code')='refresh_token_already_used'`.
      *Landed on the code side 2026-08-15 and neither half fixes it alone:*
      `/api/*` is out of the proxy matcher (those routes build their own client
      from the same cookies, so the proxy's pass was a second GoTrue round trip
      per poll), a request with no `sb-…-auth-token` cookie no longer constructs
      a client at all, and the proxy stopped overriding `maxAge` on every cookie
      @supabase/ssr hands it — that override was rewriting ssr's `maxAge: 0`
      **deletions** into 400-day empty cookies, and was redundant besides, since
      ssr's own defaults have been 400 days since 0.10. `src/proxy.test.ts`
      pins the matcher, because re-including `/api` later would double the auth
      traffic again and nothing would look broken.

- [x] **BRAND-8 — renamed to The Slate.** The product has carried the NFL since
      v1.0. Wordmark, manifest, title template, OG cards, share card, push
      payloads, service worker, export filenames and the iOS splash. `npm run
      brand` re-ran for the splash wordmark only; **the icon artwork was not
      touched**, per AGENTS.md. `docs/BRAND.md` records it at the top.

- [x] **GRP-4 — the Groups tab showed preseason weeks as regular-season weeks.**
      Reported as "preseason week 2 is listed as week 2, with the first set of
      games not on week 5". The group pages carried `?week=` and took the season
      *type* from the live calendar pointer, which in August is `preseason` — so
      the number was right and its meaning was wrong, every week link stayed
      inside a four-week season type, and the regular season was unreachable
      because nothing in the group UI could change the type. `/slate` has carried
      `?st=pre|post` since NFL-6; `src/lib/group-weeks.ts` makes that shared and
      the chevrons now walk one ordered calendar across the boundaries. It also
      surfaces a rule that had been invisible: `set_group_week_config` refuses
      `preseason`, so an August admin was sent to a page whose save could only
      throw.

- [x] **GRP-5 — survivor pools.** A third `groups.kind` (0053), CFB by
      conference and NFL league-wide. Elimination is derived, never stored;
      a tie is a strike; a missed week is a strike only once every game in it
      has kicked off. 27 DB assertions and 13 unit assertions.

- [x] **SCORE-2 — box scores on the game page**, pregame, live and final,
      derived from `scoring_plays` (0048) with no new table, feed call or job.
      Quarters that do not sum to the scoreboard are footnoted rather than
      reconciled by parking the difference somewhere plausible.

- [x] **UX-39 — the cover strip reads a bet, and lost its big number.** Live it
      was gated on a pick'em pick, so a card with money and no pick glowed green
      with no word on it; it now ranks a bet over a pick, matching `tintFor`. The
      18px signed margin and the totals room line are gone, and the tail that
      says what you hold went from 10.5px/75% to 13px at full weight — it was
      smaller than the crew line beneath it. The home hub's position rows render
      the same strip; they had the aura and no word.

- [x] **UX-40 — the ticker highlights the leader**, in weight and brightness
      rather than colour (colour is already spent on your own verdict). A tie
      highlights neither side, which is why `leadingSide` returns null rather
      than defaulting.


### 2.1f Owner report, 2026-08-15 — the last game of a slate never graded

- [x] **GRADE-2 — the last game of every slate was ungraded until the scheduled
      backstop.** Owner report: three bets on the NFL preseason Friday slate,
      two graded within minutes, the third — ATL +3.5, the game that finished
      last — still open four hours later.
      **`applyScoreboard` grades the board it just polled, and the loop only
      polls a league while `activity()` says something is live.** Those two
      facts collide on exactly one game per slate: the instant the last game
      flips to `final`, `activity` returns `idle`, `nflScoreboardJob` stops
      being called, and the tick that would have offered that game as
      `"completed"` never runs. `gradeGames` has no other caller. The two games
      that finished earlier were graded on a tick where a third was still live;
      the last one had nothing to keep the loop looking.
      Ruled out first, each with the query that ruled it out: the game **is**
      `final` at 7–27 with four line snapshots; the bet has a valid side and
      line, so the grader's spread branch settles it; and ESPN's
      `dates=20260814` board still returns all three as `STATUS_FINAL`, so it is
      not board membership. Timing agrees — that game's last scoring play was
      written at 01:52:51 against 01:49:44 for the other two.
      **Fixed by sweeping `gradeSeasonFinals` at the three moments that close
      the hole**: on the live → idle edge inside a run (the exact tick the last
      game finished, ~30s), at the end of a run (a game that finals between the
      last tick and the deadline), and at the start of every run *before* the
      idle guard returns (a game that finals in the gap between runs). Every
      query inside filters `result is null`, so a sweep with nothing to do is
      one games read and three empty ones — `grade-at-final.test.ts` pins that
      the expensive `line_snapshots` read is skipped entirely.
      `nfl-grade` also moves from `30 13 * * 1,2,5` to daily. GRADE-1 already
      made it a backstop; the night this was reported had **six
      `scoreboard-loop` runs die without writing `finished_at`**, which is
      precisely when the backstop carries the load, and on the old cadence a
      Friday-night bet waited until Monday.
      *One bet is still ungraded in production* — bet 17. Settling it needs
      either a `jobs → nfl-grade` dispatch or the daily cron's first run; a
      direct `update` was attempted and blocked by the sandbox classifier.

- [x] **OPS-4 — six `scoreboard-loop` runs are stuck at `running`.** 08-14
      20:18, 21:13, 22:09 and 08-15 02:59, 03:50, 04:39 all have `status
      'running'` and a null `finished_at`; the two that completed (23:10, 01:43)
      are the ones that had live games. A run that dies without writing its
      finish is not distinguishable, in `job_runs`, from one still going — and
      the watchdog reads exactly that table to decide whether a job has gone
      silent, so this is a hole in the thing that is supposed to notice holes.
      First suspect is the hourly cron overlapping a `--minutes 63` loop and
      GitHub cancelling the older run, which would leave the row exactly like
      this. Not yet confirmed; the Actions run list will say. · **S**
      **Fixed 2026-08-19. The suspect was right and it was confirmable from
      `job_runs` alone** — the Actions list was never needed. A run is stuck
      exactly when the next one starts before it ends: 03:50 stuck / 04:39 ok,
      10:17 stuck / 11:15 ok, 20:31 → 21:28 → 22:30 all stuck with 23:28 ok.
      `jobs.yml` sets `concurrency: cancel-in-progress: true` with the comment
      "the hourly scoreboard loops overlap by design; the new run replaces the
      old". So it is a *healthy handoff* writing a row shaped exactly like a job
      that died — one per hour of live football, growing with the season, and it
      was **13** by today rather than six.
      **The stated mechanism was wrong, and it mattered.** The watchdog is not
      blinded: `watchdogJob`'s `lastOkAgeH` filters `.eq("status", "ok")`, so a
      stuck `running` row was never counted as a success. It was fine
      throughout. **`/admin` was the real blind spot** — the freshness card
      takes the latest run per job and calls anything not `error` healthy, so a
      cancelled row rendered green *and so would a loop that had genuinely
      crashed*, in the one place someone would look.
      Both halves fixed. `recordJobRun` traps SIGINT/SIGTERM and writes
      `canceled`, so the record is made when it happens rather than swept up
      later — and a row still reading `running` recovers its meaning: killed
      hard enough that even the handler did not land. The card shows a
      `running` row older than three hours as **"never finished"** in amber.
      **The database caught a bug that would have shipped silently.**
      `job_runs_status_check` was `IN ('running','ok','error')` and refused
      `canceled`. `recordJobRun`'s `finish` swallows write errors on purpose —
      "observability must never break the thing it observes" — so the violation
      would have been caught and dropped, the row would have stayed `running`,
      and the fix would have looked shipped while doing nothing. Migration
      **0073** widens the constraint and settles the 13 rows; **it has to be
      applied before the deploy**, and it is inert against the running code,
      which is what makes that safe. Applied live 2026-08-19 and verified:
      scoreboard-loop now reads 15 `ok` / 13 `canceled` / 0 stuck.
      `finished_at` is deliberately left null on the settled rows — nobody
      observed them finish, and a fabricated timestamp is worse than a missing
      one (the rule `backfillSnapshotRows` already applies to a line with no
      kickoff).
      **Half of this was wrong and stayed wrong for a day — see OPS-4b
      (§2.1h).** The signal handler never fires on GitHub: the runner signals
      the step's shell and terminates the `npx tsx` tree 0.26 s later, so two
      more `running` rows accumulated after this shipped. The `/admin` half
      and 0073 are unaffected and still correct; what replaces the handler is
      an `if: cancelled()` step that settles the row from outside the dead
      process.

- [x] **DQ-14 — one book is stored under two provider names.** Game 401873278
      carries `DraftKings` and `Draft Kings` in `line_snapshots`, so
      `consensusFromSnapshots` — which takes the latest row *per provider* and
      means them — averaged one book against itself. It did not change the
      result there (3.0 and 3.5 mean to 3.25, snapping to the 3.5 the close
      would have been anyway), but a consensus that double-counts a book is
      wrong in a way nobody would notice, and CLV is graded against it. Normalise
      on write in the ESPN parser, and backfill. · **S**
      **Fixed 2026-08-19, and this row was wrong twice — the second one changed
      the fix.** Read against `line_snapshots` rather than the one game:
      it is **82 games**, not one; and `Draft Kings` splits **102 rows from
      `cfbd-backfill` against 33 from `espn`**, so normalising the ESPN parser
      as prescribed would have left three quarters of the defect in place and
      ticked the box. CFBD emits both spellings too.
      One normaliser (`src/lib/providers.ts`), applied at all four writers, with
      a test that fails if a writer stops using it. It matches on the name with
      casing, spacing and punctuation squashed out, so the next spelling of a
      book already here lands without another edit — a rename list only catches
      what has been seen, which is how this survived two audits.
      **Regional books are deliberately not merged.** `Caesars`, `Caesars
      (Pennsylvania)` and `Caesars Sportsbook (Colorado)` look like the same
      defect and are not: their date ranges are disjoint and they co-occur on
      **0 of 9,496** games, so merging would invent a double-count.
      Migration **0072** renames the rows and then dedupes. The dedupe is not
      housekeeping: 1,487 (game_id, provider, captured_at) groups hold more than
      one row once the rename collapses the spellings, and in **9 of them the
      rows disagree on the spread** — there the latest-per-provider fold would
      pick whichever row came back first, making the consensus line
      nondeterministic, which is worse than the double-count it replaces.
      **Applied live 2026-08-19** as `provider_names`, after the deploy carrying
      the normaliser so no un-normalised writer was still running. Verified
      after: `Draft Kings` **0 rows** (was 135), duplicate
      (game_id, provider, captured_at) groups **0** (was 1,523), distinct
      providers 12 → 11, and total rows 33,470 → 31,891 — **exactly the 1,579
      the dry count predicted**, which is the check that the delete hit what it
      was aimed at and nothing else.
- [x] **DQ-15 — CFBD's `consensus` is stored as if it were a book.** Found
      2026-08-19 while fixing DQ-14, by reading the provider table instead of
      the one game. `/lines` returns a synthetic `consensus` provider alongside
      the individual books and `backfillSnapshotRows` stores it like any other,
      so `consensusFromSnapshots` averages a blend against its own components —
      the same double-count as DQ-14, about seventy times wider.
      **6,029 games carry `consensus` beside at least one real book**, and
      including it **changes the snapped consensus line on 1,823 of them (30%)**.
      Mean absolute gap between the `consensus` row and the book mean is 0.768
      points; max 32.5. Archive only — the newest such row is 2023-09-04, so
      nothing in Week 0 grading reads one.
      **A decision, not a defect to just fix**, which is why it is its own row.
      Dropping the rows is wrong: **486 games have `consensus` and nothing
      else**, and deleting it removes them from the market entirely. Excluding
      aggregates from the *mean* while keeping the rows preserves those 486 and
      fixes the other 6,029 — `AGGREGATE_PROVIDERS` in `src/lib/providers.ts`
      names the set and deliberately does not yet act on it. There is a second
      question stacked behind it: `teamrankings` and `numberfire` are
      aggregators rather than sportsbooks, and whether they count as books is
      the owner's call, not a lookup. Both feed the puzzle archive
      (Guess the Lines grades against `openingSpread`). · **S** · decision
      **Decided and shipped 2026-08-19. The rule is: books when there are
      books, the aggregate alone when there are none.** An aggregate is a bad
      thing to average WITH a book and a perfectly good thing to use INSTEAD of
      one, and that fallback is the design rather than a safety net — it is what
      keeps the 486 consensus-only games and the whole of 2015–2018, which has
      no per-book coverage in this table at all.
      **`teamrankings` and `numberfire` count as books**, deliberately. The case
      for calling them aggregates is real — they are aggregator sites, not
      sportsbooks — and it is refused for one decisive reason: they are the only
      market for 2015–2018, so excluding them could not improve a single line,
      only route those seasons through the fallback or empty them.
      Landed in **all three implementations at once** (migration **0074**):
      `consensusFromSnapshots`, the `line_consensus` view and `make_pick`.
      `consensus.ts` says the SQL mirrors it, and that is an obligation rather
      than a note — its own header records the phantom-CLV bug a half-point
      rounding mismatch between them already caused. A test pins the migration's
      aggregate list against `AGGREGATE_PROVIDERS` so they cannot drift.
      **Verifying it caught a regression in the fix itself.** The first cut
      filtered whole rows: drop the aggregate whenever any book is present.
      Three archive games have `consensus` posting a spread and no total while
      teamrankings and numberfire post a total and no spread — row-level, "a
      book exists" was true, the aggregate was dropped, and **the only spread
      those games had became null**. The fix was deleting lines. The rule is now
      per market: a book that only hangs a total says nothing about who is
      quoting the spread. `make_pick` needed no such change, since it already
      selects one market and filters its nulls first.
      Applied live and verified against an independently written per-market
      rule: **0 disagreements on spread, 0 on total** across 9,497 games, and
      **1,813 games' spread moved** by a mean 0.850 points — the predicted
      number exactly, with the three broken games no longer among them. Inert
      against live play: the newest `consensus` row is 2023-09-04, so no 2026
      game has one.

### 2.1g Owner report, 2026-08-18 — a survivor pick had no receipt (PR #88)

- [x] **SURV-1 — the survivor board never said a pick landed.** Owner report:
      *"The Survivor Pool Group doesn't do anything when you click a team for
      that week. I just selected one and there isn't a review picks or any
      action item to see if the bet was confirmed."*
      The write itself was fine — `make_survivor_pick` was inserting the row —
      so this is the acknowledgement, not the pick. Three things made a landed
      pick invisible, and the first is a regression of something the pick'em
      board had already fixed:
      **`SurvivorPicker` disabled every button on the board while any write was
      in flight** (`disabled={blocked || pending}`), which is audit 08/UX-10
      verbatim — the treatment `PickButtons` abandoned because a whole board
      greying out and coming back reads as "my tap did nothing". **The only
      confirmation was a border colour** on one of ~30 buttons plus a 11px
      caption above the list, off-screen by the time you have scrolled to the
      game you wanted. And **there was no bottom bar**: pick'em has had one
      since PickBoard — what you hold, that it saved, and a *Review picks* way
      out — and survivor, the format where you make exactly one pick a week, had
      no equivalent and no review destination at all (`/groups/[slug]/week/[week]`
      redirects a survivor pool straight back home).
      Fixed by giving survivor the same three things pick'em already has: only
      the tapped button carries the in-flight cue and nothing is disabled by a
      write that is out; the card you picked says so in words, under your thumb;
      and a fixed bar in the thumb zone carries the held team, `saved`, and a
      link to a new **Your picks** season log — week, crest, and what that week
      did to you, which is also the first place the pool's history is readable
      as anything but a row of crests.

- [x] **SURV-2 — the board refused a rule the database does not have.** Your own
      current pick was drawn with the caption "already used", because
      `SurvivorHome` passed `usedTeamIds` — which includes the week being
      viewed — to `blockReason`. `make_survivor_pick` deliberately excludes that
      week (0053) so re-picking the same team is the no-op it looks like, so the
      board was stating a refusal that would never have fired.
      `teamsSpentElsewhere` in `src/lib/survivor.ts` is the fix, with three unit
      assertions, one of which pins the `blockReason` composition rather than the
      helper alone.

- [x] **SURV-3 — a held pick could be tapped after its kickoff.** The board let a
      chosen team stay live once its game had started (`blocked` was suppressed
      whenever `chosen`), but `remove_survivor_pick` refuses with "Kickoff — that
      pick is locked." So the one tap that looked available on a locked card
      could only produce an error. The card now reads "locked in" and the button
      is disabled, which is what the RPC has always meant.

- [x] **SURV-4 — a spent team is struck through, and says which week spent it.**
      Follow-up from the same report: *"can we add a strike through on teams that
      a user has picked since they are unable to pick them again"*. A used team
      now carries `line-through` on the board, and the caption reads **"used Week
      3"** rather than "already used" — which is what `SurvivorPicker`'s own doc
      comment had claimed it said since 0053 ("*Used in week 3* and *kicked off*
      are different problems"). The rule is the one refusal that is permanent —
      "kicked off" comes back next week, a spent team does not — so it gets the
      one treatment that reads without the caption being read first. Struck only
      where the DB would actually refuse: a `reuse_teams` pool produces no `used`
      block, so nothing is struck there.

### 2.1h Found in the scheduler, 2026-08-20

- [x] **OPS-4b — the cancelled-run fix never fired, and two more rows piled up
      behind it.** OPS-4 (§2.1e) is ticked and its code half does not work on
      GitHub. `job_runs` **217** (08-19 03:40) and **242** (08-20 03:40) are
      both `status = 'running'` with a null `finished_at`, both `scoreboard-loop`
      runs cancelled by the next hourly launch, and run 242 was checked out at
      `d9fad2a` — the SIGINT/SIGTERM handler was in the code it was running.
      Found by reading `job_runs` for today's dated watch rather than by
      anything alerting, which is the same way OPS-4 was found.
      **The mechanism, from Actions run 32329026607's log rather than from
      reasoning:** cancelling kills the step's bash shell; the runner then
      prints `Terminate orphan process` for `npm exec tsx`, `sh`, two `node`s
      and `esbuild`, and completes the job **0.26 s** after the cancellation.
      The signal reaches the shell, not the grandchild that installed the
      handler — and even delivered, a Supabase round-trip does not finish in a
      quarter second. **A signal handler cannot be the fix here.** It stays as
      the local-Ctrl-C path and a backstop.
      **What does work** is a step guarded by `if: cancelled()`, which runs
      *after* the process is gone — the same log shows the post-checkout step
      executing normally. So `recordJobRun` publishes its row id to
      `JOB_RUN_ID_FILE` and `scripts/settle-canceled-run.ts` settles that exact
      row, guarded on `status = 'running'` so a run that finished in the
      seconds before the cancellation landed keeps its `ok` and a re-run is a
      no-op. It settles the row it knows rather than sweeping by job name: the
      Sat/Sun seam puts two `scoreboard-loop` runs in different concurrency
      groups and genuinely alive at once for ~3 minutes (`jobs.yml:265-268`),
      and a name-based sweep would file the live one as cancelled.
      **`finished_at` is written here**, unlike 0073's swept rows — this
      cancellation is recorded by something that watched it happen, so the
      timestamp is observed rather than fabricated. A row still reading
      `running` keeps the meaning OPS-4 gave it: killed hard enough that
      nothing got a word in.
      **0076 settles 217 and 242** on 0073's rules exactly (3-hour cutoff, null
      `finished_at`, no DELETE). **Applied live 2026-08-20** as
      `20260820195625`, at owner instruction, and read back: both rows now
      `canceled` with `finished_at` still null, **0 rows left at `running`**
      project-wide, and `scoreboard-loop` reads **19 `ok` / 15 `canceled` / 0
      stuck**. Ordering was free and the state was checked first — the only two
      `running` rows were 16 h and 40 h old, so the 3-hour cutoff had nothing
      live to catch. The code half needed no migration:
      `job_runs_status_check` has accepted `canceled` since 0073.
      **Why it mattered this week:** one row per overlapping launch is one a
      night now and one per live-football hour from Aug 29 — in the table the
      watchdog reads and the `/admin` freshness card renders. The card's amber
      "never finished" (OPS-4) was doing its job; it was reporting a defect
      that was supposed to be fixed.
      *(The tell that would have caught this without a human: nothing checks
      that a cancelled Actions run produced a settled row. It does not need a
      new instrument — the next cancelled `scoreboard-loop` either carries a
      `canceled` row with a `finished_at` or it does not.)*

- [x] **MIG-1 — one migration is live and not in the repo.**
      `supabase_migrations.schema_migrations` carries
      **`consensus_excludes_aggregates_per_market`** (`20260819034059`), applied
      one minute after 0074 on 08-19, with **no counterpart file**. It is
      DQ-15's per-market correction: 0074 filtered the aggregate row-level, so
      the three archive games where `consensus` posts a spread and no total
      while `teamrankings`/`numberfire` post a total and no spread lost the only
      spread they had. The live `line_consensus` view carries the corrected
      rule; **the repo's copy does not.**
      **What it costs:** a rebuild from `supabase/migrations` — a throwaway
      cluster for the pgTAP run, a restore, a second project — produces the
      row-level view and reintroduces a defect that is already fixed in
      production, silently, because every test would pass against it.
      **Recoverable, which is why this is small:** the full statement is in
      `schema_migrations.statements` for that version. File it verbatim as its
      own migration with a header saying it was applied before it was
      committed, rather than editing 0074 — 0074 ran as written and the ledger
      should keep saying so. · **S**
      **Done 2026-08-20** as `0077_consensus_excludes_aggregates_per_market.sql`,
      and the copy was **verified rather than eyeballed**: the filed body and
      the live `statements` are the same 2,609 characters at md5
      `046e5473313ea39b694310b99c6e8b24`. Nothing has re-created the view since
      it was applied (0075 adds a table, 0076 touches two `job_runs` rows),
      which is what makes copying it forward safe. It is **not re-applied** —
      it is already the live definition, and `create or replace view` would be
      idempotent anyway. The number is out of order on purpose and the header
      says why: Supabase replays by recorded timestamp, a rebuild replays by
      filename, and both land it after 0074, which is all that matters.
      **Two things this turned up:** `src/lib/consensus.test.ts` pinned the
      aggregate list against **0074**, i.e. against a view definition
      production no longer runs — now pinned against both files, with a test
      that fails if 0077 stops being the per-market one. And the obvious worry,
      checked rather than assumed: **`make_pick` needed no correction.** Its
      `latest` CTE filters to the requested market *before* the books-exist
      test, so it was per-market by construction — read off the live function
      definition. The view and the pick path agree, which is the thing that
      test exists to guarantee.
- [x] **MIG-2 — the numbering has a second gap, at 0060.** The 0004 gap is
      recorded in several places as *the* pre-existing gap and there are two:
      `ls supabase/migrations/*.sql` returns **74** files running to 0076, and
      the missing numbers are **0004 and 0060**. Git has no record of a 0060
      being deleted, so it was skipped rather than removed. Nothing is broken —
      Supabase orders by the timestamp it records, not by the filename — but
      every count in §1 that was derived by arithmetic on the highest number
      rather than by counting the directory has been off by one since. **Fix is
      a sentence, not a file:** record the gap next to 0004 wherever it is
      named, and keep counting the directory. · **XS**
      **Done 2026-08-20** — §1's Database row now names both gaps and gives a
      counted number. The two older mentions (§1's own "Previously: 47 files…"
      prose and the Aug 20 CHANGELOG entry for 0075) are left as written:
      0060 did not exist when the first was written, and the second is a dated
      log entry that the newer one corrects. History is not edited to look
      better in hindsight.

- [x] **LIVE-1 — the 10-second refresh had never once worked.** Owner report
      mid-game, 2026-08-20: *"I thought this was supposed to update every 10
      seconds from espn?"* It was, and it never had. `pg_cron` job 2 fires every
      10s, the `where exists` gate opens 15 minutes before kickoff exactly as
      0044 designed, `pg_net` posts, the edge function is deployed and ACTIVE —
      and **every one of 408 invocations during the Texans/Raiders opener
      returned `espn 403`**. Zero rows written, ever. The 30-second Actions loop
      was the only thing putting scores on the board, which is why the LIVE-2
      hole below was total rather than degraded.
      **Nobody knew because the failure returned HTTP 200** with the words
      "espn 403" in the body. `cron.job_run_details` read `succeeded`,
      `net._http_response` read `200`, `/admin` had nothing to show either way.
      The third instance of this exact shape after OPS-4 and OPS-19: a green
      run that did nothing is indistinguishable from one that worked.
      **The cause was the User-Agent, established by experiment rather than
      reasoning** — and the first guess was wrong, which is why it is worth
      recording. `Accept: application/json` alone (mirroring `src/lib/espn.ts:53`,
      the client that has never been refused) **still 403'd**; adding an
      identifiable UA in place of Deno's default `Deno/x.y.z` answered
      immediately. The cutover is in `net._http_response`: 502s stop at
      01:00:04, 200s begin at 01:00:14, `updated 0/1` — zero because the loop
      had already written identical values and the function diffs before
      writing, which is the correct answer rather than a null one.
      Deployed as version 6; `supabase/functions/nfl-scoreboard/index.ts` is the
      source of truth and now matches. Failures answer **502** (upstream refused
      us) and **500** (our own read failed); `idle` and `no active espn games`
      stay 200, because both are healthy.
- [x] **LIVE-2 — the live loop's lifetime was tuned to the cron, not to the
      cron's reliability.** Same night: 27 minutes of a live NFL game went
      unpolled. The 23:00 launch arrived at 23:13 (Actions ran 13–15 minutes
      late all evening), ran its 63 minutes, exited at **00:16:50** — and the
      00:00 Friday launch never arrived. Nothing polled again until 00:46. The
      game sat at Q1 11:13 while it was really near the end of the quarter.
      **63-minute runs on an hourly cron is 3 minutes of slack** against a
      scheduler that routinely drifts 15 and sometimes drops a fire entirely.
      The overlap that was supposed to make handoffs seamless only exists if
      each launch is roughly on time.
      **Fixed by making the run outlive the gap rather than barely span it:**
      `--minutes 240`, `timeout-minutes` 245 for those eight crons (75 for
      everything else). A missed launch now costs nothing — the loop already
      running keeps polling until the next one replaces it.
      **The concurrency group had to be unified first, and that is the part
      worth reading.** The group was the cron *string*, so the eight loop
      schedules were eight groups: two loops from different windows ran side by
      side instead of handing off. Tolerable at 63 minutes (~3 min of
      double-polling at the Sat/Sun seam, which `jobs.yml` already noted);
      **not** tolerable at four hours, where it would mean hours of doubled
      CFBD calls against a 30,000/month budget. One group now, so the newest
      launch always replaces whatever is running and exactly one loop exists.
      **And the run now exits after 20 idle minutes** (`idleExhausted`,
      `scripts/lib/idle.ts`) rather than holding a runner to a four-hour
      deadline with no football left — which keeps runner cost where it was.
      20 minutes clears a halftime and a weather stoppage; leaving early is
      free because the next launch re-enters within the hour and the end-of-run
      grading sweep still runs on the way out.
      **Three places name the same eight crons** — the resolve case, the group
      expression, the timeout expression — and `jobs-yml.test.ts` now fails if
      any two disagree. Both guards were checked by mutation: drop a cron from
      either list and the matching test goes red.
      **Not fixed, and worth stating:** nothing alerts on this in real time.
      The watchdog covers NFL liveness (NFL-22) but runs at 08/14/20 UTC, so
      tonight's hole would have been reported eight hours after the game ended.
      Queued as LIVE-3.
- [x] **LIVE-3 — a dark loop during a live game is not alertable in real
      time.** The watchdog's liveness gate is correct and its cadence is not:
      `0 8,14,20 * * *` means the longest possible gap between a loop dying and
      anyone hearing about it is ~6 hours, and every NFL kickoff on 2026-08-20
      fell inside one. Two candidates, and the second is probably right: run the
      watchdog every 30 minutes during game windows (cheap, one query, but more
      crons to keep in sync); **or** let the 10-second edge function raise it —
      it already runs during exactly the windows that matter, already knows what
      is live, and now returns a real status code, so "live game, no loop row
      newer than N minutes" is a few lines in a path that is already firing. · **S**
      **Done 2026-08-20, and the second candidate was right for a reason the
      row did not anticipate.** Neither path can watch itself, so they now watch
      *each other* through a `live_heartbeat` row each stamps on every
      successful pull (0078, deny-all). The loop pages via `notifyWatchdog` when
      an NFL game is live and the 10-second path has been silent for 3 minutes —
      which is exactly tonight's LIVE-1, an outage that ran a whole game
      unnoticed.
      **It also caught a bug LIVE-2 had just shipped.** The watchdog's rule was
      `no scoreboard-loop launch succeeded in 1.5h`, read off `status = 'ok'`.
      Four-hour runs that cancel each other write `canceled`, so an `ok` row now
      appears only when a loop survives its whole deadline — which on a game day
      it never does. **That rule would have paged every Saturday afternoon with
      nothing wrong**, and an alarm that cries wolf gets muted. It now asks what
      it always meant: did anything actually poll. The launch check survives at a
      5-hour horizon reading *any* launch — `ok`, `canceled` or `running` — so it
      still catches the scheduler dying, which is a different fault.
      **Residual, stated:** if BOTH pollers die at once, the page waits for the
      next loop launch or the 3×/day watchdog. Two independent systems (Actions
      and Postgres) failing together is a different order of unlikely than either
      failing alone — which is the whole reason there are two.
- [x] **LIVE-4 — a kept `last_play` carries no age.** The field goal that
      looked stuck was `keepLastPlay` working exactly as designed: ESPN's
      `lastPlay` was `END QUARTER 1` (type `End Period`), a non-play, so the
      writer kept the last real play rather than letting a TV timeout erase it —
      which is the 08-14 owner report it was built for. But the card renders a
      kept play beside a *fresh* down-and-distance with nothing to say the two
      are minutes apart, so a correct decision reads as a frozen card. **Needs a
      column** (`last_play_at`, written only when `last_play` actually changes)
      plus the stamp in the UI — so it is a migration, a writer change in both
      the loop and the edge function, and a card change. Cosmetic next to
      LIVE-1/LIVE-2, and deliberately not done at 1am mid-game. · **S** · after
      the rehearsals
      **Done 2026-08-20** — owner asked for the open items the same night.
      `games.last_play_at` (0078, nullable, unbackfilled: a play we never
      watched arrive has no honest timestamp) is stamped by both writers
      **after** the diff decides and only when the play is genuinely new. Both
      halves matter: inside the diff it would make every tick a write and fan
      out over realtime, and stamping a kept play would date a field goal to the
      timeout that followed it.
      The card shows the age only past **90 seconds** — a play from nine seconds
      ago simply *is* the current play, and an age on every card is noise.
      Minutes only past that, `60m+` beyond an hour, and nothing at all for a
      null stamp or a clock that reads backwards.
      **It ticks on its own clock**, client-side: an age computed at render
      would freeze at the exact moment it becomes worth reading, because that is
      when nothing is arriving to re-render it. Inside the same paragraph with
      `tabular-nums`, so a minute rolling over moves no pixels (DESIGN.md).

- [x] **LIVE-5 — the CFBD budget counted free ESPN calls, and could have taken
      CFB scores down on a Saturday with the budget unspent.** Found while
      wiring LIVE-3, by reading `api_call_log` before adding to it.
      `callsThisMonth` counted **every row** in the table against CFBD's 30,000
      — and ESPN's calls land in the same table on purpose, since an unmetered
      feed is invisible in `/admin`. The month it was found: **1,719 ESPN
      against 714 CFBD**, so the number the loop printed and gated on was more
      than three times real usage.
      Harmless at 2,400 of 30,000 and not harmless in November: the loop halves
      the CFB poll rate at 80% and **switches CFB polling off entirely at 95%**.
      A CFB Saturday makes ESPN calls by the thousand, so the gate could have
      fired with tens of thousands of CFBD calls still available — silently
      degrading, then killing, live college scores for budget that was never
      spent. One `.eq("source", "cfbd")`.

- [x] **LIVE-6 — nothing said "halftime", and two other things said the
      opposite.** Owner question, 2026-08-21, an hour after the rehearsal:
      *"Is there anything stating halftime when a game goes to half?"* There
      was not. ESPN sends `STATUS_HALFTIME`; `src/lib/espn.ts:337` reads only
      `type.state`, which is `"in"`, so halftime arrived as an ordinary live
      tick and the card said **`Q2 · 0:00`** — true, and not the word anyone
      was looking for. The gaps between quarters were equally silent.
      **Two things made it worse, and one of them was an hour old.**
      `underTwo` treats a Q2/Q4 clock under 2:00 as the two-minute warning, and
      `0:00` is under 2:00 — so the card wore the tensest treatment it owns
      through the calmest twelve minutes of the game. And **LIVE-4's new age
      badge would have climbed past `12m` during halftime**, which is exactly
      the "this card is stale" signal it exists to give, at the one time being
      old is correct. Three signals, all urgent, all wrong.
      **Derived, not captured.** `breakLabel(period, clock)` reads the stored
      period and an expired clock: period 2 → `HALFTIME`, otherwise
      `END Q1`/`END Q3`/`END OT`. Capturing ESPN's status string would mean a
      column and a change in both writers *and* would do nothing for CFB, where
      CFBD sends no equivalent — while "period 2, clock expired" means halftime
      in both leagues and in any feed that will ever back them.
      Wired at all seven live surfaces — slate card, its screen-reader line,
      the ticker, the game page, its screen-reader line, the home hub, and both
      Jumbotron views — because a game that is at halftime on one screen and
      `Q2 · 0:00` on another is the same defect LiveSituation was extracted to
      end. `underTwo` now excludes an expired clock, and the age badge is
      suppressed while a break is showing.
      **Verified by mutation, not by assertion:** stubbing `breakLabel` to null
      turns the three card tests red, and the pair at `0:00`/`0:01` pins the
      warning treatment from both sides.

- [x] **LIVE-7 — the bottom line sat on a score for the rest of the game.**
      Owner report, 2026-08-21: *"scoring plays are still getting stuck on the
      slate cards and not the most recent plays."*
      **It is NFL-18 working as written, and the correction is on me:** when
      the same line was reported earlier that night I attributed it to the
      poller gap holding a stale `last_play`. The label in the screenshot was
      `HOU` — the scoring team's abbreviation — and that label renders only for
      `lastScore`. The line was the SCORE line, which `LiveSituation` shows
      **instead of** the last play, permanently, from the first score of the
      game onward. The poller gap was real and separately confirmed (the stored
      clock was frozen at Q1 11:13); it was not what that line was showing.
      **What NFL-18 was defending is real and is kept.** ESPN replaces
      `lastPlay` with the extra point about thirty seconds after a touchdown
      and the kickoff a few seconds later, so a reader glancing down a minute
      later found a kickoff where the touchdown had been. Permanent was the
      part that went too far: a card could show a field goal from ten minutes
      earlier while its own down, distance, spot and field strip updated every
      snap — the whole card live except the line people read.
      **`showsScore` gives the score a two-minute hold and then hands the line
      back**, after which the newer of the two wins. Two minutes clears the PAT
      and the kickoff, which is all NFL-18 ever needed. It needs the score's
      arrival time, so `scoring_plays.created_at` now rides through the query
      into the view beside LIVE-4's `last_play_at`.
      **Conservative where it cannot tell**: a score or a play with no
      timestamp keeps the old behaviour rather than guessing — which is every
      row written before 0078 and every demo fixture.
      **Two existing tests caught a real defect in the first cut**: the guard
      read `game.lastScore !== null`, and a caller that omits the field passes
      `undefined`, which put the card into score mode with no score to render —
      a blank line where the play should be. `Boolean()` now.
      Verified by mutation: stubbing the hand-back turns four tests red across
      the pure rule and the rendered card.

- [ ] **SPLASH-1 — the iPad landscape splash is a portrait image stretched to
      fit, and iPadOS will not let us fix it.** ⚠️ **Un-ticked 2026-08-21** — it
      was checked on 08-20 on the strength of a fix that does not work, and a
      checked box in this file means the thing is fixed.** Owner report from the 375px pass, 2026-08-21: *"the landscape splash
      screen on an iPad when opening up… it's just very stretched out."*
      The files were never the problem — `ipad-pro-129-landscape.png` really is
      2732×2048 and always was. **The media query was.** Every generator emits
      landscape rules as portrait `device-width`/`device-height` plus
      `orientation: landscape`, on the assumption that those two features
      describe the physical screen and never rotate. That holds on iPhone. On
      iPad it evidently does not: no landscape rule matched, so iOS fell back to
      a portrait image and scaled it to fill — which is exactly what "stretched"
      looks like.
      Each landscape target now emits **both** dimension orders, pointing at the
      same file. Whichever way the device reports itself, one rule matches; a
      device that matches both gets the same image twice, which is a no-op
      rather than a conflict. 27 images, 36 rules.
      **This was unreachable from the source.** Nothing in the markup is wrong,
      the files are correct, and every check a machine can run passes. It took a
      tap on a real iPad, which is the argument for the Aug 21 row existing at
      all.
      **How to confirm it on the device**: open `/brand/splash-check.html` on the
      iPad in landscape — the page lists every rule and says which one matches.

      **2026-08-21: the fix does not work, and here is every link in the chain
      measured rather than reasoned about.** Owner tested on an iPad Air 10.9".

      | Link | Evidence |
      |---|---|
      | Landscape rule matches the device | `splash-check.html` reports **MATCH** on `(device-width: 820px) and (device-height: 1180px) and (dpr: 2) and (orientation: landscape)` |
      | Both dimension orders served | live HTML carries the pair for every iPad |
      | `ipad-109-landscape.png` reachable | 200, 96 KB |
      | That file is genuinely landscape | 2360×1640 |
      | Its artwork is undistorted | tagline 41.4% of width; ink box 934×827, ratio 1.13 — identical to the portrait file's |
      | What the device actually shows | tagline ≈60% of width, ink ≈1.7× too wide — **the PORTRAIT file, stretched** |
      | Reinstalled, twice | second time with the iPad held in landscape, in case iOS binds one image at install |

      So the query matches, the file exists, the file is right, and iOS uses a
      different one anyway. **The conclusion is that iPadOS does not honour
      `orientation: landscape` on `apple-touch-startup-image`** — which also
      explains why every asset generator emits landscape entries that quietly
      do nothing. Markup cannot fix this.
      **Cost of the dead code: 9 files, 960 KB, and 18 of the 36 media rules**,
      all provably unused on the one device anyone has tested. Kept for now
      rather than deleted, because deleting them is only right if the behaviour
      holds on every iPad and one device is not "every".
      **What is left is a choice, not a fix:** live with a stretched splash on
      iPad landscape (it shows for about a second, on a surface DESIGN.md calls
      secondary — the product is a mobile companion), or change the artwork so
      a stretch is less legible. The wordmark is what gives it away; familiar
      letterforms make distortion obvious in a way a mark alone does not.
      *(Three attempts, each on a hypothesis that turned out wrong: the files
      were suspected first, then the dimension order, then the install-time
      cache. Each was ruled out by measurement, which is the only reason the
      answer is trustworthy now.)*
- [x] **SPLASH-2 — the wordmark and the tagline were 6 pixels apart.** Same
      report: *"the text under The Slate is right below it so it looks pretty
      smushed together."* Measured on the rendered PNGs rather than reasoned
      about: **iPhone 14 Pro 6px, iPad Pro 12.9" landscape 9px** — 0.5% and 0.44%
      of the short side. Touching, in other words.
      **The cause is a gap that was never a gap.** `tagY = wordY + short * 0.09`
      measured from the wordmark's cap TOP to the tagline's BASELINE, and two
      rendered heights were hiding inside that span — the wordmark's caps (~6.2%
      of the short side) and the tagline's (~1.5%). What was left between the two
      blocks of ink was the remainder, ~1.3% in theory and 0.5% in practice, and
      it shrank further on any device where the wordmark set wider.
      Now the layout says what it means: wordmark baseline, a deliberate 5.5%
      gap, then the tagline's cap top — both heights measured from the outlined
      glyphs, so a font change moves the type instead of quietly closing the gap.
      Re-measured after the rebuild: **66px on the iPhone, 114px on the iPad,
      5.6% on both** — the point of deriving it rather than picking it.
      *(The generator is byte-stable: an unmodified `npm run brand` produces no
      diff, which is how these 27 changed PNGs are known to carry this change and
      nothing else.)*

- [x] **SLATE-1 — the Game of the Week chip broke the live clock onto two
      lines.** Owner screenshot from the 375px pass, 2026-08-21: *"the game of
      the week tag smushes the time left in the game and I'm good getting rid of
      that tag entirely."* Chip removed by owner call; the accent ring stays and
      is now the whole treatment, which is enough to say "this is the one"
      without spending 130px of a 375px row on saying it.
      **The chip was the trigger, not the cause.** The header row is a flex
      fight between the live clock and the network list, and the clock was
      losing: the TV span carried `shrink-0` while the left group carried
      `min-w-0`, so a four-network game — `ESPN/KTRK (ABC)/Fox 5 Vegas` in the
      screenshot — took the width it wanted and `Q1 · 1:13` wrapped. Removing
      the chip buys room today and leaves the same fight to be lost again on the
      next long TV string, a rivalry chip, or an upset alert.
      So the priority is now stated in the markup: **the clock is `shrink-0
      whitespace-nowrap`** — the time left in a live game is DESIGN.md's first
      rule, the thing you glance at — and **the network list truncates**
      instead, since it is the least glanceable thing in the row and the full
      string is already in its `title` and on the game page.
      Verified by mutation: restore either class and the matching test goes red.

### 2.1j Found in the live database, 2026-08-21

- [x] **WEEK0-1 — Week 0 was being created every morning and destroyed two hours
      later, by two green jobs.** Owner report: *"Week 0 still isn't on the site
      as week 0 as they are all combined into week 1 for the slate and groups."*
      It is, and `scripts/lib/weeks.ts` — the module written to prevent exactly
      this — was working. **A second writer undid it.**
      `sync-games` and `backfill-games` both route the week through
      `resolvedWeek`. **`build-preseason.ts` emitted `week: g.week` straight
      from CFBD**, and `load-preseason` writes that file over `games` on every
      `preseason-refresh`. Measured rather than inferred:

      | time (UTC) | job | week 0 |
      |---|---|---|
      | 09:35:23 | `sync-games` logs `week 0 split out of CFBD's week 1: 8 games` | 8 |
      | 09:35:32 | `sync-systems` reads the slate pointer → `{"week":0}` | 8 |
      | 11:15 | `preseason-refresh` reloads the schedule | **0** |

      **It shipped itself the day it got healthy.** `job_runs` has `freeze`
      reporting `{"week":0,"scheduled":8}` on **Aug 14** and
      `{"week":1,"scheduled":99}` on **Aug 21**; the only thing that changed is
      that CFBD-4/5 cleared the talent gate on the 19th and `preseason-refresh`
      **stopped declining and started loading on the 20th**. For as long as that
      job was correctly refusing to run, this defect was invisible.
      **What it was four days from costing:** the freeze's per-game 8-day
      horizon means the **Aug 28** run against a merged week freezes the 8
      openers **plus the 19 Sep 3–4 games** — receipts stamped six days early on
      preseason ratings and stale lines, and graded for CLV against them. The
      horizon is what keeps the other 72 out; it was never meant to be the only
      thing standing there.
      **Fixed** by applying the same two functions in `build-preseason.ts`.
      **The guard is a source scan, not a unit test**, because no unit test could
      have caught this: `weekZeroIds` had seven passing tests and was right the
      whole time. `weeks.test.ts` now scans `scripts/` for anything that writes
      rows into `games` and requires it to call `resolvedWeek`, with two
      exemptions carrying their reason (`nfl-sync-games` — ESPN's calendar, no
      week 0; `seed-fixtures` — invented games) and a guard test that fails if
      the scan stops finding the three writers, since a source scan matching
      nothing is green for the worst possible reason. Verified by mutation:
      reverting the fix turns it red on `build-preseason.ts` by name.
      **Recorded, not fixed:** `build-preseason` §9 prices every game CFBD calls
      week 1 — all 99 — into frozen `predictions`. Unreachable today
      (`predictions` is `APPEND_ONLY`, skipped on refresh; only `--bootstrap`
      loads it, and the table has 0 rows), but a bootstrap against 2026 would
      pre-empt the Thursday freeze for the whole opening slate.
      **Verified end to end against production, 2026-08-22 00:41–00:42 UTC**,
      by running the two jobs in the order that made the bug: `sync-games`
      (Actions run 32541114222) split Week 0 back out, then
      **`preseason-refresh` (32541165986) — the job that had been undoing it —
      ran on the fixed code, wrote 888 games over the top, and Week 0 survived.**
      Its log carries the new line from `build-preseason` itself:
      `week 0 split out of CFBD's week 1: 8 games`, then four games files loaded,
      `Done: 2421 rows loaded`, and `verify-preseason` reading back 138 week-0
      ratings at 2026.5.0, `team_hfa` at 1 distinct `blended_hfa`, 0
      `talent_stale`, 0 halves mismatched. Read back after: **week 0 = 8 games
      (Aug 29, 11:00–21:00 CT), week 1 = 91 (Sep 3–7)**.
      That ordering is the whole test. `sync-games` alone was never the
      question — it had been splitting correctly and silently every morning
      since Aug 17. *(This row previously ended "Production is still merged
      until this reaches `main` and a `sync-games` runs", which was true when
      written and stopped being true two minutes after the merge.)*

- [x] **FREEZE-1 — a midweek game never gets a receipt.** Found 2026-08-21 while
      measuring what WEEK0-1 was about to cost, and it is the same seam from the
      other side. `jobs.yml` has exactly **one** freeze cron — `0 3 * * 5`,
      Friday 03:00 UTC = **10 pm CT Thursday** — and `freezeJob` only takes games
      still `status = 'scheduled'`. A game that kicks before that has already
      started, so it is filtered out, and the next freeze is seven days later
      when it is long final. There is no run it can be caught by.
      Counted against the 2026 schedule as it stands, excluding TBD placeholders
      (see SLATE-2, which inflates the raw day counts): **34 Thursday, 17
      Tuesday, 7 Wednesday — 58 games, ~7% of the season.** Friday nights are
      fine: they kick *after* the Thursday-night freeze. Confirmed against the
      pointer, not just the cron — on the Friday before a Tuesday game the slate
      pointer is still on the previous week, so the earlier run cannot reach it
      either.
      **WEEK0-1 changed this week's version of the problem rather than removing
      it, and the swap is worth stating.** Merged, the Aug 28 freeze caught the
      19 Sep 3–4 games six days early on preseason ratings and stale lines. Split,
      they fall in the gap above and get **no receipt at all**. The second is more
      honest — a receipt priced six days early is a worse artifact than no
      receipt — but it is a hole either way, and it is now the *stated* behaviour
      rather than an accident of a merged week.
      **Decided 2026-08-23, owner call, after arriving at the hole
      independently** — *"what about when the MAC has their Tuesday/Wednesday
      games?"* The design is **per-game lead time**, not a second cron: freeze
      each game when it comes within ~40 hours of ITS OWN kickoff (the current
      Thursday→Saturday gap), with the job running daily. A Monday cron was
      considered and rejected — with the 8-day horizon it would freeze the whole
      upcoming weekend five days early, which is FREEZE-1's failure inverted.
      Under per-game lead: a Tuesday MAC game freezes Sunday night, a Saturday
      game freezes Thursday night exactly as today, and **every receipt in the
      season is priced the same distance from its kick** — more comparable than
      "Thursday for everyone", not less. `freezableGames` already thinks
      per-game, and `freeze-dry-run` means the change can be rehearsed against
      real weeks before it ever writes a row: run the dry-run daily for a week
      in September and diff what it would have frozen against what Thursday did.
      ~~**Build in early September.** First midweek CFB game is Tuesday Oct 6
      (week 6), so there are ~5 weeks of runway after launch, and the Aug 28
      freeze ships unchanged.~~
      **The runway was 8 days, not 5 weeks — owner intel 2026-08-26.** The Oct
      6 date counted Tue/Wed games and missed that *Thursday* games break the
      Thursday-10pm freeze too: `freezeJob` takes `status = 'scheduled'` only,
      so a game that kicked before the cron is silently skipped, not badly
      priced — no receipt, ever, and nothing reports it per-game. Measured
      against the live schedule: **week 1 has 11 games on Thu Sep 3 (first
      kick 22:00 UTC / 5pm CT) and 8 on Fri Sep 4**. The Fri 03:00 UTC freeze
      lands with all 11 Thursday games in progress — 11 missing receipts in
      the model's second week. (Friday's 8 are still scheduled at that moment
      and freeze fine. This week is unaffected: all 8 week-0 games are
      Saturday.)
      **So: live before Thu Sep 3 22:00 UTC.** Build the decided per-game
      ~40h-lead daily job over the Aug 30–Sep 1 window, rehearsed against
      week 1 with `freeze-dry-run` diffs.
      **Stopgap shipped 2026-08-26, owner call ("do all of those changes"):**
      a second freeze cron at **Thu 09:00 UTC** (4am CT), with the old Fri
      03:00 UTC slot kept as an idempotent sweeper — already-frozen games
      skip, so it costs nothing and catches a TBD kickoff that firms up after
      Thursday morning. Week 1's 11 Thursday games are all `scheduled` at 4am
      CT, so every game gets a receipt whatever happens to the permanent
      build. Side effect accepted: **Week 0 now freezes Thu Aug 27 09:00 UTC
      (~57h pre-kick) instead of Fri 03:00 (~39h)** — lines are stable and
      the FREEZE-2 calls were re-priced on current lines this same day. Both
      cron slots retire when the per-game daily freeze ships. Sibling of
      SLATE-3 below — one is when receipts are stamped, the other is what
      shows before stamping; build together Mon–Wed with the CORE consensus
      decision. · **stopgap live; permanent build due Sep 3** · M
      **It cost three receipts before it shipped.** The permanent build never
      landed, and week 6 played Tue Oct 6 (401871090) and Wed Oct 7
      (401871051, 401871066) with lines on file since Oct 4 and no receipt —
      found 2026-10-08 reading the record by week. Not backfilled: a receipt
      priced after the result is not a receipt (SPEC §2.5), and FREEZE-3's
      recovery only ever restored market context, never the model's number.
      **Shipped 2026-10-08: `freeze-daily`, the decided per-game design, with
      one deliberate departure.** Daily cron `30 9 * * *` (after `sync-games`)
      freezes every scheduled game in the season whose own kickoff is inside
      the next **40h** (`FREEZE_LEAD_HOURS`), ignoring the slate pointer —
      `leadFreezableGames`, pinned on week 6's real schedule. Tuesday games
      freeze Monday morning, Wednesday's Tuesday, a Thursday nighter Wednesday
      (~37h, where the stopgap gave it ~13h). 40h > 24h means two runs always
      straddle a kick's 40h–16h window, so an Actions delay under 16h cannot
      skip a game (observed this season: up to ~7h on the Thursday run).
      Watched: `watchdogVerdict` goes red at 30h without an `ok` run.
      **The departure: the weekly slots did NOT retire.** Thursday 09:00 +
      Friday 03:00 still stamp the weekend, so every Saturday receipt in 2026
      keeps the timing weeks 0–5 were priced on; the daily run cannot reach a
      Saturday game first (Thursday's lead ends Sat ~01:30 UTC). Retiring them
      would move Saturday freezes to Friday morning (~31h) and ahead of the
      Friday `questions` run — a separate call if ever wanted.
      Rehearsable before it writes: `freeze-daily-dry-run`. Remaining 2026
      exposure it closes: **24 Tuesday + 5 Wednesday games, first Tue Oct 13**
      — must be on `main` before Mon Oct 12 09:30 UTC.
- [ ] **LIVE-8 — CFBD says only `/scoreboard` and `/live/plays` are live;
      audit of what that touches.** Owner intel 2026-08-26 (CFBD Discord).
      Audited every CFBD call against it:
      **Safe — the whole live layer.** Scores, clock, period and situation on
      cards, ticker, hub, jumbotron and group boards all read our DB, fed by
      the 30-second `scoreboard-loop` on `/scoreboard` — live by CFBD's own
      list, and the layer Week 0's `observe-scoreboard` validates. Finals →
      grading rides the same loop. `/games` (daily sync), `/lines`,
      `/rankings`, ratings endpoints: none are read during a game expecting
      live data. There is no CFBD box score on the game page — it renders from
      our DB.
      **Exposed — one feature:** `cfbScoringJob` (scoring timelines) calls
      week-scoped **`/plays` for `in_progress` games**, which per this intel
      is NOT live — so during games the timeline rows may simply not arrive,
      filling in whenever CFBD populates `/plays`. Degradation, not breakage:
      the job tracks coverage and self-heals post-game, and the card renders
      without the timeline. **Owner to ask on Discord:** (1) does week-scoped
      `/plays` populate at all during games, or only after final — and with
      what delay? (2) what tier is `/live/plays` on, and is it per-game or
      slate-wide per call? Then decide: accept post-game timelines (zero
      work), or switch the in-progress branch to `/live/plays` if Tier 2
      covers it (S). While asking: (3) what scale is CORE's `overall` on for
      mapping to a game margin (CORE-1 needs it).
      **Owner call 2026-08-26: keep the feature — he really likes it — accept
      the launch-week risk, observe Saturday, and if `/plays` isn't live,
      source the CFB timeline from ESPN.** Two things make that cheap:
      Saturday's observation is free — the timeline rides the scoreboard
      loop, which logs `[cfb scoring]` with plays-written counts every pass
      and books calls to `api_call_log` under `cfb-scoring`, so the Sunday
      read shows exactly how far behind live `/plays` ran. And the ESPN path
      has in-repo precedent: **`nfl-scoring` already builds its timeline from
      ESPN's feed** on the same loop, so a CFB adapter reuses that shape
      (ESPN's college-football summary carries `scoringPlays`). Build next
      week with the FREEZE-1 batch if Saturday shows `/plays` lagging. · S–M
- [ ] **SLATE-2 — 391 games sit on the wrong day tab, and the card knows better
      than the tab does.** Found 2026-08-21. CFBD gives an unscheduled game a
      placeholder kickoff of **04:00 UTC** — midnight Eastern on game day — which
      is **11 pm the previous day in Central**. So a Saturday game with no
      announced time renders on the **Friday** tab, and under a `Fri · Late`
      slot header. Measured live: 391 of 888 rows carry `start_time_tbd = true`,
      and every one of them lands on Friday CT.
      `SlateView` groups tabs and slot headers off `startTs` alone
      (`SlateView.tsx:488`, `:578`); its "Kickoff TBD" branch fires only when
      `startTs` is **null**, which is a different and rarer case. The card is
      already right — `GameCard.tsx:430` renders `TBD` — so the row and the
      heading above it disagree about the same game.
      **It does not touch launch weekend**: week 1 has **zero** TBD kickoffs, and
      the effect self-heals as CFBD publishes times about two weeks out. What is
      visible today is browsing October in August — week 4 shows 41 Saturday
      games under Friday.
      **The fix is small and is not a date fix**: a TBD game should not be placed
      on a day tab at all, the way a null one already isn't. Sized after Week 0
      because the surface it changes is the one being watched on the 29th. · S
- [ ] **SLATE-3 — the model is invisible exactly when picks are made.** Filed
      2026-08-23 from an owner question (*"is there a reason we'd wait until
      Thursday for the predictions?"*) whose honest answer exposed an every-week
      gap, not a Week 0 one: predictions exist on the site ONLY as frozen
      receipt rows, and the freeze fires Thursday 10pm CT — so the slate shows
      **no model number Monday through Thursday**, which is precisely when the
      crew browses lines and makes picks. The roadmap's own Wednesday is *"lines
      are up, edges as information"*, and the current design cannot deliver
      edges on a Wednesday.
      **The fix is decoupling display from freezing**, not moving the freeze:
      show a live-priced model lean on cards before the receipt exists, clearly
      marked unfrozen (*"model lean · freezes Thu"*), while the permanent row is
      still stamped on FREEZE-1's schedule. `priceGame` is pure and the dry-run
      already exercises exactly this path server-side; the work is the display
      surface and the honesty marking, not the pricing.
      **Deliberately not built before Week 0** — it changes the slate cards in
      launch week. Sibling of FREEZE-1 above: one is when receipts are stamped,
      the other is what shows before stamping. Build together in early
      September. · **scheduled early Sep** · M
- [x] **NAV-1 — `/model` was unreachable from the PWA's navigation.** Owner
      report 2026-08-26: *"I don't see a model tab on the pwa."* Correct: the
      page existed since the beginning but was never added to `nav-items.ts` —
      reachable only through the receipts footer link and the welcome tour, an
      accident rather than a decision (Ratings made the list; the page that
      explains Ratings didn't). **Fixed same day:** `overflowOnly` entry beside
      Ratings — a More-sheet row, no bottom-bar slot and no desktop tab, the
      same demotion-shape as Edges (UX-33) and Jumbotron (R5-A), because
      methodology is reference, not a daily destination, and the desktop
      header is full at nine tabs. Pinned by a named test in
      `nav-items.test.ts` per that file's no-counting rule.
- [ ] **CORE-1 — CFBD shipped a new rating system ("CORE"), including
      inaugural 2026 preseason numbers. Evaluate after Week 0, not before.**
      Owner flag 2026-08-26 off CFBD's Twitter push. Verified: CORE = Context
      & Opponent-Relative Efficiency, opponent-adjusted play-level PPA, served
      at `GET /ratings/core`; scale is points above average **per 100
      qualifying plays** (offense/defense/overall), not points per game. It is
      a *fourth external system* alongside SP+/FPI/Elo — it is **not** the
      talent composite and does not change our recruiting-class substitute
      (CFBD-5), which stays inert-when-talent-publishes as designed.
      Two possible uses, opposite postures:
      1. **Third live consensus system** (SYS-1 architecture — feeds no
         price, `MODEL_VERSION` unmoved, denominator counts present systems
         so it composes). Legitimate, but **not before Thursday's freeze**:
         FREEZE-2's bold calls were approved with `agreed/available` on the
         2-system denominator, and changing the receipts' consensus counts
         the day before they're stamped re-opens a decided question. Also
         needs the per-100-plays scale mapped to a margin before the
         `sign(system − vegas)` comparison means anything.
      2. **Into the rating itself** — presumptively rejected without a tuner:
         the decisions table already carries `--tune-epa` (PPA margin: best
         case 0.010 MAE, NLL monotonically worse) and `--tune-ensemble`
         (external-system blend: worse than the model alone, the gain was an
         intercept). CORE is precisely the idea those rows exist to meet at
         the door. A `--tune-core` run with the standard gates is the only
         path in.
      · **post-Week 0** · S (consensus) / M (tuner)

- [x] **AUTH-4 — the magic link cannot sign anyone in to the installed app, and
      that is where the crew will be on the 27th.** Owner question, 2026-08-22:
      *"if I sign out on the app or safari on my phone, do I need to re-signin
      and then readd the bookmark?"* The bookmark half is no — a home-screen
      icon is a shortcut and a session has nothing to do with it. The sign-in
      half turned up a defect that had six days to bite eight people at once.
      **Three facts that only matter together.** `createBrowserClient`
      (`src/lib/supabase/client.ts`) uses **PKCE**, which writes a code-verifier
      cookie in whichever browser asked for the link. On iOS a home-screen web
      app has **its own cookie jar**, separate from Safari's. And a link in Mail
      **always opens in Safari**, installed app or not. So: request the link
      inside the installed app → verifier is in the app's jar → Safari opens the
      link without it → `exchangeCodeForSession` fails →
      `/auth/confirm` sends them to `?error=link`. A hard failure with a generic
      message, on the exact path the Aug 27 row calls *"invite the crew, confirm
      each person signs in."*
      **A six-digit code is the fix, and it is the only option that never leaves
      the app.** Password moves the same email-link problem into the reset flow.
      Sign in with Apple is worse here specifically: `handle_new_user`
      (migration 0002) matches `lower(email) = lower(new.email)`, so **Hide My
      Email** hands over an `@privaterelay.appleid.com` address that matches no
      allowlist row, the trigger raises, and the user gets the red `{}` this
      form already has an essay about. Both recorded, neither built.
      **`verifyOtp` has to be told which template was sent, and that is the part
      that would have failed silently.** GoTrue sends Magic Link to an existing
      account (verifies as `email`) and Confirm Signup to one the second call
      just created (verifies as `signup`). A hardcoded `"email"` works for
      everyone who already has an account — which is everyone testing it — and
      **rejects every genuinely new invitee on their first try.** The type is
      captured at the moment the send succeeds, and a jsdom test drives both
      branches; hardcoding either one turns it red.
      `explainCodeError` keeps `explainAuthError`'s hard-won rule — `auth-js`
      builds a 5xx message with `JSON.stringify(Response)`, so `verifyOtp` is
      just as capable of putting a literal `{}` on screen — and quotes **no
      expiry duration**, because that is a Supabase project setting this file
      cannot see and a wrong number in an error message is worse than none.
      **Two things the `web-design-guidelines` pass changed**, run per
      DESIGN.md: the submit button no longer greys out on a short code (a
      disabled control cannot say what is wrong — it now submits and answers
      *"that's not the whole code — it's six digits"*), and both inputs gained
      the `name` the rules ask for. `autoComplete="one-time-code"` is what makes
      iOS offer the digits above the keyboard, and a test pins it, because
      without it the whole argument for the code costs a trip to Mail anyway.
      **Not seen rendered.** Every check here is computed — 17 tests, typecheck,
      lint, `next build` — and the 375px pass on 08-21 is what that is worth
      without a device. *(Deviations from the guidelines, deliberate: the button
      reads "Sign in" rather than Title Case, matching "Send my link" beside it,
      and the placeholder `123456` carries no ellipsis because one would imply
      more digits follow.)*
      **Owner action, and it is the half that cannot ship from here:** the code
      only exists in the email if the template emits it. Add `{{ .Token }}` to
      **both** Authentication → Emails → **Magic Link** and **Confirm signup**.
      Without it the form asks for a number nobody was sent.
      **⚠️ Corrected within the hour, 2026-08-22, by the owner opening the first
      email: it sent EIGHT digits and the form could only hold six.**
      GoTrue's email-OTP length is a dashboard setting anywhere in **6–10**, and
      this project is set to 8. `maxLength={6}` silently truncated a perfectly
      good code to something GoTrue would never accept — a sign-in that fails
      and blames the person typing.
      **It is the same mistake this row congratulates itself for avoiding one
      paragraph up.** `explainCodeError` quotes no expiry duration precisely
      because that is a project setting the file cannot see; the length is the
      same kind of fact and got hardcoded anyway.
      The field now bounds the range instead of asserting a number — `MIN_CODE`
      6 as a floor for the short-code message, `MAX_CODE` 10 as the ceiling —
      and the placeholder is gone, since a worked example is worse than none
      when the length varies by project. **The clip lives in the change handler,
      not in `maxLength`**: writing that test turned up that the attribute
      bounds typing but not a value set any other way, so an 11th digit survived
      until the handler did the slicing. Two new tests, both checked failing
      against the hardcoded 6.
      **Nothing needs changing in Supabase for this** — 8 works, 6 works, so
      does anything between.

- [x] **HUB-1 — a settled game is one line, not a scoreboard.** Owner call,
      2026-08-22: *"for the hub we just do a small one line card of the matchup,
      final score, the bets they had on that game and if they covered or not."*
      The full position row spends ~120px on team rails, a cover strip and an
      aura built for a game still in doubt. On Aug 29 a viewer can hold
      positions across eight openers plus the NFL card, and settled games push
      everything still live below the fold — **the hub stops answering "what
      have I got riding" at the moment it has the most to say.**
      Scoped to the hub by owner call; the slate keeps its full card.
      **The verdict half already existed and is the part worth stating.**
      `verdictForBet`/`verdictForPick` prefer the grader's stored `result` over
      the live formula, so the words are **Won / Lost / Push / Void** for
      spread, total **and moneyline** alike. That matters beyond tidiness: a
      final score settles a spread and a total on its own, but only the stored
      row can speak for a moneyline priced at real odds, or for a wager that was
      voided — and the live vocabulary would have said *"Leading by 4"* on a
      game that finished hours ago.
      **One definition, two shells.** The position list is built once and
      rendered by both the compact and the full row. Writing it twice is how the
      two drift into disagreeing about a result, which is the same failure
      LiveSituation was extracted to end.
      The line-move readout is dropped on a final: `heldVsNow` measures your
      number against a board that has stopped, and the closing number is CLV,
      which has a home on `/receipts`.
      Same `glass-wrap`/`card` shell and the same final aura strength (0.1), so
      it reads as the same family scrolled past. Loser dimmed, as the tall row
      already does it. Eight tests; verified by mutation twice — switching the
      compact branch off turns four red, and deleting the "trust the grader"
      line turns the moneyline and Push/Void cases red on their own.
      **Not seen rendered.**
- [x] **HUB-2 — the results are gone before anyone wakes up to read them.**
      Found 2026-08-22 while sizing HUB-1, and it is the larger half of the same
      complaint. The hub's positions are filtered to the current week
      (`home.ts:553`, `:582`), and `fetchCurrentSlate` points at the week of the
      **next kickoff** — so the pointer rolls the instant nothing in the week is
      live or still scheduled. Week 0's last game kicks **9:00 pm CT Sat Aug 29**
      and finals around midnight; **every graded card from that Saturday
      disappears at once, hours before anyone opens the app on Sunday.**
      HUB-1 makes those rows compact. It does not make them present: a tidier
      row that is not there is still not there.
      What survives is the record — group standings, `/ledger`, `/receipts`,
      `/recap/[week]`. Only the position cards roll.
      **This is the roadmap's Monday question failing outright.** `docs/ROADMAP.md`
      §"seven days, seven questions" has Monday as *"How did I do? Who won the
      week?"*, and the hub cannot answer it, because by Monday the pointer moved
      on two days earlier. F4/F5/F6 (homepage-by-day) is the feature that owns
      this; the specific defect was not recorded anywhere until now.
      **Recommended shape, not built:** keep a graded position until the next
      game the viewer holds a position in kicks off, capped at 7 days. Derived
      rather than a magic number — results stay up exactly until there is new
      skin in the game, then clear themselves — and it survives Thursday games,
      NFL Sunday/Monday and bowls. The simpler alternative is a flat 48 hours
      after the final, which is easier to reason about and will be wrong for
      some calendar shape in November.
      **Built 2026-08-22, on owner call** — *"we should build a hub2 and close
      this out"* — overriding the defer above, which is recorded rather than
      deleted because the reason for it still stands: this changes the window on
      the surface being watched on the 29th.
      **And the shape recommended above is wrong.** "Until your next kickoff"
      does not survive a Saturday: your noon game finals at 3pm and your 6pm
      game kicks three hours later, so the rule would clear the afternoon's
      results while the day was still going. Shipped as a **duration** instead —
      `GRADED_HOLD_MS`, 48h **from kickoff**, since nothing stores a reliable end
      time for a CFB game (`last_play_at` is the NFL edge function's heartbeat
      and is null for most of the board). A 9pm CT Saturday kick is therefore
      held through Monday evening and gone before Wednesday's board matters.
      Duller than the derived rule, and correct.
      **The week counters stay week-scoped.** `myWeekPicks` feeds "3 picks in
      this week" as well as the positions list; widening it would have made the
      progress line start counting last Saturday. Held rows join the positions
      list only.
      **One narrow read, and only when there is something to ask about** — for
      most of the season nothing sits outside the week, because the pointer
      covers a position from the moment it is made until its slate ends. The ids
      then widen `fetchSlateView`'s week filter rather than running that
      fifteen-query loader a second time for a handful of rows.
      **The trap was where `season_type` sits.** Left outside the `or` as
      another `.eq` it silently drops any held game whose type differs from the
      current pointer's — an NFL preseason final once the pointer rolls to the
      regular season, which is exactly the handoff week this row exists to
      survive. A dropped row is not an error; the position is simply absent,
      which is the bug itself. Now inside the `or`, with a source scan pinning
      it and mutation-checked. Held ids are constrained to integers before being
      interpolated into that filter — they arrive through a public signature.
      Nine tests. **Not seen rendered.**
      **Folded in on owner question — *"does this make them look more visually
      appealing too with logos and green or red if won or loss?"*** The honest
      answer was half yes: the green/red was already there twice, in
      `ResultChip` (`bg-win/12` + ✓, `bg-loss/12` + ✗, `bg-push/12` + –) and in
      the card's aura. **Logos were not** — the row used text abbreviations
      while `TeamMark`, which renders a logo and falls back to a colour-filled
      monogram, was sitting unused two directories away. Both crests now sit in
      the score line at `size={20}`, the smallest size already in the app, so no
      new value enters the scale. The abbreviation stays beside the mark rather
      than being replaced by it, because the fallback is a monogram and a row of
      monograms with no letters is worse than the text was.
      **The aura went 0.1 → 0.35, and only when there is a verdict.** 0.1 is the
      tall card's setting for a final, tuned for a row that already spells the
      outcome out in a cover strip and two team rails; this row is mostly
      verdict, so the glow is what makes a scrolled column of results readable
      as colour before it is read as words. A settled game the viewer held
      nothing on keeps the faint team-colour wash. **That number is a guess made
      without seeing it** — the one thing on this row to eyeball on the 29th.
      Two more tests, both mutation-checked.

- [x] **HUB-3 — five settled games were the page.** Owner screenshot,
      2026-08-22, minutes after HUB-1/HUB-2 deployed: *"There's gotta be a
      better way we can show this."* The rows worked — logos, scores, WON/LOST,
      green and red — and there were **five of them stacked above the fold**,
      roughly a thousand pixels of scroll, with the one pick still undecided
      (USC −37) pushed off the top by games that had already finished.
      **HUB-1 made each settled row short. It could not make five of them stop
      being the page**, and the answer was never a smaller row: it is not
      rendering them expanded at all.
      Each section now splits — live and upcoming rendered as before, everything
      settled folded into a `<details>` behind one line: **SETTLED · 4-3**. Tap
      to open. That is also the roadmap's Monday question answered in the form
      it actually has (*"how did I do"* is a record, not five cards).
      **Closed by default every time, and no fold at all until something has
      settled** — so a Saturday still in progress is untouched, with no empty
      disclosure and no chevron to explain.
      **`<details>`, uncontrolled.** The obvious shape — `useState` seeded from
      an effect — is a cascading render, which the linter caught, and a
      hydration hazard besides: the server cannot know what this browser last
      chose. The element owns its own state, an effect nudges the DOM once, and
      React is never told. The preference is remembered per device; both storage
      calls are guarded, because a private window must render the section rather
      than throw over a chevron.
      **The record is counted off the grader's stored `result`** — the same
      source the row chips read, so the summary cannot disagree with the list
      underneath it. A void is not counted (it never happened) and neither is an
      ungraded final: the grader settles within a tick of the whistle, but that
      tick exists, and the fold says **"1 final"** rather than "0-0" until it
      has an answer.
      Eleven tests, mutation-checked twice: rendering everything flat turns
      three red, defaulting the fold open turns another. **Not seen rendered** —
      the screenshot that prompted this is the only view anyone has had of the
      rows it folds.
      **Recorded, not built:** the fold shows a W-L record, not units. `HomeBet`
      carries no `units` in the hub payload, and plumbing it through for a
      summary line was more than this was worth tonight.
      **⚠️ The fold shipped invisible, and the fix is the more interesting half.**
      Owner screenshot minutes later: *"The settled expand option needs to stand
      out way more. I almost missed it."* It was a **10.5px label on the page
      background, sitting between two glass cards** — which is the visual
      grammar of a section HEADING. It was styled as a caption for the cards
      around it and read as exactly that; nothing about it said *press me*.
      It now wears `card card-hover`, the same surface every other pressable
      object on the hub has, so it reads as a sibling of the rows rather than a
      label for them. The count moved into the app's own accent chip — the same
      treatment a logged bet wears, an affordance the eye has already been
      taught on this page — and says **"5 games"** beside the record, which is
      the one thing the word SETTLED cannot tell you. The record went 10.5px dim
      → 14px semibold chalk.
      **And it never met the 44px rule.** `px-1 py-2` is about 32px; DESIGN.md's
      thumb-zone bar has said 44 the whole time and this row quietly did not.
      `min-h-11` now, pinned by a test.
      Four more tests, mutation-checked: stripping the card surface and the
      count turns all four red.
      **Third pass, same night, and the second time my read of this row was
      wrong.** Owner, on the rendered card: *"do you think this is still eye
      catching enough?"* No — it was still a short dim band between two tall
      bright cards and a section heading, which is the shape of a divider. Two
      things were working against it, both visible only rendered: **"SETTLED"
      was dimmer than the headings it sat between** (`text-[10.5px] text-dim`
      against their `text-sm text-accent`, so the one row that IS a control was
      the faintest thing near it), and **the record carried no colour at all**.
      The label now matches those headings — `text-sm text-accent` — and the
      record went 14px chalk → **18px, tinted by which way the week went**
      (`recordTone`: green ahead, red behind, chalk even; pushes do not decide
      it, since a 3-3-4 week is even however it is spelled).
      **The tint is the substantive half.** Without it 4-4 and 8-0 are the same
      shape, and the row is a button rather than a result — nothing about it
      rewards looking. Seven more tests. · **eyeball on the 29th**
      *(Recorded because the pattern matters: every visual judgement on this row
      was computed from a stylesheet and wrong twice. Both corrections came from
      a screenshot this session cannot take.)*

- [ ] **REHEARSE-1 — the dress rehearsal cannot include the freeze, and the
      §2.5 row asks for a scratch week that does not exist.** Found 2026-08-22
      while running the Aug 22–23 rehearsal on owner instruction. The row says
      *"dispatch `refresh-lines`, `sync-games`, `scoreboard-loop`,
      `freeze --force` against a scratch week"* — there is no scratch week.
      `freezeJob` takes no week argument; it reads `fetchCurrentSlate`, and the
      current slate is **Week 0, the live one**.
      **Measured before dispatching rather than after**: `FREEZE_HORIZON_DAYS`
      is **8**, the next CFB kickoff was **7.08 days** out, so `freezableGames`
      would have taken all 8 openers **with or without `--force`** — the flag
      only widens a horizon that was already open. `predictions` is append-only
      and `alreadyFrozen` skips a game that has one, so those rows would have
      become **the permanent Week 0 receipts**, priced a week early.
      **And priced on nothing.** CFB's newest line snapshot is **2026-08-07**,
      because `refresh-lines` is still behind its own idle guard until 16:00 UTC
      today. The Aug 28 row asks to *"verify one frozen row per Aug 29 game,
      correct `model_version`, non-null `vegas_spread` and `total`"* — a
      rehearsal freeze today produces exactly the rows that check would fail,
      and it produces them irreversibly.
      **So the freeze was not run.** Everything else was, and is recorded in the
      Aug 22–23 row below.
      **What would make it rehearsable, not built:** a `--dry-run` on
      `freezeJob` that prices every game it would freeze and prints the batch —
      same code path, same `freezableGames`, same pricing, no insert. It is the
      only job in the chain with no safe way to exercise it, which is a strange
      property for the one that writes the receipts. · **decision** · S

- [x] **SYS-1 — the consensus flag has never once been true, and cannot be.**
      Found 2026-08-22 by the first `freeze-dry-run`: all 8 Week 0 rows carried
      `consensus_flag: false`. Not chance — structural.
      `priceGame` requires **all four** of model, SP+, FPI and Elo to be
      non-null before it even evaluates agreement (`ratings.ts:680`). And
      `system_ratings` has **no Elo row, in any season, ever**:

      | season | system | rows |
      |---|---|---|
      | 2026 | fpi | 276 |
      | 2026 | sp | 138 |
      | — | **elo** | **0** |

      `syncSystemsJob` calls `cfbd.eloRatings(SEASON)` **with no week**
      (`jobs-core.ts:1080` pushes `r.elo` over whatever came back). `/ratings/elo`
      with no week, on a season with no games played, returns nothing — so the
      loop pushes nothing, the job reports `rows: 276` (sp 138 + fpi 138) and
      goes **green**.
      **Nothing could have caught it.** `probe-cfbd` calls
      `eloRatings(PAST, 2)` — **2025, week 2** — gets 136 rows and passes. The
      probe proves the route works; it cannot prove the season being played has
      data. Exactly the shape of the talent gate, which was watched for weeks.
      **This retires a claim in the record.** The note that the flag's inputs
      "previously never passed, so the flag could only ever be false" reads as
      fixed. The margins are passed now — and the flag is still always false,
      because one of the four was never in the database to pass.
      **What to decide, not just fix:** whether Elo needs a week parameter (or a
      most-recent-week fallback), and whether consensus should require all four
      or agree on three when one system has no data for the season. The second
      is the real question — as written, one absent feed silently disables a
      flag that every frozen receipt carries.
      **Answered and shipped 2026-08-22, owner call: option A.** First the
      cheap possibility was ruled out — `eloRatings(SEASON)` now falls back to
      week 1 when the seasonal call is empty, and a dispatched `sync-systems`
      (Actions 32599333453) came back `by_system {sp:138, fpi:138, elo:0}`,
      `empty_systems ["elo"]`. **CFBD has no 2026 Elo at all**, seasonal or
      week-scoped. Not a parameter problem.
      So consensus now means *the model and every external system THAT HAS A
      NUMBER lean the same way against the line*, with at least
      `MIN_CONSENSUS_SYSTEMS` (2) externals present. Two is the floor because
      one external is the model plus a friend and none is the model agreeing
      with itself — a **definition, not a fitted parameter**, so it sits beside
      `priceGame` rather than in `DEFAULT_PARAMS` and needs no tuner.
      **`MODEL_VERSION` deliberately does not move**: `consensusFlag` annotates
      a receipt and feeds no spread, edge or probability, so nothing downstream
      changes and AGENTS.md's gate is not in play.
      The freeze records **how** the flag was reached — `adjustments.consensus
      { agreed, available }` — in the existing jsonb rather than a new column,
      which matters six days out: a column would have to be applied to
      production before the code writing it deploys or every insert fails. It
      also stays truthful when Elo returns and the denominator becomes 3.
      Seven tests, mutation-checked twice. The per-system counts are the other
      half and the more durable one: `rows: 276` looked healthy for months.
      **Still open, deliberately:** nothing has confirmed a flag actually flips
      true on the eight openers. The dry-run summary reports the three Aug 28
      fields, not the consensus counts, so a `false` there could be real
      disagreement or a rule still not firing. · watch
- [x] **FREEZE-2 — three of eight Week 0 openers flag BIG_EDGE, two with the
      sign flipped.** From the same dry-run. Recorded as an observation, not a
      defect: preseason ratings on teams with zero games played is exactly when
      the model is least trustworthy, and the edge verdict in §1 already says
      edges are information rather than bets.

      | vegas | model | edge | flag |
      |---|---|---|---|
      | −7 | **+3.6** | +10.6 | BIG_EDGE |
      | −9 | −0.7 | +8.3 | BIG_EDGE |
      | −5.5 | **+1.4** | +6.9 | BIG_EDGE |

      Two of those have the model on the underdog outright. Worth an eye before
      the Aug 28 freeze makes them permanent receipts — which is the whole
      reason the dry-run exists.
      **Owner call, 2026-08-24: "Leave the bold calls in."** The eye happened —
      a fresh dry-run re-priced all eight (run `32766820509`; the three
      BIG_EDGEs held: Jax State +7 at NDSU with the model on Jax State
      outright, Sac State +9.5 at EMU, Memphis +5.5 at UNLV with the model on
      Memphis outright; all three carry `consensus 0–1 of 2`, so the external
      systems disagree and the flags say so). Shipping as honest model output:
      the receipts page exists to record exactly this. Nothing held back,
      nothing overridden. Thursday's freeze stamps them as-is.
      **Addendum 2026-08-26: 2026.6.0 retires one of the three on its own.**
      Of the 16 week-0 teams, exactly one carries the new healthy-succession
      term — Memphis, at the fitted −6 (`preseason_components` read directly;
      every other pairing shifts 0.00). That moves Memphis @ UNLV from model
      Memphis −1.4 / edge 6.9 / BIG_EDGE to ≈ UNLV −4.6 against a −5.5 line —
      edge ≈ 0.9, **no flag**. Not an override: the owner's own gated model
      change repriced it, which is the system working. Thursday stamps **two**
      bold calls (JaxSt +7 at NDSU, SacSt +9.5 at EMU — both untouched), not
      three.
      **Confirmed same evening by a real dry-run** (run `33023670814`, 23:32
      UTC, after the Actions queue recovered): JaxSt +3.6 vs −7 (edge 10.6,
      BIG_EDGE) and EMU −0.7 vs −10 (edge 9.3, BIG_EDGE) both hold; Memphis @
      UNLV printed **−4.6 vs −4.5, edge −0.1, no flag, consensus 2/2** — the
      analytical delta exactly, and Vegas moved a point toward Memphis during
      the day (−5.5 → −4.5), converging on the model's old number. Summary
      clean: would_freeze 8, 0 missing, 0 wrong version, all 2026.6.0.
      *(The three afternoon dispatches never entered GitHub's queue at all —
      the API refuses to cancel them as "not queued yet" — and are harmless
      read-only zombies if they ever wake. Scheduled crons ran throughout;
      only dispatch events were affected.)*
- [x] **GRP-6 — the betting group sheet is CFB-only while its own standings are
      not.** Owner report 2026-08-22 with a screenshot: *"on this it doesn't
      show nfl picks on the group it looks like it just has cfb picks."*
      Correct. `BettingHome` calls
      `fetchSlateView(supabase, seasonId, week, …)` — **one league, one week** —
      so the sheet can only ever render the current CFB week's games. Every NFL
      bet a member logs is invisible on the group page.
      **The same page already contradicts itself two sections down.** The
      standings caption reads `CFB 8-9 … · NFL x-x` off `member.leagueSplit`
      (`betting-groups.ts:46`), so the records are cross-league and the sheet is
      not. The ledger is one book by design; the group sheet is the surface that
      forgot.
      **Fixed 2026-08-22.** The data was never the problem — `fetchBettingSheet`
      has read both leagues since 0042 (*"the sheet is its members' one book"*).
      Only the display was week-and-league shaped.
      **Scoped by the selected week's own kickoffs, not by the NFL calendar.**
      The two leagues do not share week numbers and "Week 0" is a CFB idea, so
      what belongs here is what the group had money on *while this week was
      being played*. One narrow read places the off-slate ids in that window;
      only what lands inside it is loaded.
      Reuses `outsideWeekIds` and `fetchSlateView`'s `alsoGameIds` — both built
      for HUB-2 three hours earlier, both asking the identical question — rather
      than a second loader. `WEEK_NONE` is how a caller says *the ids are the
      whole query*.
      The share text and the bets image see the merged set too, or the card
      would have kept omitting exactly the bets the sheet just started showing.
      **Not seen rendered.** · S/M
- [x] **GRP-7 — tap a member, see what they are worth to YOU.** Owner request
      2026-08-22: *"I want to be able to click on another users record and see
      what their stats are as well… what my record is tailing or fading him.
      That's the social fun of it."*
      **Half of it exists and is aggregate, not personal.** `BettingHub` already
      renders They open / Tailing them / Fading them under a member — but those
      are *"how everyone who rode them has done"*, group-wide, and only when
      `timesFollowed > 0`. What is asked for is **the viewer's own** record
      tailing and fading that one person, which is a different number and the
      one that starts an argument.
      The rows are all there — `picks`/`bets` carry who took which side at what
      number, and `TailFadeAudit` already computes this shape for the whole
      group. What is missing is a per-member view and the viewer-scoped cut.
      Pairs with G7/G8/G11, which are held pending a pre-registered sample of
      graded picks — **but this one is not an inference**, it is a record of
      what two people actually did, so it does not need that gate.
      **Built 2026-08-23.** Each standings row (except your own) is now a
      `<details>`: tap and it opens onto **"You tailing them"** and **"You
      fading them"** — `pairStatsFor`'s cut for that one member, which was
      already computed for the pairs panel and never handed to the rows.
      Three states, deliberate: your own row is a plain card (you cannot tail
      yourself); signed out is a plain card (no history to show); signed in but
      never-followed **still expands and answers with dashes** — an expando
      that sometimes opens onto nothing teaches people to stop tapping, and
      "you have never tailed Hayden" is an answer. The caller synthesizes the
      empty pair so the component never has to guess which null it holds.
      The HUB-3 lesson applied up front rather than re-learned: chevron on the
      row, `min-h-11` on the summary, and the group-wide trio keeps its own
      words ("Tailing them") apart from the personal cut ("You tailing them"),
      because they are different denominators and the same label would be a
      lie. Five jsdom tests, mutation-checked — flattening the expando turns
      three red. **Not seen rendered.** · M

- [x] **GRP-8 — the name is the door: a member's full page.** Owner, hours
      after GRP-7 shipped: *"I want to be able to click on their name and see
      other users full stats and bet history. Not just tail/fade."* Built
      2026-08-23 as `/groups/[slug]/member/[memberId]`.
      **A season of bets is a list, and a list belongs on a page, not in an
      accordion** — the GRP-7 expando keeps the quick answer (your two numbers
      against them) and gains a "Full stats & bet history →" footer; the name
      itself links through. Your own name does not link (your page is the
      ledger), and on `/demo`/preview the ids are invented so names stay plain.
      **The page adds no reach a member did not already have.** It renders the
      same `fetchBettingSheet` rows the group home always has — RLS allowed
      exactly this the whole time; the page gives it a URL. Gated like the
      group home: `resolveActiveGroup` + membership, with "not found" and "not
      yours" deliberately one answer, and a uuid not in the group 404s the same
      way a wrong slug does.
      What it shows: overall record/units/ROI/CLV with the form pip, the
      CFB/NFL split, the group-relational trio (they open / tailed / faded),
      **your** tailing/fading pair on someone else's page, and the season's bet
      history newest-first — each row with date, matchup, their side at their
      number, units, tailed/faded counts on their opens, and the grader's
      Won/Lost/Push/Void chip (an ungraded row carries no chip, which reads as
      "still open" without a fifth word).
      Four more jsdom tests, mutation-checked: forcing the name to plain text
      turns the link test red. **Not seen rendered.** · M

- [x] **GRP-9 — the member page grows the deeper cuts: bad beats, who they
      follow, the season in numbers.** Owner, minutes after GRP-8 merged:
      *"I want it broken down by person tailed. And for the bet stats can we
      get more bet stats tracked like the bad beats, etc.?"* Built 2026-08-23,
      all of it derived at read time from rows that already exist — no new
      table, no new write.
      **Who they follow, by person.** `pairStatsFor` run for the member being
      viewed — the identical function GRP-7 runs for the viewer — so the page
      says *"Hayden tailing Chase 3-1 +2.1u · fading Dave 0-2 −2.0u"*, one row
      per group-mate they have ever followed, with the record attached.
      **Bad beats are a join, not a memory.** `cover_flips` (0026) has recorded
      every late ATS/O-U transition live precisely because the moment cannot be
      reconstructed afterwards. A **bad beat** is a graded spread/total loss
      whose game logged a 4th-quarter-or-later flip AWAY from the side they
      held — a loss that was a win in the fourth. Its mirror, the **backdoor**,
      is a win the late flip swung TO them, which nobody mentions at the bar.
      Moneylines are excluded by construction: `cover_flips.market` is spread
      or total only, and a blown ML lead is a different fact that table does
      not record.
      Also on the page: **by-market records** (spreads / totals / moneylines,
      with exotics pooled under "Other" — a grid of one-bet categories reads as
      noise), **current run** (pushes neither extend nor break it: a heater
      does not end on a tie), **longest heater**, **best win** by what it paid
      and **worst loss** by what it risked, since a loss pays nothing and its
      size is the stake.
      All pure functions in `src/lib/bet-stats.ts`, twelve unit tests covering
      the semantic edges (a pre-4th flip is just football; a total flip is not
      a spread bad beat). **Not seen rendered**, and the bad-beat counts start
      at whatever `cover_flips` has actually witnessed — the table only began
      recording on 0026, so early-season numbers are floors, not history. · M

- [x] **GRP-10 — the season's numbers come home to the ledger, and the follow
      list learns to speak in sentences.** Owner screenshot, 2026-08-23, on the
      first rendered member page: *"It's a bit confusing on the who they follow
      for fading and tailing. Also I wanted the season, in numbers to be on
      their personal ledger as well."* Both fixed 2026-08-23.
      **The confusion was direction, and the dashes.** A row reading
      `chasevandiver   tailing —   fading 0-1` never says whose record it is or
      which way the verbs point. Now: a subtitle under the heading —
      *"{name}'s record when they bet behind — or against — each group-mate"* —
      the verbs are phrases with a subject (*"tails them 3-1 +2.1u"*), and **an
      empty half simply is not said**: the dashes were most of the noise. A
      followed member with nothing graded reads *"followed, nothing graded
      yet"*. The group-wide trio also renamed — *"Others tailing them"* — so
      the three tail/fade denominators on one page (the group's, yours, theirs)
      each carry their own words.
      **"The season, in numbers" is now on `/ledger` too**, between the curve
      and the tail/fade audit — bad beats, backdoors, current run, longest
      heater, best win, worst loss, computed for your own book. Extracted to
      one shared `SeasonNumbers` component rather than two copies, because the
      tiles carry *definitions* (what counts as a bad beat, what breaks a run)
      and two spellings of a definition is how one word comes to mean two
      things on two pages. `bet-stats` generalised to a structural `StatBet`
      so the ledger's rows fit without a mapping layer that would drift.
      **Not seen rendered.** · S/M

- [x] **SLATE-4 — the orphaned "↑ 3" on a live card.** Owner screenshot,
      2026-08-23, PHI@NE in Q4: *"What is the up arrow 3 above the bet sheet?
      It looks weird."* It is the **line-movement indicator** — spread moved 3
      off its opener, arrow for direction — and pregame it reads fine, sitting
      among labelled chips. Live, every neighbour hides (`EdgeChip` null
      without a prediction, `ConsensusChip` off, `WatchRating` gated `!live`,
      bet chips settled away) and the glyph floats alone with its explanation
      in a hover tooltip a phone cannot show.
      **It is also stale by then**: the movement is PREGAME movement, the board
      has stopped, and the number that matters mid-game is the one you hold —
      which the SHEET below already shows. Same reasoning as HUB-1 dropping
      held-vs-now on a final. Gated `!live && !settled`, matching the
      `WatchRating` beside it. Two tests, mutation-checked. Fixed 2026-08-23.
      **SLATE-4b, same night:** *"there's still a weird gap where it was."*
      Gating the glyph left its ROW behind — an empty flex div spends no height
      of its own, but the wrapper's padding plus the layers' own margins still
      opened a dead band between the last play and SHEET. The row now renders
      only when something will sit in it, `hasTagRow` mirroring each child's
      own null condition. One more test, mutation-checked. · S

### 2.1i The pool lane — owner report, 2026-08-21

Six requests from a night of using the app against live football, in the order
they were given. POOL-3…POOL-6 are queued below; POOL-1 and POOL-2 shipped
first because neither needed a decision.

- [x] **POOL-1 — Groups takes the thumb-zone slot, and carries the badge.**
      Groups and Games swap places in `NAV_ITEMS` (both navs, one list — the
      module header is explicit that splitting it is how they drift). The pool
      is what people open the app to do on a Saturday; the arcade was holding
      the middle of the bottom bar.
      **The badge is the half that needed building.** A pick is the only thing
      in this app that expires, and the only thing that said so was a push —
      which needs a group week to exist, permission granted, and the phone
      nearby. `openPickCount` (`src/lib/picks-due.ts`) is one rule, shared by
      the badge and mirroring `notifyPicksDueJob`, so the tab and the
      notification cannot disagree about what "done" means: any pick on a game
      counts it handled (a board can ask for two markets on one game, and
      badging someone who did everything it asked is how a badge gets ignored),
      and locked games are not owed.
      **A bug caught by writing the comment rather than by running the code:**
      the first cut fetched locked games as `not start_ts is null AND lte now`,
      which had TBD kickoffs exactly backwards — SEC-13 keeps those un-pickable,
      so an un-pickable game would have been the one thing keeping the badge
      lit forever. Now `start_ts.is.null,start_ts.lte.now`.
      Its own route (`/api/picks-due`) rather than page data: `AppNav` renders
      on every page and this would otherwise be a query every route pays for.
- [x] **POOL-3d — a crew member's second pick was being thrown away.** Owner
      question, straight after POOL-3c shipped: *"is it going to have all of the
      picks listed so it would say Dave USC & Over and Ann SJSU & Under?"* It
      was not — and the reason was worse than a display gap. `fetchSlateView`
      kept **one pick per mate per game** and discarded the rest, on a comment
      that was right when it was written: *"a crew line reading 'Dave home,
      Dave over, Dave home' is three renderings of one opinion."* True for a
      one-line summary; false the moment the card listed picks. A member who
      took the spread and the total showed as their spread alone, so **the card
      disagreed with the board about what they had picked.**
      `CrewPickView.picks` now carries every market, grouped one entry per
      person — which keeps The Panel seating one person in one chair while the
      card can say "Dave USC & Over".
      **Market and side only, deliberately not the line.** The crew query never
      reads `line_at_pick`, so a crew row printing "USC −37" would be claiming
      the price *they* got from a column nobody fetched. Their side is the fact;
      the number belongs beside your own pick.
      **"With you" now means sharing ANY side**, since a member can hold two:
      the person on your team and the other total is with you on the thing you
      are both watching, and calling them a fade would be the card picking an
      argument.
- [x] **POOL-3c — the pool layer reads like the sheet.** Owner request with a
      screenshot: *"get rid of the tags for the group pickem picks and list them
      like we have the bet groups. So it should say (group name) 'You USC -37 &
      Over' then list if anyone else is on the same side or what the other
      pickems are in that group."*
      The card was telling one shape of fact two ways: **chips in the tag row**
      for your picks, a **count** for everyone else's. A tag row is for facts
      about the game; "you took USC −37" is a fact about you. Both are gone,
      replaced by one POOL block built like SHEET — group name, a `You` row,
      then the room, each with their record.
      **Your picks collapse into one row joined by `&`.** "USC −37" and "Over"
      are one decision about one game, and two rows implied two.
      The group's name needed threading — page → SlateView → CardGrid →
      GameCard — because the pool layer had no idea which pool it was showing,
      the way the sheet always has.
      *(Supersedes POOL-3's side-grouped list and POOL-3b's placement. Those
      answered the letter of "list who picked what"; this is the form.)*
- [x] **POOL-1d — the hub's Groups card is the groups SECTION.** Owner
      correction: *"I wanted it to have the same format as the current group
      section so it'd have your groups you're in, plus your standing in the
      group/record."* The first pass put a single link row at the top — a card
      that named the destination and said nothing about it, which is a worse
      version of the tab that was already there.
      The section is hoisted instead: the same `GroupStandingRow`s, with place,
      field and record, now sitting where the arcade card used to be. Moved
      rather than copied — it appears once, and a test pins that.
      The picks-due line rides above it as its own row, so the count sits with
      the pool it belongs to rather than floating on an icon.
- [x] **POOL-1b — the swap the owner meant was the HUB, not the nav.** Owner
      correction, 2026-08-21: *"I wanted the groups card switched with the games
      tab on the users hub screen."* POOL-1 moved the bottom-bar tabs, which was
      not wrong but was not the ask. The **home hub** led with the arcade — the
      first card under the live banner — while the pool, the thing with a
      deadline on it, was a section, most of a screen down. Groups now takes
      that slot and Games moves down beside the standings. The nav swap stays;
      the two are consistent.
- [x] **POOL-1c — the badge was on the wrong surface, and said the wrong
      thing.** Owner: *"there's a 9+ notification on the groups tab which is
      confusing. I thought the notification to make sure you've made all your
      picks would go on the home hub."* Both halves are right, and the second
      explains the first: **a number floating over an icon cannot say what it is
      counting.** "9+" over a Users glyph could be nine anything.
      The count moved to the hub's Groups card, where it has room to be a
      sentence — *"3 picks still to make."* — and the nav badge is gone, along
      with the `badge` field on `NavItem` (nothing else was ever going to earn
      one, and a field with no members is an invitation).
      The rule did not move: `fetchOpenPickCount` is now one server-side
      implementation used by both the hub and `/api/picks-due`, so the card and
      the route cannot drift.
- [x] **POOL-3b — the named pool line belongs at the BOTTOM, in every state.**
      Owner correction with a screenshot: *"see how on the slate cards it just
      has little tags for what you picked in the group and the bet? I want the
      pickem picks shown at the bottom with who picked what on that game."*
      POOL-3 named the crew — and the card only rendered that line **while a
      game was live**. Pregame it fell back to a count chip in the tag row
      (`1 SJSU · 1 USC`), which is exactly the state a reader is in when they
      care who is on what.
      The line now sits at the bottom in every state, above the money layer and
      in the same shape: **POOL** then **SHEET**, each with the same labelled
      header, so the card's two layers read as a pair rather than as one feature
      and one leftover. The count chip is deleted rather than kept beside it.
- [x] **POOL-3 — the crew line names people instead of counting them.** Owner
      request: *"on the game cards it just says a number on how many people
      picked what team — can we do the same thing like tail/fade, list who
      picked what."*
      **The tail/fade shape already existed** — initials, names and records —
      but only on the branch where the viewer has a pick of their own. The
      branch a reader sees *before* picking counted them: `Crew: 3 HOU · 2 LV`,
      the least interesting true thing the card knows. Both branches now render
      the same object; the overlapping-initials cluster was the same picture
      drawn twice and is now one `CrewPips`.
      **No new reveal.** RLS hands this component another member's pick only
      through `picks_revealed` (0023) — either the group shows picks as they
      land or it hides them until kickoff, which are the two options that
      already exist. A hiding group passes an empty list until kickoff, so the
      rule stays the database's and this stays presentation.
- [x] **POOL-4 — the share menu opened off-screen, twice over.** Owner report:
      *"the share button for the pickem doesn't pop anything up — it looks like
      it's getting caught where it doesn't show up because it's being clipped
      by another card."* Not clipping, and not one bug but two, either fatal
      alone:
      **Direction.** The menu opened downward (`mt-1.5`) from a button that
      lives in `PickBoard`'s **fixed bottom bar**. There is no "below" there.
      **Stacking.** That bar is `z-20` and forms its own stacking context, so
      the menu's `z-30` could never rise above the bottom nav at `z-40`.
      Positioned correctly it would still have opened underneath the nav.
      Fixed by portalling to `document.body` and measuring the button: it flips
      upward when there is no room below, and sits at `z-50`. That answers both
      faults and every overflow ancestor a future caller might add — the same
      component is used in the ledger header, in GroupHub and in the thumb-zone
      bar, and it is now right in all three.
- [x] **POOL-5 — the notification toggles were the silent control.** Owner
      report: *"the notifications don't really do anything — I clicked one on my
      admin account and on my test account and nothing popped up."*
      **A "Send a test" button already existed** on `/me`, shown once push is on
      for that device; it was not what got clicked. The per-kind checkboxes were,
      and they were the one control on that card that answered with silence —
      **and discarded their result**, so a failed save left the box ticked while
      the database had refused it. A control that reports nothing is
      indistinguishable from a control that does nothing, which is what the
      report says out loud.
      They now confirm ("Saved — you'll get these") and, on failure, put the
      switch back where the database left it and say why.
      **The push plumbing itself is fine** and the evidence was already there:
      3 subscriptions, 6 settings enabled, `notify-picks-due` green — and
      `{"notified": 0, "group_weeks": 0}`, because no group week exists yet.
      Nothing is due until there is a board. That is the Aug 27 row, not a bug.
- [x] **POOL-6 — pick'em scores in points; bets keep their units.** Owner call
      2026-08-21, with both edges settled the same night: **a push scores 0**,
      and **survivor is untouched** — it stays alive/eliminated, which is not a
      score at all.
      Units carry the −110 convention, so a 10-5 week read `+4.1u`: a number
      nobody can check in their head or argue about at a bar, and a book's
      arithmetic wearing a pool's clothes. `Tally.points` is one per win,
      nothing for a loss, nothing for a push — spelled `points: wins` rather
      than aliased, so the day someone wants a half-point for a push there is
      one line to change.
      **Added beside `units` rather than replacing it.** `tally` is shared with
      `bets`, where units are the entire point and a "point" would be
      meaningless. Two currencies in one row because they are two different
      games.
      **The projection and the odds column had to move with the board.** The
      Pool Machine raced in units and `weekWinOdds` simulated in units; leaving
      either would have put a book's answer beside a pool's standings. Ties are
      now genuinely common — points are integers and −110 units almost never
      tie — which is what the sim's leader-splitting was always for and had
      almost never exercised.
      **The one behaviour change worth stating: a loss costs nothing.** Under
      units it was −1 and a bad week could go negative. A pool cannot.
      Straight-up weeks gained a score they never had: the old unit line was
      gated on a priced market, so the one format where the score is most
      obvious showed none.
- [x] **POOL-2 — the week builder starts empty and shows the line.** Games
      already defaulted to unchecked; **Spreads did not**, and a pre-ticked
      market is the one box on that form that got saved without anyone deciding
      it. Save stays disabled until a market is chosen, which is the form
      asking instead of assuming.
      Each row now carries the consensus spread and total beside the kick time —
      the same numbers the slate shows, so "is this worth putting on the board"
      is answerable without leaving the page. Null renders as `—`: most of the
      week, for a late-season game, no book has posted.

### 2.2 This week (Aug 14–18)

- [x] **P1-1** Shipped 2026-08-13. A **Game status** section on `/admin`
      postpones, cancels or restores a game, and voids its open picks and bets
      **inline** rather than waiting for Sunday's `ratings-update` — a game
      postponed at noon on a Saturday would otherwise show open picks on a game
      that will never be played for up to a week. Both callers share
      `voidWagersForGames` in the new `src/lib/void.ts` and both are idempotent,
      so the Sunday pass stays as the backstop.
      Service-role write, deliberately: `games` is SELECT-only under RLS with no
      update policy, so a cookie-client write would affect zero rows and report
      success (audit 06/SEC-11's exact shape). Opening an update policy on the
      one table every anonymous visitor reads was the worse trade.
      **`nextGameStatus` refuses more than it allows**, because voiding is
      destructive to other people's picks with no undo: a `final` game cannot be
      voided (grading has already written results, CLV and units), a live game
      cannot be *postponed* (the scoreboard loop overwrites it within a tick
      while the voids persist) though it can be canceled, and an unrecognised
      status is refused rather than defaulted. The two destructive buttons arm
      before they fire. 14 unit tests.
      **Two things found while building it, both fixed here:**
      **(a) "the member re-picks" did not work.** `jobs-core.ts` has carried
      that comment since 0013, but `make_pick`'s `on conflict do update` set
      only `side`, `line_at_pick` and `locked_at` — so a re-pick on a revived
      game kept `result='void'`, and the grader selects on `result is null`. It
      would never have been graded. Migration **0034** clears `result` and `clv`
      on replace, which also fixes the general case of any pick replaced after
      grading. Proved by DB assertion: the test fails without the change.
      **(b) a voided pick rendered as nothing** at five sites, so a member whose
      pick was voided watched the chip silently disappear. It now shows, through
      the same neutral styling as a push — except on the home hub, which labels
      its chips in words and would have said "Push" on a canceled game.
      0034 also makes `games.status` a real check constraint (`not valid`, so it
      cannot fail on a legacy row): the five states had lived only in a comment
      since 0001, which was survivable while only the sync jobs wrote the column
      and stops being once an admin can. 11 new DB assertions, 129 total.
      *(`05:N9` in `audit/CHECKLIST.md` is now genuinely done rather than the
      partial §7 records.)*
      **Not verified from here:** the end-to-end run needs the live database —
      void a scratch game from `/admin`, confirm the card reads POSTPONED,
      confirm `job_runs.detail` on the next `ratings-update`.
- [x] **09:P-16** Load rehearsal — run 2026-08-24, **both bars pass**. Not
      owner-run in the end: `next build && next start` in the dev container
      against the production database (real Week 0 data — 8 CFB games, NFL
      preseason — anon/RLS traffic, GETs only), which beats the seeded-fixture
      plan on realism and skips the seeding. Numbers, recorded like a tuner
      result:
      - **Tick** `/api/slate?sport=cfb&week=0` = **9.1 KB** uncompressed
        (NFL slate 17 KB) vs the 300 KB bar — 33× under. The P-1/P-6 slimming
        is what did this; at 60 games it extrapolates to ~68 KB, still 4× under.
      - **`autocannon -c 15 -d 30`** on the tick: 1,075 requests, all 200,
        p50 357 ms / p97.5 921 ms / p99 1.19 s — **p95 < 1.5 s passes**.
        15 connections sustained is ~75× the real load (15 users polling
        every 30 s ≈ 0.5 req/s).
      - **`-c 30 -d 30`**: p50 643 ms, p97.5 1.53 s, 1 timeout in 1,131;
        throughput plateaus ~38 req/s. The tail crosses the bar at double the
        defined concurrency — noted, not a failure; the bar is set at 15.
      - **Pages at `-c 15`**: `/slate` p50 434 / p97.5 992 ms; hub `/` p50
        472 / p97.5 896 ms; zero errors on either.
      **What this did not measure:** Vercel's serverless runtime (this was one
      container process — per-invocation scaling should do better under
      concurrency, cold starts worse) and the realtime fan-out half of
      `audit/09 §8` step 4 (P-17's anon-subscription question). The 60-game
      Saturday itself stays extrapolated until a real one happens — re-check
      the tick size in the September FREEZE-1 window.
- [x] **P1-3** `.env.example` committed, 2026-08-13, plus the `!.env.example`
      negation under `.gitignore`'s `.env*`. **20 keys, not 17** — the count in
      this row was low; every `process.env` read in `src/`, `scripts/` and
      `jobs.yml` is now in the file, verified name by name. Grouped by concern
      with the two things that have already cost time written down: the Actions
      secret is named `SUPABASE_URL` and is passed through as
      `NEXT_PUBLIC_SUPABASE_URL`, and `SUPABASE_DB_URL` must be the session
      pooler URI. `README.md` step 1 now refers to a file that exists.
- [x] **P1-5** `/ratings` empty state, 2026-08-13. With no rows the page used to
      render sortable column headers over an empty `<tbody>`, a scale explainer
      ending "…is where that team sits among all 0", and a footnote explaining
      why a column that isn't there is hidden. It now early-returns the same
      house empty state `/rankings`, `/standings` and `/edges` already use, and
      the subtitle no longer claims "preseason" when the real state is "nothing
      has loaded" — those were the same string before.
      **Not seen rendered:** the page needs a live Supabase to load. The markup
      is the shipped pattern from `rankings/page.tsx:41-53` reused verbatim
      rather than new markup, which is the basis for believing it looks right.
- [x] **P2-1** Fixed 2026-08-13 with a shared `scripts/lib/env-num.ts`, because
      the bug was never only `PRESEASON_TILT_CARRY`. `Number("")` is `0`, so
      **every** numeric env guard in the repo read a blank variable as a
      deliberate zero: the tilt carry disabled itself
      (`build-preseason.ts:82-86`, the case `04:DQ-13` claims was fixed and
      wasn't — it closed the NaN half only); `envDays` returned **0 instead of
      the fallback**, so `LINES_IDLE_DAYS=""` would have collapsed the idle
      horizon and made every lines run skip; `CFBD_MONTHLY_BUDGET=""` set the
      scoreboard budget to zero, which throttles at 80% of nothing; and
      `SCOREBOARD_INTERVAL_SECONDS=""` gave a zero-second poll interval. An
      empty variable is what `FOO=` in a shell and an unfilled GitHub secret
      both produce, so blank now means unset. Garbage still throws, except in
      `envDays`, which keeps its tested fall-back-on-garbage contract on
      purpose: taking a scheduled job down over a typo'd idle threshold is the
      worse failure. 11 new tests.
- [x] **P2-10** Added 2026-08-13, with one substitution: `0 10-14 * * 6` →
      `scoreboard-loop` as specified, but the lines cron is **`5 10 * * 6`, not
      `0 10 * * 6`**. This row asked for a string that is already the weather
      cron, and the resolve case is first-match-wins, so adding it to the
      refresh-lines pattern would not have given Saturday morning two jobs — it
      would have shadowed line 214 and **silently retired weather**. GitHub also
      dedupes identical `- cron:` entries, so the string cannot simply be listed
      twice. Five minutes later costs nothing and keeps the two independent.
      `jobs-yml.test.ts` now fails if any two tasks ever claim one cron string.
- [x] **P2-11** Narrowed 2026-08-13. Both `gameMedia` calls now go through a
      `media()` wrapper that rethrows anything that is not a `CfbdError` — a
      missing `CFBD_API_KEY` raises a plain `Error`, and a config mistake should
      go red rather than quietly ship a slate with no networks on it — and
      otherwise logs the status with the 401/403-vs-rest split from
      `probe.ts:66-72`, as an Actions `::warning::`. The outcome also lands in
      the job's return value, so a denial is visible in `job_runs.detail` and on
      `/admin` instead of only in a probe. `sync-games` now reports `tv` count
      too. The stale "swallows this silently" notes in `probe-cfbd.ts:55` and
      `probe.ts:13` were corrected in the same commit.
- [x] **P1-4** Spec amended 2026-08-13 rather than a cron added: the code is
      right and §8 was stale. `refresh-lines-burst` is deliberately
      dispatch-only per the owner decision recorded at `jobs.yml:8-12` — lines
      barely move intraday, nobody here bets the moves, and the only number that
      matters is the close. §8 now says so. While in there, two larger §8 lies
      were fixed: it claimed **all jobs run on Supabase pg_cron → Edge
      Functions**, which was never true in production and is now not even
      possible (Q7 deleted that code), and the Stack line said the same.

### 2.3 Docs that contradict the code (Aug 18)

One sitting, ~2 h. Each is a doc edit, not a code change.

- [x] **Q3** Amended 2026-08-13. §2.2 now states the fitted `kFactor` 0.3 and
      carries the reason nobody should re-open it: the joint K/HFA refit picked
      K=0.4 at the **edge of the grid**, bought no margin MAE, and moved the
      0.7–0.8 win-prob bucket from 1.6 points off to 6.2. §2.3 states
      `winProbSlope` 0.101 and, more usefully, that it is not independently
      fitted — it is 1.7/σ, so it moves whenever `marginSigma` does.
- [x] **Q4 / P1-2 — built, and it changes nothing.** Owner chose build over
      amend, 2026-08-13. The bucket is an FCS team's average margin vs FBS over
      **prior seasons only**, split at the median of the qualifying population
      (`src/model/fcs.ts`) — a data-defined split, so `--tune-fcs`'s grid stays
      two-dimensional instead of gaining a free threshold to overfit with.
      **Both params ship at −30.** Because they are *equal*, the bucket is not
      merely inert but **unobservable** — `fcsRatingOf` returns the same number
      either way, so a wrong classification cannot move a prediction. Asserted
      as bit-identity in `replay.test.ts`, with a negative control so the
      assertion cannot pass vacuously.
      **The lookahead trap this nearly walked into:** a bucket computed across
      2023–25 and used to price a 2023 game breaks the replay's one invariant,
      quietly and in the flattering direction. `before` is a required parameter
      and the season filter is inside the function, so a caller who forgets
      cannot compile. Residual, documented in the tuner: the fit window is 1–2
      prior seasons where production gets 3; closing it costs two CFBD calls.
      **Production could not see this signal and now can.** The database holds
      only the current season, so there is no margin history to read at
      runtime; `build-preseason` computes it from the replay corpus and writes
      `teams.fcs_avg_margin` (**migration 0035**, nullable — empty means
      everyone prices at −30, i.e. today). `freezeJob` and `ratingsUpdateJob`
      read it back through the same `fcsTopIds` the backtest fits with, so the
      served rule and the fitted rule cannot drift. Rejected shortcut, recorded
      because it looks right: week-0 `ratings` rows for FCS teams would land
      them in `priors` and the replay would Elo-update them into drifting
      entities.
      Also removed the four hardcoded copies of −30.
      **Identity confirmed by CI, not just locally**: PR #54's auto-triggered
      backtest report is character-identical to run `31563098426`, the Aug 12
      run that shipped 2026.5.0 — every slice row, every opener bucket, and
      `b1 0.035 (t 0.83)` / `b2 0.985 (t 22.87)` at n=2611. A second machine,
      live CFBD data.
      **The tuner run has not happened and must not happen before Week 0** —
      see the row in §2.4.
- [x] **Q5** Amended 2026-08-13. §4 R3 now describes the per-group
      `picks_hidden_until_kickoff` (default false) and the `picks_revealed()`
      gate, including that a TBD kickoff stays hidden rather than open forever.
      The §8 Accounts paragraph repeated the old crew-wide claim and was fixed
      in the same pass.
- [x] **P1-6** Amended 2026-08-13 — §7's nav list reads `Groups`, with a note
      that `/crew` survives as a redirect because the old URL is in people's
      history and in the ledger's footer copy.
- [x] **P2-7** Corrected 2026-08-13 in both files. Tier 1+ is required because
      scoreboard and weather are **entitlements**, not because of quota — a full
      cold 2023–25 backfill is 16 calls against the free tier's 1,000.
- [x] **Bug #9 evidence** Corrected 2026-08-13. Two stale spots, not one: the
      fix table said `.select("id")` + zero-row check, which is gone, and the
      finding's own line range predates the move into the RPC. Both now point at
      `remove_pick` (`0021:255-257`). The finding itself was always right.
- [x] **probe.ts:52** Comment corrected 2026-08-13; **the flag stays on, for
      now.** The sentence was false — the Aug 12 probe pulled 889 rows on a
      Wednesday — and it was the whole stated justification for
      `emptyIsHealthy`, which therefore masks the one symptom that would reveal
      a dead live layer on a Saturday. Two documents disagree on the remedy:
      this file said it should go, `audit/KICKOFF_READINESS.md:69` says it
      "costs nothing and stays". Tightening a health check sixteen days out, on
      an endpoint whose first real in-season call has not yet happened, is the
      wrong trade — so the comment now states the truth and the disagreement,
      and the decision moves to §4 for after Week 0.

### 2.4 Model work that is not accuracy work (Aug 18–20)

- [ ] **Q8** Re-run `--tune-churn`. The Aug 12 portal fix changed the input
      distribution that `returningProdWeight = 6` and `talentReloadStrength = 1`
      were fitted against, so both are now fitted on something that no longer
      exists. Its recorded gain was already inside the ~0.25 SE, so **the honest
      outcome may be `netPortalPoints = 0`** — every other unearned parameter
      here sits at an identity default. Either way it gets a decisions-table
      row. Caveat: `replaySeason` never calls `churnAdjustment`; read how
      `tuneChurn` builds its evaluation before trusting a number from it. · 1 h
      **Amended 2026-08-18 (BT-2).** The wide window helps this more than the
      game count suggests: churn enters only in the between-season prior chain,
      so its effective n is chain transitions × teams — two transitions before,
      nine now. Three things now print with the grid, all pre-registered: the
      **NLL range across the whole grid** (at 2023–25 it was ~0.0004 across
      everything, the signature of an *unidentified* parameter rather than a
      noisy one — if that range does not shrink at 4.5× the transitions, the
      honest answer is 0 and it is 0 permanently); the **per-era argmin**, since
      returning production means something structurally different pre-portal and
      post-one-time-transfer; and the recency rule. The other caveat stands and
      is now the binding one: `netPortalPoints` measures headcount rather than
      talent (04:DQ-12), so a bigger sample fits the same broken input more
      precisely.
- [ ] **`--tune-fcs` — registered, deliberately not run.** The flag, the bucket
      rule and the four pre-registered criteria landed 2026-08-13; both params
      sit at −30 so nothing depends on the answer. **Dispatch after Week 0**,
      not before: `backtest.yml` → experiment `tune-fcs`. Gate 0 is the one to
      read first — if the two buckets' vs-actual bias differs by |t| < 2 the
      split has nothing to correct, and the honest outcome is "one bucket, on
      evidence", which is Q4 finally answered rather than deferred again.
      Either way it gets a decisions-table row with the number. Caveat written
      into the tuner: the fit window is 1–2 prior seasons where production gets
      3, closable with two CFBD calls for 2021–22. · dispatch
      **Residual closed 2026-08-18, and not the way it was written.** The
      widening to 2015–2025 (BT-2) gives the bucket rule up to nine prior
      seasons rather than two, so the "two CFBD calls for 2021–22" patch is
      moot. It also turned up something the row could not have known: bucket
      membership was built from **one season's** FBS list applied to the whole
      window, so a team promoted mid-window counted as an FCS buy game
      forever — this tuner would have answered its own question confidently
      using games that are not buy games (BT-3). Fixed before the run, not
      after it. Dispatch now takes `--seasons`, and the run must carry its
      window label.
- [ ] **Dispatch `observe-scoreboard` over the Aug 29 openers.** The probe
      proved `/scoreboard` **answers**; nothing yet proves it **moves**. A feed
      that renames a status string produces zero writes, `{live_or_final: 0}`
      and a *green* run — a dead live layer and a quiet Saturday are currently
      the same observation. Liveness is only measurable over a live game, once,
      unrepeatably. The instrument exists; the measurement does not. · dispatch
- [ ] **The backtest's headline numbers are computed at tilt 0; production ships
      0.4.** Found 2026-08-13 while correcting `02:M-12`'s comment, which
      asserted the opposite. `backtest.ts`'s `run()` replays with no preseason
      tilt on the stated grounds that this "matches production… unless
      `PRESEASON_TILT_CARRY` has been set" — but the default is in the code, not
      the environment: `build-preseason.ts:91` reads
      `envNum("PRESEASON_TILT_CARRY", 0.4, …)`, so an unset variable changes
      nothing and production carries 0.4.
      **Not changed, deliberately.** Raising the replay to 0.4 silently restates
      every number the calibration report has ever produced, and that report is
      the honesty gate for model changes — including the b₁/b₂ figures in §1 and
      the 2026.5.0 identity check in Q4. Re-decide with
      `--tune-preseason-tilts`, which is the flag that owns this parameter, and
      give it a decisions-table row either way. **Not before Week 0**: nothing
      depends on the answer and it is model work, which §1 says does not belong
      in the next 16 days. · 1 h, after launch

### 2.6 The talent gate, instrumented (Aug 18)

**Both landed 2026-08-18, from one question: which CFBD feed are we actually
waiting on?** The answer had to be reconstructed from a workflow log — the
`preseason-refresh` run of Aug 17 11:15 UTC prints one line per failing gate
and printed exactly one, `talent: 2026 not published, using 2025`. Every other
input the build reads (returning production, portal, coaches, week-1 lines, and
the ≥10 cross-tier games the tier recentre needs) was green, and the build ran
to a full 138-team board on the 2025 talent file before refusing to load it.

- [x] **CFBD-1 — the access probe never looked at the four inputs the season is
      waiting on.** `probe-cfbd.ts` covered 11 endpoints and not one of them was
      `/talent`, `/player/returning`, `/player/portal` or `/coaches`: they need
      no paid tier, so they were never a *tier* question, and the probe was
      built to answer tier questions. The consequence is that "CFBD has not
      published 2026 talent" was an **inference from a fallback message**, never
      a row count. That inference is sound — `cfbd.ts:69` throws on any non-2xx,
      so a renamed route or a revoked key would turn the job red rather than
      print "not published" — but it is reasoning nobody re-derives at 7am, and
      an empty `/talent` for a *completed* season would have produced the same
      sentence forever.
      Fixed by a second table in the probe: the four inputs at SEASON, plus two
      controls — `/talent` at SEASON−1 (proves the route works) and
      `/recruiting/teams` at SEASON (the composite's raw material, and the
      substitute if the composite never lands). `talentReadiness` turns the
      three into one sentence with three possible verdicts, and **broken is red
      while unpublished is green**, because waiting out a bug and waiting out
      CFBD must not look the same. 6 tests. Cost: 11 → 17 calls per probe.
- [x] **CFBD-2 — Q1's `--force` path and the `/model` note are wired, ahead of
      the Aug 26 checkpoint.** `build-preseason.ts --check --force` prints every
      problem it found and exits 0 anyway, so a deliberate stale-talent build
      can ship; the new dispatch-only `preseason-force` task is the whole
      sequence (gate, build, load). **Never scheduled** — a readiness gate that
      can override itself on a cron is not a gate — and pinned by a test, the
      same shape as `backfill-games`.
      What ships is recorded rather than announced in a log nobody opens: every
      `preseason_components.detail` now carries `talent_source` and
      `talent_stale`, `/model` reads them and renders the note, and a rebuild on
      the real file clears it by writing `false` over it. The note only ever
      renders the *affirmative* — rows written before the stamp existed
      (production's 2026.2.0 build) say nothing, and absence must not read as
      "fresh". That is the `emptyIsHealthy` defect, and it is the third time
      this repo has had to write that sentence down.
      **The decision itself is still owed** — this is the machinery, not the
      answer. Q1 in §3. *(Answered the same day; see below.)*
- [x] **CFBD-3 — Q1 answered yes, and dated into the job.** Owner call,
      2026-08-18, hours after CFBD-2 landed. From **Aug 22** `preseason-refresh`
      itself carries `--force`: it stops declining and loads the best build
      available, forced or fresh. `preseason-force` remains for doing it sooner
      by hand.
      **Why a date and not a tap.** The escalation ladder was notice (quiet
      green through Aug 19) → alarm (red from Aug 20) → *and then nothing*. The
      last rung was a human noticing a red run on the right morning, which is
      the failure mode §2.5's own checkpoint warns about in the words "do not
      let this get decided by silence". A dated rung is a decision recorded once
      rather than re-made every morning.
      **Why it is safe.** `--force` changes no number — it only stops the gate
      refusing the load — so on any day CFBD has published, the flag is inert
      and this is an ordinary refresh. On any other day the build carries last
      season's talent and says so on `/model`, and because `ratings` and
      `preseason_components` are both keyed on `(season, team)`, a later
      successful refresh lands on top and rewrites `talent_stale` to false with
      no cleanup and no second decision.
      **What it does not cover.** `preseason-bootstrap` is excluded by name: it
      writes the append-only tables, and a season's first load is not something
      a date should decide. Pinned by a test that reads the condition itself,
      not just the flag.
      **The window closes at the first final.** `load-preseason` refuses a
      season with completed games and `ratings-update` owns the numbers from
      then on, so talent arriving after Aug 29 does not get loaded at all — the
      last automatic chance is the Aug 27 11:00 UTC refresh.
- [x] **CFBD-4 — the substitute is now machinery, not a probe verdict.** Landed
      2026-08-19. CFBD-1's probe learned to say "raw material in, derived file
      missing" — but even when it says so, nothing could act on it: there was
      no path from the classes to a rating. `scripts/lib/recruiting-talent.ts` turns
      the trailing four classes into a roster-talent baseline on the composite's
      exact scale (mean-of-available × 4, ≥2 classes, z × 5.5 clamped ±18 — with
      the z pinned to the FBS pool rather than inherited from the feed, which is
      BT-6's shape problem deliberately not reproduced). `build-preseason.ts`
      reads `TALENT_SOURCE` (**identity default `composite`** — unset, every
      prior build byte-reproduces): at `recruiting`, an unpublished composite
      falls first to the class substitute (floor: 120 matched FBS teams) and
      only then to last season's file. What ships is stamped —
      `detail.talent_kind` on every component row, `/model` renders the
      substitute note affirmatively (absence still reads as unknown, never
      fresh) — and the `--check` gate treats a healthy substitute as a note,
      not a decline, because the env var is only ever set on the tuner's
      verdict. Probe + coverage manifest gain `recruiting/teams` (13 rows,
      2013–2025; re-probe owed — the committed manifest predates the feed).
- [x] **CFBD-5 — the decision the machinery exists for: dispatched, and the
      rule adopted it.** Run `32278795011`, 2026-08-19, same day as CFBD-4, at
      `2015-2025/warmup1/covid-chain`. All three pre-registered gates passed —
      Gate 0 median r(recruiting, composite) **0.942** vs 0.85 with full FBS
      coverage every scored season; Gate 1 vs the stale arm ΔNLL **−0.0017**,
      ΔMAE **−0.067**, wks 1–4 ΔMAE **−0.175** (the substitute IMPROVED on
      the fallback it replaces, where the rule only demanded non-inferiority);
      Gate 2's latest-era bounds likewise. Full table in the decisions log.
      `TALENT_SOURCE=recruiting` is set on every preseason build task in
      `jobs.yml`, so the first `preseason-refresh` after this merges builds
      READY on the class substitute and loads **2026.5.0 with the incoming
      class in the number** — the Aug 22 stale-talent force becomes a
      never-fires backstop rather than the plan. The fresh composite remains
      first choice; the mechanism is inert the day CFBD publishes.
      Two residuals recorded in the changelog: the probe-burst rate-limit that
      nearly committed five false ERROR verdicts (probe now paced), and the
      observation that recruiting also beat the FRESH composite — a different
      question, deliberately not acted on without its own pre-registered rule.

### 2.5 The hard dates

**The NFL preseason is a live rehearsal for Week 0, and it is free.** Noted
2026-08-14. Every launch-critical path except the model is shared between the
two leagues — ingest, line snapshots, the close pass, the live scoreboard,
`GRADE-1`'s grade-on-final-tick, CLV, the ledger, the slate cards, the scoring
timeline — and the NFL is playing real games *now* while CFB has none until the
29th. Three slates remain before Week 0: **tonight through Aug 16** (10 games),
**Aug 20–24** (16), and **Aug 27–29** (16, the last of which overlaps Week 0
itself). This is strictly better evidence than the scratch-week dispatch below,
for the reason the `observe-scoreboard` row already gives: liveness is only
measurable over a live game, once, unrepeatably. The never-observed paths to
watch are `SCORE-1`'s timeline, `GRADE-1` settling on the tick that sees a
final, the NFL close pass (NFL-23), and 0044's 10-second pull.

- [ ] **Tonight, Aug 14–16** — 🏈 First rehearsal, and the cheapest one: 10
      preseason games, first kick 23:00 UTC. Watch `scoring_plays` go non-zero,
      a bet grade inside a tick of the final, and whether the 23:00 kicks get a
      snapshot (they will not — that is NFL-23, and this is the confirmation).
- [x] **Aug 20** — `preseason-refresh` starts going **red** on decline
      (`jobs.yml:221`). Watch it, but it is now notice rather than a question —
      Q1 is answered and the same job self-executes on the 22nd. Also:
      `refresh-lines` leaves its idle guard ~Aug 22 (`LINES_IDLE_DAYS` 7) —
      first snapshots since spring.
      **Should now go green, 2026-08-19.** The decline this row anticipates was
      the talent gate, and CFBD-4/5 cleared it — production is already at
      2026.5.0 (§1). A red run on the 20th is therefore new information rather
      than the expected notice, and worth reading rather than nodding at.
      **Watched 2026-08-20 and it went green**, 11:16 UTC, Actions run #295 —
      no decline to be red about, exactly as CFBD-4/5 predicted. Production
      re-read the same day: `ratings` **138 rows, week 0, `model_version`
      2026.5.0**, one version on the board. Two things the watch turned up that
      reading the row would not have: **`preseason-refresh` writes no
      `job_runs` row at all** (nothing has ever matched it there), so Actions is
      its only witness and the `/admin` freshness card cannot see it — recorded
      in §6, not queued; and OPS-4b (§2.1h), found in the same table.
      `refresh-lines` is snapshotting on the NFL side — **16 snapshots at
      12:26 UTC, all `sport = nfl`** — with CFB still behind the idle guard at
      0, which is the schedule this row describes rather than a fault.
- [ ] **Aug 21** — Quality floor: real-device pass at 375 px, light-mode phone
      pass over the slate (contrast changes are computed, never eyeballed),
      reduced-motion + focus-ring check, `UX-06` residue.
      **Done early, 2026-08-19, except the half that needs hands.** The
      focus-ring check found **17 controls that removed their outline with
      nothing to replace it** — all marking focus with `focus:border-accent`
      alone, which measures **2.20–2.95:1 against the border it replaces in
      light mode** and 4.45–6.81 in dark. The same markup is an obvious focus
      change at night and a barely perceptible one in daylight, which is exactly
      the light-mode gap this item exists to find and is invisible to anyone
      testing in the default theme. All 17 now carry the outline the other 23
      focusable elements already use, and a test scans the source so the next
      copied class string cannot reintroduce it.
      **Reduced motion passes** — a global clamp plus real per-component
      fallbacks (the ticker becomes a swipeable strip and drops its duplicate
      copy rather than freezing mid-scroll).
      The `UX-06` contrast numbers are in that row; `UX-06b` is new.
      **Still needs a human:** the real-device pass at 375px. Nothing here was
      seen rendered — it is all computed from the stylesheet and the source, and
      that is the half a machine can do.
      **Run 2026-08-21 by the owner, on device.** The app itself passed: no
      sideways scroll, no clipping, tap targets fine, and the live card held
      still through score changes. **UX-28 is closed by it** — nobody could make
      a team name truncate. What the pass did find was not in the app at all but
      in the iOS launch surface, and neither half was reachable from the
      stylesheet: **SPLASH-1** (iPad landscape) and **SPLASH-2** (the wordmark
      and tagline touching), both below.
- [x] **OPS-19 — `verify-preseason`: read back what the load actually wrote.**
      Built 2026-08-19. `load-preseason.ts` upserts rows and prints
      `Done: N rows loaded`; it never reads the database back, so a run is green
      whenever the writes did not error and **a green run that loaded the wrong
      thing is indistinguishable from one that worked** — the same shape as
      OPS-4. Until now the only thing between a silent bad load and Week 0 was
      someone reading this file's calendar and running queries by hand, twice.
      Chained onto every load (so a bad load fails its own run) and dispatchable
      at position 3. It is reached only when a load actually ran — a declined
      refresh exits 0 above it — so it cannot go red on the days the gate is
      correctly saying "not yet".
      **Against production right now it says the two true things**, which is the
      validation that matters more than the unit tests: `model_version is
      2026.2.0, code ships 2026.5.0 — the load did not take`, and `team_hfa
      carries 70 distinct blended_hfa values; teamHfaBlend is 0, so a current
      build has exactly 1 — these rows are from an older build`. Both clear on
      Aug 22 if the escalation works, and stay red if it does not.
      **Two bugs in it, both found by running it against production rather than
      trusting it.** The halves check used a 1e-6 tolerance and flagged **64 of
      138** rows: the build asserts the halves sum before rounding and then
      stores all three columns at two decimals, so the tolerance was measuring
      the storage format rather than the arithmetic (now 0.011). And the chain
      check compared against last season's board — of which this project has
      **zero** rows — so it silently passed for every team. That is
      `--tune-team-hfa`'s Gate 0 defect again: an absent measurement reported as
      evidence of absence. It is now a **notice, not a failure**: loud about
      being unevaluable, and not a reason to turn a good load red.
- [x] **Aug 22** — 🔴 **The Q1 escalation fires**, 11:00 UTC, unattended:
      `preseason-refresh` stops declining and loads the best build available.
      **Verify the same day** — `ratings` at 2026.5.0 for 138 teams, `/ratings`
      rendering Off/Def, and the `/model` note either present (talent still
      stale) or absent (CFBD published and the flag was inert). This is the
      first time the build → load path has ever completed for 2026, which is
      the other reason the date is here rather than on the 26th: a first run
      wants slack, not a deadline.
      **Retired in advance, 2026-08-19.** The load this date exists to force
      already happened and was read back (§1, run #285), so the escalation now
      fires against a season already at 2026.5.0 — and `--force` is inert on a
      build the gate calls READY. What to check on the 22nd is that it green
      no-ops. A red run here now means something regressed after the 19th,
      which is a different and more interesting question than the one this row
      was written to ask.
      **Watched 2026-08-22 and it went green** — Actions run **32569581229**,
      11:10 UTC, on `63aa6120`. **It did not no-op, and the distinction is
      worth keeping**: it rebuilt and reloaded (`Done: 2421 rows loaded`) the
      way the daily refresh has since CFBD-5 cleared the gate, then
      `verify-preseason` read it back — **138 week-0 ratings at 2026.5.0**,
      `team_hfa` 138 at **1** distinct `blended_hfa`, `preseason_components` 138
      with **0 `talent_stale`**, halves mismatched **0**, games already final
      **0**. Same numbers as the 19th; nothing regressed. The chain check is
      still the one unevaluable notice, for the same reason it always was.
      **And WEEK0-1 survived a second unattended load on the escalation path.**
      Read back at 11:31 UTC, after both the 09:25 `sync-games` and this
      11:11 preseason load: **week 0 = 8, week 1 = 91**. Last night's proof was
      a dispatched pair; this is the same result with nobody watching.
      **`refresh-lines` has NOT left its idle guard yet, and the Aug 20 row's
      "~Aug 22" was about eight hours early.** The 10:34 UTC run still reported
      `skipped: next_game_gt_7d`, correctly: `idleSkip` proceeds at
      `days <= 7`, the next CFB kickoff is **Aug 29 16:00 UTC**, so the guard
      clears at **Aug 22 16:00 UTC** and not before. The first `refresh-lines`
      cron after that is `50 18 * * 6` — **18:50 UTC / 1:50 pm CT today** — and
      that is when CFB snapshots go non-zero for the first time since
      **2026-08-07**. The NFL side is unaffected and snapshotting (11 at 10:34,
      preseason week 3). Nothing to fix; the date in the older row was a
      round number where the guard is an inequality.
- [x] **Aug 22–23** — **Full dress rehearsal.** Dispatch `refresh-lines`,
      `sync-games`, `scoreboard-loop`, `freeze --force` against a scratch week.
      Watch `job_runs` and `api_call_log` fill. This is the only end-to-end test
      there is. Sunday: fix what it surfaced, re-run.
      **Run 2026-08-22 14:02–14:03 UTC, three of four.** `freeze` was withheld
      and REHEARSE-1 above says why — it is the finding, not an omission.
      | job | result |
      |---|---|
      | `sync-games` | ok, **888 games**, tv 299; chained `nfl-sync-games` 321, `sync-rankings` 50, `sync-systems` 276 |
      | `refresh-lines` | ok, `skipped: next_game_gt_7d` — the guard behaving, not a fault |
      | `nfl-refresh-lines` | ok, **11 snapshots**, preseason week 3 |
      | `freeze-groups` | ok, 0 frozen of 3 considered |
      | `scoreboard-loop` | **not dispatched.** One runs hourly on its own and there are 10 NFL games tonight; a real live window is better evidence than a forced idle one, and a second dispatch races the concurrency group holding the live poller |
      **`api_call_log` filled and the two sources stayed separate**, which is
      the half LIVE-5 exists for: `cfbd` **8 calls** across sync-games (4),
      sync-systems (3), sync-rankings (1); `espn` **27** across nfl-sync-games
      (26) and nfl-refresh-lines (1). Month to date: **890 CFBD of 30,000**,
      against 3,751 rows total — the number the loop throttles on is a third of
      what an unfiltered count would have said.
      **State unchanged after**: `predictions` still **0**, week 0 still **8**,
      week 1 **91**. The rehearsal wrote schedule and line rows and nothing that
      cannot be written again.
- [ ] **Aug 24** — ~~Run the 7 preseason smell tests (`04:§5`) on the first
      real `--top 40` table~~ — **done 2026-08-24, all seven pass** (run
      `32764813658`, cross-checked against the production `preseason_components`
      + week-0 `ratings` where the top-40 view can't answer; full numbers in
      the changelog). Two stances surfaced for the owner rather than flags:
      (1) new FBS entrants rank above established bottom-quartile FBS — Sac
      State 104th / NDSU 114th vs UTEP 133rd, Charlotte 136th, UMass 138th —
      on real distinct inputs, which `04:§5.4` says requires a conscious
      belief ("NDSU beats UMass" is one most bettors hold); (2) Alabama is
      talent #1 and model #21, one spot outside the test's top-20 letter, but
      the double-count mechanism the test hunts is absent — churn −2.6,
      unclamped, rating tracking a genuinely mediocre prev of 15.1 through the
      twice-earned 0.70 carryover. **Still open in this row — UX-32:** eyeball
      the matchup cards with real names (owner: needs your signed-in group
      view).
- [x] **Aug 26** — 🔴 **HARD CHECKPOINT (`04:DQ-1` / P0-3), and since
      2026-08-18 it is a verification rather than a decision.** The question was
      "is `preseason-refresh` green, and if not, what ships?"; Q1 answered the
      second half and dated it to the 22nd, so what is left is: **did the load
      actually happen?** `ratings` at 2026.5.0, 138 rows, `predictions` still
      freezable. If nothing loaded, the escalation itself failed — four days
      before the freeze — and that is the emergency this checkpoint now exists
      to catch. **Do not let this get decided by silence.**
      **Answered early, 2026-08-19 — four days of slack recovered.** The load
      happened, supervised, and `verify-preseason` read it back (§1). What is
      left on the 26th is the re-verification this row already describes:
      dispatch `verify-preseason`, confirm 138 rows still at 2026.5.0 and
      `predictions` still freezable. The emergency it was written to catch —
      "the escalation itself failed" — cannot happen now, because the load did
      not wait for the escalation.
      **Re-verified 2026-08-26, direct DB read — pass, at a NEWER version than
      this row expected.** The 04:00 UTC `preseason-refresh` (run
      `32928546431`, green) loaded **2026.6.0** — the gated, tuned
      healthy-succession coaching term shipped by PR #148 the night before —
      so 2026.5.0 was already superseded by the time this checkpoint fired.
      The facts the checkpoint actually guards, all clean: 138 rating rows at
      week 0, **one** distinct `model_version` (2026.6.0, no mixed load), 138
      `preseason_components` with `talent_stale` 0, `team_hfa` at 1 distinct
      `blended_hfa`, `predictions` **0** (freezable), and all 8 week-0 games
      with non-null spread and total in snapshots. *(The `verify-preseason`
      Actions dispatches sat in GitHub's runner queue for 10+ minutes — the
      read above is the same queries run directly; the queued runs are
      read-only and harmless whenever they land.)*
- [ ] **Aug 27** — Last refresh cron day. Verify `ratings` shows 2026.5.0 and
      `/ratings` renders the Off/Def columns (the `splitInformative` tell).
      Create Week 0 group weeks, invite the crew, confirm each person signs in.
      **`/scoreboard`'s first-ever real call lands today** as `idleSkip` opens.
- [x] **Aug 28** — 🔴 The Thursday freeze fires 03:00 UTC Fri = 10 pm CT Thu.
      Verify one frozen row per Aug 29 game, correct `model_version`, non-null
      `vegas_spread` and `total`. **Nothing else ships this day.**
      **Done a day early, 2026-08-27 09:46 UTC — `freeze {"week":0,"frozen":8}`**
      (run `33060071361`). The FREEZE-1 stopgap moved the slot to Thu 09:00
      UTC, but the freshly added cron did not fire at 09:00 (GitHub registers
      new crons with lag, sometimes most of a day) — the scheduled 09:45
      self-check caught the zero rows and ran the manual dispatch per its own
      contingency, green in 29s. Content was pre-verified by the previous
      evening's dry-run on identical inputs (8/8 at 2026.6.0, two BIG_EDGEs,
      Memphis near-market). **Tonight's Fri 03:00 UTC sweeper is now the
      independent read-back**: expect `frozen: 0, already_frozen: 8` — that
      output doubling as confirmation the receipts are in. Next Thursday the
      09:00 cron will be a week old and should fire on its own; the per-game
      daily freeze (due Sep 3) replaces both slots regardless.
      **Read-back confirmed 2026-08-28 03:30 UTC, from the delayed cron
      itself.** GitHub's scheduler ran 8–10 hours behind all Thursday — every
      cron slot fired, in order, hours late; the 09:00 freeze cron landed at
      19:19 (run `33107897803`) and printed exactly the idempotent skip:
      `freeze {"week":0,"frozen":0,"scheduled":8,"already_frozen":8}`. No
      duplicates. The Fri 03:00 sweeper is still in the backlog and will be a
      third no-op whenever it lands. The Thursday-evening **watchdog red**
      (run `33106035193`, "sync-games: no successful run in 33h") was a true
      alarm with the same external cause — sync-games ran green 29 minutes
      after it fired.
      **Launch-day exposure**: if the cron lag persists into Saturday, the
      scoreboard-loop windows start hours late and live scores are dark at
      the 16:00 UTC opener. **Mitigation armed**: a Sat 15:20 UTC self-check
      verifies a loop is running and manually dispatches `scoreboard-loop`
      if not — dispatches execute instantly, proven repeatedly this week.
- [x] **LINE-1 — one foreign game id in CFBD's /lines killed every CFB
      snapshot batch from Fri 21:34 UTC through launch morning.** Found by the
      Sat 15:20 UTC self-check: `refresh-lines` failing on the
      `line_snapshots.game_id` FK. **The first fixed run revealed the scale:
      45 unknown game ids, not one** — a consecutive id block, i.e. FCS-vs-FCS
      week-0 openers whose lines sportsbooks began posting Friday evening.
      CFBD's /lines covers all divisions; our `games` table is FBS-only by
      design, and sync-games had run green 50 minutes before the failure —
      the feeds disagree structurally, re-syncing cannot heal it, and this
      recurs every week FCS games carry lines. The whole append batch died
      with the first foreign row, and the chained `freeze-groups` never ran
      in those chains.
      **Fixed launch morning:** `dropUnknownGames` in `scripts/lib/ingest.ts`
      filters the batch to ids the games table carries and names the dropped
      ids in both the log and `job_runs.detail` (a green run must not eat a
      feed hole silently — SYS-1's lesson). 5 mutation-checked tests. NFL
      lines unaffected — that script builds rows from our own games table.
      Scoreboard/scores were never affected (different path); a manual
      `scoreboard-loop` dispatch covered kickoff during the ~5h GitHub cron
      lag the same check found.
- [x] **GRP-11 — every pick'em group hub and pick board rendered "Fumble on
      the play" in production, during Week 0.** Owner report 2026-08-29
      mid-afternoon: *"I'm not able to click on the Vandiver Pickem group."*
      Vercel runtime log, one line, 20+ occurrences on
      `GET /groups/vandiver-pick-em`:
      `Attempted to call pickKey() from the server but pickKey is on the
      client.`
      **Cause.** `group-share.ts` — built on the server by both
      `groups/[slug]/page.tsx` and `groups/[slug]/picks/page.tsx` — imported
      `pickKey` from `session-picks.ts`, which carries `"use client"` because
      it is a `useSyncExternalStore` store. Next.js compiles every export of a
      client module into a server-side *reference stub*, so the call threw and
      the error boundary took the page. `pickKey` is four characters of
      template literal; the boundary, not the logic, was the defect.
      **Why it survived to a Saturday.** Betting and survivor groups return
      before that line — only pick'em reaches it — and the owner's only live
      pick'em group was created Aug 28, hours before kickoff. Nothing else
      catches it: the import is valid TypeScript (typecheck green), lint has no
      opinion, and vitest has no client/server split, so 2,000 tests passed
      over a page that could not render.
      **Fixed** by moving the helper to its own boundary-free `lib/pick-key.ts`
      that both sides import; `session-picks` re-exports it so client callers
      are untouched. **Guarded** by `lib/client-boundary.test.ts`, a source
      scan asserting no server-safe `lib` module *value*-imports a `"use
      client"` one — mutation-checked by reintroducing the exact import, which
      the scan names. `import type` is deliberately allowed and pinned by its
      own case (`share-card-build.ts` does it correctly and must keep
      passing). 2,003 tests / 134 files green, typecheck and build clean.
      *(Two false positives while writing the scan, both recorded in the file:
      a lazy regex that grew past a failed match and mis-attributed a later
      relative import, and prose in a header comment containing the word
      "import". The scanner reads code, not commentary about it.)*
- [x] **SCORE-4 — a game that had already kicked was polled every 120s, not
      30s.** Owner report during the Week 0 opener: *"what's our refresh time
      on the scores from CFBD — it seems to be a few minutes behind."*
      **Measured, not assumed.** `api_call_log` gaps for `scoreboard`:
      **122–127 s** from 15:59 to 16:09:24, then **30–31 s** for the rest of
      the game. Not the throttle (1,301 of 30,000 calls, 4%) and not the
      config (`SCOREBOARD_INTERVAL_SECONDS` = 30).
      **Cause.** `activity()` returned `live` only for a game whose *status*
      already read `in_progress`. A game that had kicked but whose status we
      had not yet written fell into `imminent` — the same bucket as a game an
      hour out — and `imminent` waits **120 s**. So the window between the
      first snap and our first status write, the exact transition the loop
      exists to catch, ran at a quarter of the intended rate. With the
      client's own 30 s refresh on top, ~2.5 minutes stale: the owner's "few
      minutes", exactly. *(The old comment above that query already said
      "already kicked but our status hasn't flipped yet — that transition is
      exactly what we're polling to catch". The intent was written down; the
      cadence never honoured it.)*
      **Fixed** with a fourth state: `scheduledState()` in `lib/idle.ts` calls
      an earliest-kickoff-in-the-past `kicked`, and the loop spends the live
      cadence on `live` **or** `kicked`. `kicked` stays distinct from `live`
      deliberately — the NFL edge pager keys off a *confirmed* live game and
      must not fire on one we merely believe started. The query now orders by
      `start_ts` so the single row it reads is the earliest, which is what
      makes the split decidable.
      **Verified against ESPN at the same instant** before shipping: our DB
      16:15:58 UTC = UNC 3, TCU 0; ESPN 16:15:51 = UNC 3, TCU 0, 10:07 in the
      1st — so once a game is properly live we were already current, and this
      fix is about the first minutes of each game. 9 tests (5 on the helper,
      4 source-scanning the loop's wiring), the wiring guard mutation-checked
      by narrowing the cadence class back and watching it fail. 2,012 tests /
      134 files green.
      **Remaining latency, stated honestly:** CFBD's own publishing lag (not
      ours, unmeasured) + up to 30 s poll + up to 30 s client refresh.
- [x] **SCORE-5 — a hand-dispatched scoreboard loop is killed at 75 minutes,
      and the live clock freezes where it stood.** Owner report mid-game:
      *"it's halftime in TCU/UNC but the site says there's 6:21 left in the
      second quarter."*
      **Evidence.** `job_runs`: `scoreboard-loop` started 15:59:04, finished
      17:13:57, status **`canceled`**, **75 minutes** to the second. Zero
      `scoreboard` calls in `api_call_log` for the 28 minutes after. The clock
      did not lag — it stopped, at the last value the dead loop wrote.
      **Cause.** `timeout-minutes` granted the 245-minute ceiling only when
      `contains(<the eight loop crons>, github.event.schedule)`. On a
      **workflow_dispatch** that context value is empty, so a hand-started
      loop fell to the 75-minute fallback while the script itself ran
      `--minutes 240`. GitHub cancelled it 165 minutes early. Run
      `33261695069` — dispatched by this session at 15:58 to cover the opener
      after the previous loop idle-exited pre-kickoff.
      **The concurrency `group` directly above it already handles dispatch**
      (`github.event.schedule || inputs.task`) for exactly this reason; the
      timeout expression never learned the same lesson, and the three-way
      cron-list pinning in `jobs-yml.test.ts` could not see the gap because
      every one of those assertions is about the cron list, not the dispatch
      path.
      **Fixed**: the 245 branch now also fires on
      `inputs.task == 'scoreboard-loop'` or the same `task_override`. Two
      tests, mutation-checked by removing the dispatch clause and watching the
      first fail. 2,014 tests green, YAML re-parsed.
      **Service restored before the fix**: a loop dispatched at 17:43 put the
      board back inside a minute (TCU 10, UNC 12, polling every ~25 s).
      **Cost**: ~29 minutes of frozen clock during the second quarter of the
      first game this product ever showed anyone.
- [ ] **Aug 29** — 🏈 Week 0. Supervised watch: close passes, scoreboard loop,
      cover-flip detector, `observe-scoreboard`.
- [ ] **Aug 30** — **F17** Supervised watch of the first freeze → grade → CLV
      run. The first time the CLV path meets real rows.

### 2.7 College basketball, 2026-11-12

Owner request: a CBB section on the slate "like how we have the NFL with
updated scores from ESPN", using the model and the spreads from the
`chasevandiver/cbbmodel` repo. Scope called the same day: full v1, every game
with a line as the default board, edge on every card, no groups except the
existing betting group, TV overlay in v2. Built on branch
`claude/happy-meitner-dvjtv1` in both repos. `docs/CHANGELOG.md` (Nov 12) has
the narrative; this is the checklist.

**Not yet true in production.** Everything checked below is code, tested
in-session. The rollout rows at the bottom are what makes it live, and they
are open.

- [x] **CBB-1 — third league in the schema.** Migration `0086`: `sport = 'cbb'`
      on seasons/teams/games; `teams.record` / `conf_record` / `poll_rank`;
      `games.hoops` (line score, run, live win probability). `groups.leagues`
      deliberately untouched — pick'em and survivor stay football.
      `supabase/tests/cbb.sql`, 33 assertions on a real Postgres 16.
- [x] **CBB-2 — a basketball "week" is a day.** `games.week` holds days since
      Nov 1 on ESPN's board date (`src/lib/cbb.ts`), so every week-keyed
      loader, pointer and realtime room works unchanged. Team and venue ids
      are offset by 200000: ESPN gives a school ONE id across sports, so
      without it Auburn basketball overwrites Auburn football.
- [x] **CBB-3 — live scores.** `supabase/functions/cbb-scoreboard`, one ESPN
      call for the whole Division I night, every 30 seconds behind a cron
      gate (~5% of the edge-invocation quota; the NFL's 10s would be ~16%
      here). Handles ESPN's board rolling to the next day under a live game.
      **Not exercised against production yet** — see CBB-R2.
- [x] **CBB-4 — schedule, model and lines.** `cbb-sync-games` (ESPN, yesterday
      through a week out, teams and venues from the same boards) and
      `cbb-sync-feed` (the cbbmodel feed → `predictions` + `line_snapshots`),
      nine slots a day trailing the feed's own snapshots. Both dry-run clean
      against the live sources: 67 games / 134 teams, and 48 feed records.
- [x] **CBB-5 — bets settle.** `cbb-grade` through the shared `settleGames`;
      first-half bets grade off the stored line score. The database
      dispatches it when a finished game carries an open bet
      (`launch_cbb_grade_if_needed`, throttled), with a morning backstop.
- [x] **CBB-6 — watchdog.** Sync freshness and the edge heartbeat, kept apart
      from football's. Also the fix this forced: the football gates now read
      football seasons only, or a Tuesday basketball game would have paged
      about a football loop that is correctly asleep. `edge-cfb` joined the
      football beat list (it was deployed in September and never read).
- [x] **CBB-7 — the feed's sign conventions, pinned.** Spreads agree with
      this app; **edges are the other way round** (feed: market − model) and
      are recomputed here, never copied. A spread that contradicts the feed's
      own `favorite` field is dropped rather than stored — found on a real
      record (Saint Joseph's vs South Florida, Nov 11) and fixed at its
      source in cbbmodel too.
- [x] **CBB-8 — the slate.** CBB tab; a day stepper where football has the
      week selector; the board opens on games with a line, "All N games"
      lifts it; a game you bet, a live game and a pinned game are never
      hidden by the default.
- [x] **CBB-9 — the card.** Halves and OT, HALFTIME after period 1, live
      cover and total pace for every lined game, runs of 7+, ESPN's win
      probability (football's model is never run on a basketball score), the
      model's projected score and tempo, "Best bet" for the feed's top tier.
      Rendered and checked on a 390px viewport against a real night's data.
- [x] **CBB-10 — the game page.** Box score by half, team fouls and the
      bonus, team stats, scorers — fetched on demand from ESPN's `/summary`
      through `/api/hoops/[id]` (memoised 20s live / 1h final, basketball
      games this database carries only). The bonus lives here and **not on
      the slate card**: ESPN's scoreboard carries no fouls, and a per-game
      summary call per tick is ~60 calls every 30 seconds on a Saturday.
- [x] **CBB-11 — the money surfaces.** Betting group CBB tab and league
      split, ledger, home-hub positions, bet form (basketball on a ±1.5-day
      window so the list stays under the 1,000-row ceiling), share cards.
- [x] **MIG-2 — two applied migrations and a deployed function were never
      committed.** `0084_loop_launcher` and `0085_cfb_live_pull` ran on
      production on Sep 5–6, and the `cfb-scoreboard` edge function they
      schedule was deployed, with no file in the repo for any of them. Filed
      verbatim from `schema_migrations.statements` and the deployed source.
      Their longer header comments are not recoverable. Same defect as MIG-1.

**Rollout — in this order.**

- [x] **CBB-R1 — apply `0086` to production.** Applied 2026-11-12 as
      `20261112143208`, with the owner's go-ahead. Read back from the live
      database: the three sport checks admit `cbb`, `groups_leagues_sane`
      does not, the four columns exist, both cron jobs are active, both
      launchers answer `idle`, and `anon` cannot execute the dispatcher.
      It had to land BEFORE the app or the jobs deploy — `SETTLE_COLS` and
      `/api/game/[id]` select `games.hoops`.
- [ ] **CBB-R2 — `cbb-scoreboard` through a live night.** Deployed
      2026-11-12 (version 1, verify_jwt off like its siblings); it boots and
      answers `idle` in 0.85s with no basketball rows stored. **What is not
      known yet is whether ESPN answers it from Supabase's egress** — the idle
      gate returns before the fetch. The NFL function spent its whole first
      game on 403 (LIVE-1). After the first night with games: read
      `cron.job_run_details`, `net._http_response` and the `edge-cbb`
      heartbeat.
- [ ] **CBB-R3 — merge cbbmodel's branch**, so the feed re-exports with each
      line snapshot and carries `model.tempo`. Until then the line on a card
      moves once a day and the card shows no possessions figure.
- [ ] **CBB-R4 — merge this branch, then dispatch `cbb-sync-reference` once**
      and `cbb-sync` once. The reference job creates season `202026` and
      marks it current; until it runs the CBB tab falls back to CFB.
- [ ] **CBB-R5 — watch the first graded bet.** `launch_cbb_grade_if_needed`
      has only run against the test cluster, which has no Vault; the real
      dispatch path is exercised the first time someone bets a game.

**Queued (v2).**

- [x] **CBB-12 / TV-20 — college basketball bets on the TV overlay and the
      score ticker.** Owner request 2026-11-12. `/api/ticker` adds the
      basketball games the viewer has an unvoided BET on (never the whole
      board, never picks), held to the same window as football. They carry
      `sport: "cbb"`: a basketball glyph on every tile type, the clock in
      halves and OT, HALFTIME after period 1, `FINAL/OT`, no down, distance
      or field, and no scoring banner. The overlay's `?k=` key now resolves
      even when no football is in the window, or a January weeknight would
      show nothing. Rendered on all three TV surfaces (cards, ticker, corner)
      from a mocked feed. **Not checked on a real Fire TV.**
- [x] **TV-21…TV-24 — poll ranks, every ticket on a game, a final banner
      and a cover-flip banner on the TV overlay.** Owner picks 2026-11-14.
      `/api/ticker` adds `homeRank` / `awayRank` (football from
      `latest_poll_rankings`, basketball from `teams.poll_rank`) and
      `tickets`, every bet on the game with its own verdict and, at the
      final, its payout. The card strip announces a ticket changing sides of
      its number and a bet settling, one banner per event: a flip or a final
      replaces the score banner that caused it. No basketball flips. Rendered
      on all three TV surfaces from a mocked feed. **Not checked on a real
      Fire TV, and the feed's new reads have not run against production.**
- [ ] **CBB-13 — bonus and team fouls on the slate card.** Needs a cheaper
      source than `/summary`, or a watch-list (games someone has bet).
- [x] **CBB-14 — tomorrow's lines and picks, the day before.** Owner,
      2026-11-14: "is there a way to get the model to work the day before the
      games to give picks to? I can't see it on the slate app until it fires."
      cbbmodel now prices the next unpublished day at every line snapshot
      (`cbb_model.py --early`, on the snapshot's own Odds API response, so no
      extra requests) and publishes it as `feed/cbb/slate-next.json`.
      `cbb-sync-feed` imports it with the predictions **unfrozen**: the card
      shows Pick / Model / Conf and reads "Early ·" on its hit line, the
      morning's frozen pick replaces it, and the grader never touches it.
      The preview is not a pick of record in either repo. Scratch run
      2026-11-14: 60 games priced, 57 with a line, importer dry-run stored
      60 predictions and 57 snapshots. **Not run against the production
      database, and no scheduled run has happened yet** (CBB-R9).
- [x] **CBB-21 — the model's record moves as games finish.** Owner, same
      message: "model today would be live on games." The feed graded once, the
      next morning. cbbmodel now grades each pick when its game is final
      (`results_tracker.py --live`, at every snapshot and hourly 1:40pm to
      3:40am ET from a new `grade.yml`; ESPN only). This app still grades
      nothing: the strip gains the board day's own record, labelled "so far"
      while games are out, read from the same `cbb_model_stats` row, and
      `cbb-sync` gains ten slots trailing the feed's hourly grading. Scratch
      run: the season record went 174-128 to 205-145 with Nov 13 graded.
      **Latency:** the feed's half is a GitHub schedule, which can run
      late (CBB-20). This app's half is not: the database launcher dispatches
      `cbb-sync` at :12 every hour from 6am to 11pm ET (CBB-R8, closed), so a
      feed graded at :40 is on the strip about half an hour later. After 11pm
      ET only the GitHub slots remain.
- [ ] **CBB-R9 — merge both branches, then watch one evening.** Both sit on
      `claude/vigilant-curie-v0mks8`. cbbmodel first, with a merge commit
      (its README: Vercel skips a SHA it already built as a preview). Then
      confirm on a game night: a `grade.yml` run commits "graded finals", the
      strip shows the board day's record before midnight, and tomorrow's
      cards carry a pick marked Early.
- [ ] **CBB-22 — the early pick is not graded anywhere.** By choice: the
      record and CLV stay measured from the morning line, exactly as before.
      If the owner bets the evening number, that is the number the record
      should answer for, and the feed would need a second, separately
      labelled record for it. Owner decision.
- [x] **CBB-23 — a game keeps the home and away it was stored with.** Owner
      report, 2026-11-28: "in my ledger I had Princeton +2.5 but on the Home
      Screen it says St Thomas +2.5." ESPN listed that neutral-floor game as
      Princeton at St. Thomas the night before and St. Thomas at Princeton by
      tip. `cbb-sync-games` overwrote the teams, the bet (`side = 'away'`)
      stayed put, and every surface that builds its label from `side` named
      the other team; the ledger prints the typed description and was right.
      The live writer had the same hole from the other end, writing ESPN's
      "home" score into the stored home column whoever that was. **Measured in
      production the same day:** 12 of 113 basketball bets sit on a game whose
      teams are stored the other way round from the matchup in the bet's own
      description, all neutral site, all one bettor, no pick'em picks; 7 of the
      12 graded against the wrong team (4 losses stored as wins, 3 wins stored
      as losses, net +1.91u overstated), each checked against ESPN's final.
      Fixed by freezing the designation: `sidesTransposed` detects an exact
      swap and the sync (`keepStoredSides`), the edge function, the feed
      importer (`transposeFeedRecord`) and the box-score route all turn the
      incoming payload round instead of the stored row. Full suite 2,426
      passing. **Not run against the production database.**
- [x] **CBB-23a — redeploy `cbb-scoreboard`.** Owner go-ahead 2026-11-28.
      Deployed as version 2 the same afternoon, after confirming version 1 was
      byte-for-byte the pre-fix source. Run locally first against a mocked
      board holding one re-designated final and one ordinary live game: the
      swapped game wrote 76–77 into the stored sides, the other was untouched.
      In production it answered 200 on a slate of 29 live games (`updated
      12/38`) and the cron's own calls kept returning 200. **Not observed:** a
      real re-designated game going through it — none was live at the time.
- [x] **CBB-23b — repair the 12 bets.** Owner go-ahead 2026-11-28. One
      statement, as `postgres`, each row guarded on its old `side` and
      `line_taken`: `side` exchanged and `line_taken` negated on all 12;
      `result` and `payout_units` corrected on 836, 849, 853, 856, 858, 866,
      876. The four that carried a closing line were set to face the stored
      game too (788 −4.5 / +1.0, 834 −9.5 / −1.0, 836 −1.5 / 0, 856 +1.5 /
      −1.0) — 856's from the cbbmodel file, which has USC −1.5 with Utah State
      home. Checked afterwards by regrading all 12 in SQL from the stored
      score: every result matches, and every `side` now names the team in the
      bet's description. Descriptions were not edited, so "(PRIN @ STMN)"
      still reads the way it did when the bet was written.
- [ ] **CBB-23c — lines and predictions stored before a swap.** On the same
      games `line_snapshots` and `predictions` hold rows from both
      designations (401921707 reads +9.5, +8.5, then −9.5), so `closing_line`
      and `clv` computed from them are unreliable — bet 834 showed a CLV of
      +18. The four bets that had one were corrected by hand in CBB-23b; the
      eight with no closing line still have none, and the model's own CLV on
      those games is untouched. Both tables are append-only; nothing rewrites
      them. Recorded, not started.
- [x] **CBB-15 — a basketball model-record page.** Shipped as CBB-16
      (`/model/cbb`). The worry recorded here was wrong on one point:
      `/model/stats` lists CFB seasons only (`.eq("sport", "cfb")`), so it
      never showed season 202026.

**Second pass, same day — owner report after first use.** "It's kind of
confusing to see what the recommended spread is… the cards seem to be getting
squished with all of the totals being over 100." Built on the same branch
name, restarted from `main`.

- [x] **CBB-16 — the model's record.** `cbb_model_stats` (migration `0087`),
      written by `cbb-sync-feed` from the feed's own `index.json` and season
      file; this app grades nothing. On the CBB slate's strip (season ATS and
      the last graded day before the board in view) and as a page,
      `/model/cbb`, reachable from More: by tier, by edge size, day by day.
- [x] **CBB-17 — the card says the pick.** `Pick` / `Model` / `Conf` chips
      where the watchability chip was, both numbers quoted for the same team.
      No pick chip inside half a point of the line — the feed's no-bet rule.
      Under them, the season hit rate for the most specific tier the game
      qualifies as (best bet, else value play, else its confidence tier),
      always with the record beside the rate. Spread and Total only, in 56px
      cells: the feed has no moneylines, and that column was a dash costing
      the room a three-digit total needs. Court lines on the card, half
      scores on a final.
- [x] **CBB-18 — sort by model confidence.** Picks first, most confident
      first. Offered on the CBB slate only.
- [x] **NAV-2 — the bottom bar is Home · Slate · CFB · NFL · CBB · Groups.**
      Slate opens the cross-league Live view; Ledger and Games moved to More.
      Seven cells at 390px are 56px each. The four slate tabs are told apart
      by `?sport=` (`isBottomTabActive`), since they share a pathname.
- [x] **CBB-R6 — apply `0087` to production.** Applied 2026-11-12; the
      strip read 174-128 after the Nov 13 import.
- [x] **CBB-20 — the import is launched by the database.** 2026-11-13, owner:
      "no cbb lines are pulling up" at 1:30pm ET. The feed had published at
      6:41am; the last `cbb-sync` GitHub had started was at 5:06am (the
      8:20pm slot, nine hours late) and four later slots had not fired.
      Nothing failed. Migration `0088`: `launch_cbb_sync_if_needed()` on
      pg_cron hourly at :12, 6am-11pm ET, dispatches `cbb-sync` while a
      basketball game sits inside the last day or the next three, at most
      once per 45 minutes, logged to `loop_launches` as `cbb-sync`. The
      jobs.yml slots stay as the second path. Ten assertions in
      `supabase/tests/cbb.sql`.
- [x] **CBB-R7 — apply `0088` to production.** Applied 2026-11-13;
      `cbb-sync-launcher-hourly` is in `cron.job`.
- [x] **CBB-R8 / LIVE-10 — the dispatch token was never stored.**
      *Closed 2026-11-14 on a read of production: `github_actions_dispatch`
      has been in `vault.secrets` since 2026-11-13 20:54 UTC, and
      `loop_launches` holds 14 rows, among them `cbb-sync` at 01:12, 02:12,
      03:12 and 04:12 UTC, `cbb-grade` three times and `live` once. All three
      launchers dispatch. The original finding follows.* Found
      2026-11-13 on the first production call: `launch_cbb_sync_if_needed()`
      returned `no_token`. `vault.secrets` is empty and `loop_launches` has
      no rows, so no database launcher has ever dispatched — not this one,
      not the bet grader (`launch_cbb_grade_if_needed`, 0086), not the
      football loop (`launch_live_loop_if_needed`, 0084, live since Sep 5).
      All three are correct and inert. Owner: a fine-grained GitHub token on
      `CFBGameday` with Actions read/write, saved in Supabase Vault as
      `github_actions_dispatch`. Until then the import, the basketball
      grader and the football loop run on GitHub's schedule alone.
- [ ] **CBB-19 — `/model/cbb` has not been rendered.** It reads Postgres and
      the local check had no database. The slate card and the bottom bar
      were rendered at 390px from tonight's real data.

**Residuals — recorded, not queued.**

- The tier records overlap and are small in November: "high confidence" is
  10-10 on the day this shipped. The card prints the record beside every
  rate for that reason.
- Runs are derived from 30-second score deltas, not play-by-play. Two-sided
  scoring inside one tick clears the run unless ESPN's last play was a made
  basket. A run can be missed; it is not invented.
- ~~ESPN re-designates home and away on some neutral-site games. A bet stored
  as `side = 'home'` would follow the swap. Rare, and not handled.~~ Not rare:
  12 of the first 113 basketball bets. Handled as CBB-23.
- `seasonIdsForYear(year)` pairs CBB with the football seasons of the year it
  STARTS. Do not roll `CFB_SEASON` forward before the basketball title game
  in April, or the ledger and the betting sheet stop reading the season
  still being played.
- The cbbmodel is not gated by this repo's backtest. Its numbers are an
  imported opinion under their own `model_version` (`cbb-…`); its own feed
  reports 57.9% ATS with closing-line value at −0.1 as of Nov 11.

### 2.8 The Jarvis door, 2026-11-19

Owner, about the voice assistant on his home server: "I don't want the picks
for bets logged in Jarvis, I want them in my app." Asked how Jarvis should be
let in, he chose an endpoint here over a saved sign-in on the Jarvis box.

- [x] **JARVIS-1 — a door for the owner's home assistant.** Three routes under
      `/api/jarvis`: `context` (who the owner may log for, and the bet form's
      window of games with teams named), `bets` (log one spread, moneyline or
      total on a game) and `bets/void`. Guarded by a bearer token; with
      `JARVIS_DOOR_TOKEN` or `JARVIS_DOOR_USER_ID` unset the routes answer 404.
      **The door does not go around RLS.** Each request is carried out on a
      session minted for the owner (`generateLink` then `verifyOtp`, the call
      `actions/invites.ts` already makes), so the insert meets the same policy
      (0083), grant (`can_log_bet_for`) and sanitizer (0013) as the bet form,
      and a proxy row still carries the byline. The service client mints the
      session and touches no table. `storedLine` and `resolveBettor` moved
      from `actions/bets.ts` to `lib/bet-write.ts` so the form and the door
      share them; moved, not changed. Two things the door adds because nobody
      is looking at a screen: a repeat of the same side of the same market on
      the same game is refused (`copyBet`'s rule), and a void that touched no
      row is a 404. No migration. 2,414 tests pass, 21 of them new.
- [ ] **JARVIS-R1 — turn it on, then watch the first bet.** Owner-run. Set
      `JARVIS_DOOR_TOKEN` (32+ random characters) and `JARVIS_DOOR_USER_ID`
      (the owner's `profiles.id`) in Vercel, redeploy, and save the same token
      on the Jarvis box. **Nothing here has run against the production
      project.** In particular the session mint has only been type-checked: if
      `verifyOtp` refuses a `magiclink` hash minted this way, `context`
      answers 502 "Could not sign in as the owner" and no bet is written. Say
      one pick for yourself and one for a member, then check both rows on the
      ledger: bettor, byline, home-perspective line, `placed_at`.
- Residual, recorded: each cold function mints one session for the owner and
  keeps its access token in memory for up to an hour. Sessions are not
  revoked; they expire. Volume is a handful of bets a week.
- Residual, recorded: a bet logged through the door after kickoff carries the
  time it was logged, as from the form (0083, §6).

---

## 3. Decisions owed by the owner

These block nothing today but change what gets built. Recommendations are from
`KICKOFF_READINESS` §9.

| # | Question | Recommendation |
|---|---|---|
| ~~**Q1**~~ | ~~If `preseason-check` is still red Aug 26, what ships?~~ | **Answered 2026-08-18: yes, ship the stale-talent build — owner call, and it no longer waits for the 26th.** From **Aug 22** `preseason-refresh` stops declining and loads the best build available; `preseason-force` does it sooner on demand. The date is in the escalation because the alternative was a decision by silence: a red run every morning from Aug 20 only works if somebody is at a keyboard on the right morning, and this file's own instruction for that checkpoint says not to let it be decided that way. The cost is bounded and self-correcting — `--force` changes no number, only whether the gate refuses the load, so it is inert on any day CFBD *has* published, and a later refresh overwrites a forced build in place (both tables are keyed on `(season, team)`) and rewrites `talent_stale` to false. Original recommendation, unchanged: **stale-talent build on 2025 recruiting, loaded as 2026.5.0.** Wrong about incoming freshmen is a ±1–2 pt error at `talentWeight` 0.30; 2026.2.0 is wrong about home field by +0.74 on *every* game, renders no totals, and carries the ~10-pt tier mis-level. |
| ~~**Q4**~~ | ~~FCS: build the two buckets, or amend the spec to one?~~ | **Answered 2026-08-13: build them** — owner call, against the recommendation below, and delivered in a form that removes the objection: both buckets ship at −30, so the machinery exists and the output is unobservable until `--tune-fcs` earns a value. Original note: **Amend to one bucket at −30, delete the dead constants.** Changing the input distribution 17 days out with no tuner behind it is the bad trade. |
| ~~**Q7**~~ | ~~Delete the dead edge function?~~ | **Answered and done 2026-08-13: deleted.** `supabase/functions/jobs/` had inverted CLV in all four branches and was 4+ versions behind `jobs-core.ts`. `05:C5` called it a deliberate tombstone; a tombstone with a live landmine in it is worse than none, and git preserves it. The only two live references were comments (`jobs.yml:3`, `jobs-core.ts:4`), both rewritten to say what happened and why. Closes P2-3 / 05:C5 / 07:OPS-11 / SEC-12. It also removed the fourth copy of the hardcoded `FCS_RATING = -30`. |
| **Q6 / SEC-13** | TBD kickoffs (`start_ts` null) — policy before Aug 29 | **Keep as-is.** Un-pickable, un-removable, stays blind, no close and therefore no CLV, but still frozen. Every branch fails closed, which is right for a security boundary and a receipt. Cost: a TBD game is un-pickable until CFBD firms the time, which `sync-games` does daily. |
| ~~**Q9**~~ | ~~Duplicate frozen predictions~~ | **Answered and done 2026-08-12** — cleared via migration 0028. DB-2 turned out not to be a defect at all. See §2.1b. |
| ~~**BRAND-1**~~ | ~~Recolour before Aug 29 or after?~~ | **Answered 2026-08-12: now.** Owner call, against the recommendation below; shipped the same day. Original note: **After.** `docs/BRAND.md` §5 replaces every surface colour and §12 swaps the display face — that is every page, 17 days out, against DESIGN.md's "build one screen, get it approved, then propagate". Both near-blacks read as black on a phone, so nothing looks broken today; the visible tell is the two golds (`#E8B93D` vs `#f2b63c`) side by side. Queued as BRAND-2/BRAND-3. |
| ~~**UX-33**~~ | ~~Does `/edges` keep a permanent bottom-nav slot now that edges are demoted to information?~~ | **Answered 2026-08-17: no — and it gives up its desktop tab too.** Owner call, taken with R3-E1. Games becomes the fifth bottom-bar primary and takes the desktop tab `/edges` vacates; `/edges` moves to the More sheet via a new `overflowOnly` flag and stays linked. The reasoning is `--diagnose-edges` already in the changelog: flagged edges went 49.2% against the close, so edges are information, and a permanent tab is the strongest destination claim the app can make. Cost, stated: six bottom cells is ~62px each at 375px (~53px at 320px) against a 64px bar — inside DESIGN.md's 44px rule — and `/edges` is now two taps from anywhere. `nav-items.test.ts` pins both lists literally rather than by count, so the next change here has to be deliberate. |
| **09:§3** | Re-verify current Supabase free-tier limits against the pricing page | Human, 0.25 h. |
| **OPS-1b** | Dispatch one deliberately-failing run and confirm who receives the email | Human, 0.25 h. Pairs with P1-8. |

---

## 4. Queued for after launch

Real work, deliberately not before Aug 29 — **except for the eleven rows pulled
forward on 2026-08-13** by owner decision, which are ticked in place below with
what they turned out to be. The intent of this section is unchanged: what is
still unchecked here is still not launch work.

**Model, in season**
- [x] **DECAY-1 — fit `priorDecayKnots`, the one schedule no tuner has ever
      touched.** Owner, 2026-10-08, five weeks in: are the ratings up to date?
      Live, they rebuild every Sunday and track FPI more closely each week (sd of
      our-minus-FPI 6.07 wk 2 → 4.25 wk 6), but lag hardest where the prior was
      most wrong: UMass beat our frozen spread by **30.5/game over 5 games** and
      moved −37.4 → −28.7 (SP+ −6.2, FPI −13.1); Oregon State +23.1/game,
      Oklahoma State +21.8. At week 6 the prior still carries 0.325 of every
      rating, and the knots' provenance is "Spec §2.2" — hand-written.
      **Built 2026-10-08: `--tune-decay`** (`scripts/lib/decay.ts`): the spec's
      curve at speed s, w_s(week) = w_spec(week × s), s = 1 identity, grid
      0.5–3.0, on the production-shaped chain, K held at 0.3. Rule
      pre-registered in the code and in the decisions table before any run.
      **Next:** dispatch `backtest` with `experiment = tune-decay` at the default
      window, then at `2023-2025` (Gate 3); record the row either way. A pass is
      an owner call: scaled knots in DEFAULT_PARAMS, MODEL_VERSION bump, ratings
      replay. Meanwhile the supported lever for UMass-shaped misses is an admin
      adjustment, with the numbers above as its reason. · S
      **Ran 2026-10-08 (runs 37788940249 / 37788946120): rejected.** Faster
      decay is monotonically better on both windows, in every era and in the
      holdout. Wide: wks 1–8 NLL 0.4677 → 0.4639 fit, 0.4540 → 0.4477 holdout,
      MAE −0.10. But the argmin pins at the grid edge (s = 3), and on 2023-2025
      weeks 9+ and one calibration bucket fail. Knots stand. See the decisions
      table and DECAY-2 for why the edge is a mechanism.
- [x] **DECAY-2 — the blend counts the prior twice.** Found by DECAY-1. The
      "results" rating that `blendWithPrior` mixes with is an Elo seeded from
      the prior, in `replaySeason` and in `ratingsUpdateJob` alike. So the
      published rating is prior + (1−w) × this season's updates: the season
      runs at an effective K of 0.3·(1−w), which is 0.15 at week 4 and 0.2 at
      week 6. That is why UMass moved +8.7 after beating us by 30.5 a game,
      why `--tune-decay` pinned at "almost no blend", and plausibly why K
      pinned at 0.4 in August.
      **Owner call 2026-10-08: run it. Registered as `--tune-no-blend`**
      (decisions table; rule committed before the first run). Originally
      proposed as: a no-blend arm
      (w ≡ 0 after the prior seeds the Elo) crossed with a K grid wide enough
      not to pin (0.15–0.5), on the same production-shaped chain, judged on
      the DECAY-1 gates plus the August K lesson (the 0.7–0.8 bucket). If it
      passes, shipping changes `blendWithPrior`'s role, not just a number, so
      it means a MODEL_VERSION bump and a ratings replay mid-season. · M
      **Ran 2026-10-08 (runs 37791788609 / 37791793111): PASSES.** Every
      wide-window gate passes, and `2023-2025` agrees in sign. No-blend at
      K 0.35: wks 1–8 NLL fit 0.4677 → 0.4629, holdout 0.4540 → 0.4453; MAE
      13.16 → 13.09; calibration no worse; weeks 9+ within the bar. One caveat:
      on 2023-2025 alone, weeks 9+ are 0.0018 worse, inside one SE.
      **Waiting on the owner:** ship `priorDecayKnots [[0,1],[1,0]]` +
      `kFactor 0.35` as 2026.7.0? Sunday's `ratings-update` replays the season
      from priors, so it would rewrite 2026's weekly ratings on its first run;
      frozen receipts keep their version. The decisions table has the smaller
      variant (no-blend, K left at 0.30) and why it is a separate call.
      **Shipped 2026-10-08 as 2026.7.0, K 0.35** — owner: "if it's better
      then yes want to ship". It reaches production when PR #180 merges and
      the next `ratings-update` runs (Sunday 13:00 UTC, or dispatch it): that
      replay rewrites every 2026 weekly rating under the new rule, and the
      Thursday freeze prices week 7 on them. **Watch:** weeks 9+ in the
      by-week record on `/model/stats`, the one window where 2023-2025 read
      slightly worse.

**Brand rollout** — icon and install surfaces landed 2026-08-12, then the
traced vector, the palette and the display face the same day (`docs/CHANGELOG.md`).
Two items remain open; the closed ones are kept for the record.
- [x] **BRAND-2** Brand palette shipped as the opt-in **Field** theme, not as
      the default (§5, §6, §41.4). Dark and light are untouched. `--surface`
      Inside that theme, `--surface` and `--elev` sit below the brand's printed
      raised green on purpose — a value specified for one card turns a slate of
      them into a green wash. `--live` stays red, also deliberately.
- [x] **BRAND-3** Graduate as the display face (§12, §41.5) — inside the Field
      theme only. Barlow Condensed stays the default. Under Field, `.scorebug`
      is Plex Mono (numbers, §12) and `.cover-word` is Archivo (no italic in
      Graduate).
- [ ] **BRAND-4** Install the PWA on a real iPhone and a real Android and check
      the three things CI cannot: the home-screen tile beside DraftKings/ESPN
      (§22), the startup image matching on a device that is actually in the
      media-query table, and that no white band appears between tap and first
      paint (§41.15–17). The unit tests cover transparency, square corners and
      the maskable safe radius; they cannot cover any of these. **Done
      2026-08-12: iPhone passes** — tile, install and splash all confirmed by
      the owner. The iPad found a real bug (stretched splash: portrait-only
      queries plus three current iPads missing from the table entirely), fixed
      the same day. Original note: **Partly done
      2026-08-12:** the PWA was installed on an iPhone (iOS 18.7) for the push
      work, so the install path and the home-screen tile are confirmed to
      render. The row test against DraftKings/ESPN and the white-band check
      were not deliberately looked at. · 0.25 h, human
- [x] **BRAND-5** Game cards, pick'em and the edge display as descendants of
      the icon (§32–34) — carried by the token swap, and therefore only in the
      Field theme. Verified by screenshot at 420px in all three.
- [x] **BRAND-8 — answered 2026-08-12: no.** Field stays one of three. The
      owner wants the three options, so charcoal dark remains the default and
      the brand palette is a choice rather than a migration.
- [x] **BRAND-6** An S in the nav lockup, from the traced outline
      (`src/lib/brand-mark-outline.ts`). Letter takes `currentColor`, so it
      inverts for the light theme; only the seam is pinned to the accent.
- [x] **BRAND-7** Vector master, 2026-08-12:
      `public/brand/slate-icon-master.svg` — layered and named
      (Ground / S / Football-Seam) with the palette in a `<style>` block, so a
      recolour is one edit rather than one per path. Outlines traced from the
      supplied raster, so the letterform is exact at any size: print,
      embroidery, a large-format OG variant, a one-colour reversal.
      **It is flat, deliberately.** §20 also lists Bevel and Lighting layers;
      those live in the raster, and rebuilding them as vector would be guessing
      at the original's lighting — the exact mistake the traced outline exists
      to avoid. Anything that should look dimensional uses
      `slate-icon-source.png`. A layered *dimensional* vector, if ever genuinely
      needed, has to come from whatever produced the artwork.

**Correctness / security**
- [ ] **P1-1b — frozen `predictions` on a dead game are never settled.** Found
      while building P1-1 and deliberately left out of it. The model-CLV pass
      keys only on `finalIds` (`jobs-core.ts:934-942`), so a frozen row on a
      game that never played keeps `close_spread` null forever.
      **Mechanism corrected 2026-08-13** — an earlier version of this row said
      the row "is re-read as ungraded every Sunday forever" and cost "a few
      wasted rows per week". It is not re-read at all: the query filters
      `.in("game_id", finalIds)`, and `isDeadStatus` games are never in
      `finalIds` (`jobs-core.ts:809-812`), so the pass does not see the row and
      there is no recurring cost. `close_spread` is written and read in that one
      block and nowhere else in `src/`. That also kills one of the two options
      this row offered: "exclude dead games from the ungraded set" is already
      true, so the live decision is only whether to *settle* the row — which
      banks a "no close" reading indistinguishable from a genuinely missing
      snapshot, and a canceled game has no close to record either way.
      **The one user-visible half is fixed** (2026-08-13): `receipts` said
      "graded after kickoff" on a game with no kickoff left to come, and now
      says "never played — no closing line" via `isDeadStatus`
      (`receipts/page.tsx`). The settle-or-not decision stays open. · S
- [x] **SEC-08b — `profiles.is_admin` is still readable by any signed-in user.**
      Closed 2026-08-14, migration **0050**. `is_current_user_admin()` is
      SECURITY DEFINER, STABLE, `search_path = ''`, returns
      `coalesce(…, false)`; `authenticated` loses the column and keeps
      `id, display_name, favorite_team_ids, timezone, created_at`. EXECUTE is
      granted to `authenticated` and revoked from `anon`.
      **It was ten call sites, not six.** This row and §8 both said six; two
      more were single-line reads on `/ledger` and `/game/[id]` that a
      multi-line grep missed, a ninth was `actions/push.ts`, and **a tenth was
      found the next day on `/me`** — `select("display_name,
      favorite_team_ids, is_admin")`, a name inside a multi-column list, which
      no search for `select("is_admin")` will ever return. Left as it was, 0050
      would have made `/me` throw rather than degrade: the count being wrong
      was not a bookkeeping detail, it was a missed site that would have broken
      a page. All nine now go
      through one `src/lib/admin.ts` — `isCurrentUserAdmin` plus a `requireAdmin`
      for the five server actions that had the same three-step check
      copy-pasted with only the refusal wording different. Nine copies of an
      authorization check is nine chances to get one backwards, which is the
      same argument `records.ts` won.
      **Fails closed at two layers, deliberately.** `lib/admin.ts` turns any RPC
      error into `false`, and the function's own `coalesce` would return false
      if it were reachable — a signed-out caller is *denied outright* rather
      than answered, because EXECUTE is revoked from `anon`. Every call site
      guards on a user first so nothing takes that path; it is asserted anyway,
      because "fails closed" should be a property of the database rather than an
      emergent one.
      **The old test caught it, which is the point.** `profiles.sql` carried an
      assertion that a signed-in member *can* read `is_admin` — correct and
      deliberate under 0040, and the first thing to go red here. Replaced by its
      inverse, with the reason recorded in place rather than deleted. 11 new DB
      assertions, 225 total. The `admin-wagers` mock needed its `rpc` stub
      taught to answer, or four "an admin can do X" tests would have gone green
      by denying everyone.
      **Split across two migrations so the deploy has a safe order.** 0050 only
      adds the function and is inert against the running code; **0052** does the
      revoke and goes last. As one file the middle step had no safe position —
      applied before the deploy it denies the old code's `select("is_admin")`
      and breaks every admin gate, applied after it leaves a window where the
      new code asks for a function that is not there. `lib/admin.ts` fails
      closed, so that window would be admins quietly losing their admin links
      rather than seeing an error, which is worse for being unreportable.
      Order: **0050 → deploy → 0052.** Executed exactly that way on 2026-08-15 and verified at each step; `is_admin` was confirmed *still readable* after 0050 and before the deploy, which is what proved the split was doing its job. · done
      The half of P2-2/SEC-08 that migration 0040 deliberately did not close.
      **Given a box 2026-08-14: it was described as "still queued below" in the
      P2-5… P2-2 row and in §8, and it was not below.** By this file's own rule —
      if it isn't here it isn't queued — it was untracked for a day, which is the
      failure mode the rule exists to prevent. The work is unchanged from the
      scope stated in P2-2: a security-definer `is_current_user_admin()` plus six
      call sites moved onto it (`AuthButton.tsx:30`, `admin/page.tsx:41`, four
      server actions), then drop `is_admin` from the `authenticated` column grant.
      Not launch work — knowing who the admins are is not a capability, and the
      signed-out half (the one an anonymous scraper could reach) is closed. · S–M
- [x] **P2-5** Fixed 2026-08-13, migration **0038**. `remove_pick` now opens
      with the same `is_group_member` guard `make_pick` has carried since
      `0021:162`, so being removed from a group stops your writes in both
      directions rather than one, and it returns the number of rows it deleted
      instead of `void`. **The `ok:true` was never the RPC's** — it is
      `actions/picks.ts:79`, which this row mis-attributed; corrected in place.
      Zero rows deliberately stays a success: removal is idempotent and the
      second tap of a double-tap asks for a state the pick is already in, so
      raising would put an error toast on a pick that is correctly gone. The
      audit's complaint was that the caller could not *tell*, and a count
      answers that without inventing a failure. 3 DB assertions.
- [x] **P2-2 / SEC-08** Closed for signed-out callers 2026-08-13, migration
      **0040**. Both SELECT policies on `profiles` are `using (true)`
      (`0001:307`, `0011:21`) and RLS restricts rows, not columns — so the fix
      is a column grant, the read-side twin of 0013's UPDATE narrowing. `anon`
      now reads `id, display_name` and nothing else; `/recap` and `/game` render
      names signed-out and need exactly those. `queries.ts`'s `fetchProfiles`
      was `select("*")` and is narrowed to match, so the migration cannot break
      it. **Scope, stated rather than implied:** this closes the signed-out half
      only. `is_admin` is still readable by any *signed-in* user, because
      hiding it needs a security-definer `is_current_user_admin()` and six call
      sites moved onto it (`AuthButton.tsx:30`, `admin/page.tsx:41`, four server
      actions) — worth doing, larger than this row, **tracked as `SEC-08b`
      above** (it said "still queued below" for a day while being queued
      nowhere). 5 DB assertions.
- [x] **SEC-02** Fixed 2026-08-13, migration **0038**. `join_group`'s
      `on conflict … do update set removed_at = null` discarded the `'member'`
      in its VALUES list, so the role survived untouched and an admin removed by
      another admin walked back in through the join code still an admin. The
      0020 comment described it as a feature ("Rejoining restores the old row,
      and with it the role you left holding"), which is why it sat.
      **Always rejoining as `member` would have been wrong**, and the test suite
      says so: `leave_group` deliberately lets the last member out of a group
      with no successor (`0020:413`, "An empty group needs no admin"), so a sole
      owner who left their own group would come back a member of a group with no
      admin and the deferred `group_members_keep_admin` trigger would refuse the
      insert — the creator locked out of their own group. So the two exits stop
      being interchangeable: a new `group_members.removed_by` is null when you
      left and set when an admin removed you, and only the second demotes on
      rejoin. That is what "removal isn't durable" was actually about. 4 DB
      assertions, including the sole-owner case.
- [x] **SEC-01** Done 2026-08-13, migration **0039**. Codes were **six upper
      hex characters** — a 16-symbol alphabet, 16^6 ≈ 16.7M, not the 36^6 this
      row implied — minted by the same loop copy-pasted into three places
      (`0020:370`, `0020:536`, `0027:112`). Now one `new_join_code()` generator
      at ten Crockford base32 characters (32^10 ≈ 1.1e15, ~67M× the old space;
      no I/L/O/U, so nothing to misread off a phone), plus
      `normalize_join_code` folding case, spaces, hyphens and the dropped
      letters onto what a person actually typed. Randomness comes from
      `gen_random_uuid()`'s v4 payload, not `random()` and not pgcrypto — which
      lives in the `extensions` schema on Supabase and is absent from the bare
      Postgres `npm run db:test` uses.
      Throttle: ten failures per user per fifteen minutes, in a deny-all
      `group_join_attempts` table. **The failure path had to stop raising for
      the throttle to work at all** — `raise` aborts the transaction, which
      would roll back the very attempt row being counted, so a bad code returns
      null and `actions/groups.ts` words it. That is the whole reason for the
      shape, recorded because it looks like a downgrade.
      **Two adjacent holes fixed in the same migration.** `anon` could read
      `join_code` for any public group: `0020:302` grants every column and the
      app-side guard at `groups/[slug]/page.tsx:89` is a page component, not a
      boundary. Live exposure was zero — `visibility` defaults to private and
      the project has no public groups — so this is latent, not urgent. And
      `create_group` lost its `revoke … from public, anon` in the 0027 rename
      (`0020:685` had it; `0027:127` only re-granted), leaving Postgres's
      default EXECUTE-to-PUBLIC standing on a function that raises on a null
      `auth.uid()` anyway. 14 DB assertions.
      **Existing six-character codes were left alone**, deliberately:
      regenerating invalidates codes already sent to the crew, and any admin can
      mint a ten-character one from group settings. Worth doing before inviting
      anyone new.
      *(Both this row and §7 said "next free number is **0028**". 0028–0037 were
      taken then; 0038–0041 have since shipped, so **the next free number is
      0042**. This line has now been wrong twice — treat any hardcoded "next
      free" as stale on sight and count the directory.)*

**Ops / perf**
- [x] **P2-3 / 05:C5 / 07:OPS-11 / SEC-12** Dead edge function deleted
      2026-08-13 — see Q7 in §3.
- [x] **`emptyIsHealthy` — deleted 2026-08-13.** Only `/scoreboard` ever set
      it, and its stated justification was disproved on 08-12: the flag claimed
      the board "returns `[]` all week and only fills on a Saturday", but that
      probe pulled 889 rows on a Wednesday. What it actually did was print
      `ok` over zero rows — the one symptom that would say the live layer is
      dead on a Saturday.
      **The disagreement this row recorded turned out to be about nothing.**
      This file wanted the flag gone; `audit/KICKOFF_READINESS.md:69` said it
      "costs nothing and stays". Both were arguing a red/green trade that was
      never on the table: `probeFailures` has only ever counted DENIED and
      ERROR, so EMPTY never failed a run. Removing the flag changes what the
      table *says*, not what the job *does* — an empty offseason board still
      exits 0.
      Zero rows now reports EMPTY for every endpoint, and a **required**
      endpoint coming back empty raises an Actions `::warning::` naming it, so
      it is visible in the run summary without being a failure. Going red on
      empty still needs one observation of a live game — that is the
      `observe-scoreboard` dispatch in §2.4, unchanged. 4 tests.

- [x] **P2-6** Narrowed 2026-08-13 to the six columns the row mapper reads
      (`id, school, abbreviation, conference, color, logo_url`); `mascot`,
      `classification` and `alt_color` were ~138 rows of payload nothing
      rendered. Its two siblings in the same `Promise.all` were already narrow.
      **The provenance in this row was wrong:** `09:P-5` narrowed
      **`profiles`** on the game page, not `teams` — `game/[id]/page.tsx:121`
      is still `select("*")` and was never touched. Left that way on purpose:
      it fetches exactly two rows, so the win is nil and the audit of which team
      fields that page reads is real work. Seven other `teams.select("*")` sites
      remain (`teams/`, `team/[id]`, `rankings/`, `receipts/`, `ledger/`,
      `standings/`, `queries.ts:156`) and are not part of this row.
- [x] **09:P-1b** Slim `/api/slate-live` heal endpoint — **decided 2026-08-24:
      not building it.** The number that decided it: P-16 measured the existing
      poll endpoint at 9.1 KB a tick. There is nothing left to slim — a
      dedicated heal endpoint would save single-digit kilobytes at the cost of
      a second code path that can disagree with the first.
- [ ] **09:P-11** Cacheable weekly-static pages · M
- [x] **09:P-6** `fetchTeamAtsSeason` re-fetches every snapshot per game view.
      Fixed 2026-08-14: `select("*")` → the columns the consensus actually
      reads. The audit measured the old shape at ~700 KB a view by November,
      and `*` was also dragging `ml_home`, `ml_away`, `source` and `id` along.
      The column list moved to `src/lib/consensus.ts` **beside the function that
      reads it** — `jobs-core` re-exports it under `SNAPSHOT_COLS`, the name its
      test asserts on. One list, two readers, which matters more than it looks:
      the list carries `spread_open` for the grading path, and a second copy is
      exactly how the silent opener fallback (`jobs-core.test.ts`'s "reports the
      CURRENT line as the opener") gets reintroduced.
- [x] **09:P-9** Blind-count aggregate RPC. Done 2026-08-14, migration
      **0051**. The week page fired `group_game_pick_count` inside a
      `Promise.all` over every blind game — one PostgREST round trip per game,
      each with its own auth check and planning. 60 on a full CFB slate; **91
      on the Week 1 NFL board** (`DB-7`), so not a hypothetical.
      `group_game_pick_counts` takes the array and answers once.
      **The contract mirrors the singular deliberately**: a non-member gets a
      row of zeros per game asked about, not an empty result. Returning nothing
      would leak membership through the *shape* of the response, which is the
      leak the singular's `is_group_member` guard exists to prevent. Every
      requested game comes back including the unpicked ones, so a missing key
      cannot read as `undefined` where the caller expects 0. 5 DB assertions,
      one of them pinning the two functions to the same answer.
- [x] **09:P-12** Ratings latest-in-Postgres. Fixed 2026-08-14: `/ratings` read
      the whole season — one row per team per week, ~2,040 by week 15 — to use
      the latest week and the one before it. Now asks which week is latest
      (one indexed row) and fetches only those two, ~276. A second round trip
      for ~87% fewer rows by November; at week 0 the two shapes cost the same.
- [x] **09:P-10 — the third read was the whole problem; the other two should
      not be merged.** Done 2026-08-14.
      **Fixed:** the week query pulled `select("*")` for *every member's* picks
      on every board game, then threw all but one member's away — `weekPicks`
      existed solely to be filtered to `myWeekPicks` on the next line. Now
      scoped to the viewer and to the columns the share context reads, so it
      stops growing with the crew as well as with the slate. On the Week 1 NFL
      board that is 91 games × every member × every column down to one person's
      seven columns.
      **Not merged, on evidence:** the audit calls this "three overlapping
      `picks` queries", and the other two do overlap — but collapsing them costs
      more than it saves. `fetchSlateView`'s internal read is one league,
      season-wide, and needs `game_id/market/side`; the standings read spans
      **both** leagues and needs `season_id`. Neither is a subset of the other,
      and both currently run **inside the same `Promise.all`**. Merging means
      the page fetches picks first and hands them to `fetchSlateView`, which
      serialises two round trips that are parallel today — trading one query for
      one round trip of latency, on the page whose whole complaint is latency.
      It would also silently rescope the crew record on every slate card from
      one league to two, which is the kind of drift this file keeps recording.
      P3 in the audit, and this is why.
      *(A type caught what a grep did not: `tally()` reads `result`, `units` and
      `clv` off these rows for the day and week records, so the narrowed column
      list is seven, not the four a search for `p.` turns up.)*
- [ ] **09:P-13 — half done 2026-08-14, and the other half is a decision, not
      a build.** The cost was three `select("*")` reads over a whole season:
      ~840 predictions, their games, and every team by December. All three are
      now narrowed to the columns the render and the calibration block actually
      consume — checked against the file, not guessed — with the row types
      derived by `Pick` from the real ones so a renamed column fails at compile
      time instead of arriving as undefined. Teams went from nine columns to
      **two**: this page prints a name and an abbreviation and never draws a
      crest.
      **Pagination itself is owner-owned, because it is not obviously right.**
      The header carries season-wide calibration — SU%, ATS%, flagged-edge
      record, CLV — computed over every receipt. Paginate the fetch and those
      numbers silently become *this page's* numbers, which on the one page that
      exists to prove the model's honesty is worse than a slow page. The two
      real options are (a) week-scoped like `/recap/[week]`, with the
      calibration kept season-wide by a second narrow query, or (b) leave it as
      one scrollable document, which is arguably the point of a receipt book.
      Not picked here. · owner, then S–M
- [ ] **07:OPS-6** Backfill mode for null-CLV rows (post-kickoff `captured_at`
      is excluded forever) — only matters after a missed close · S–M
- [x] **07:OPS-14a — preseason metered 2026-08-13; backtest deliberately not.**
      **"CI" in this row was already stale**: `probe-cfbd.ts:158` has metered
      itself for some time. The real gap was `build-preseason.ts`, and it was
      the one that mattered — `preseason-refresh` runs daily through August
      (`jobs.yml:239`) and each firing is *two* invocations, a `--check` and
      then the build, so the monthly count on the admin freshness card was
      structurally low in exactly the weeks it is worth reading. Now metered as
      `preseason-check` / `build-preseason`, best-effort like the probe's, from
      a `finally` so the two early returns in `--check` and a thrown build are
      counted too.
      **`backtest.ts` and `diagnose-tiers-2026.ts` stay unmetered**, which is a
      decision rather than an omission: `backtest.yml` carries only
      `CFBD_API_KEY`, so metering it means putting Supabase service credentials
      into a workflow that fires on every model PR. That is a wider change than
      an accurate count is worth. ~10 calls per backtest run, and the number is
      knowable from the run log.
- [ ] **07:OPS-18** App-token PRs trigger no CI — process fix · S
- [ ] **07:OPS-8b** Scheduled Sunday calibration report — needs season data · M
- [ ] **07:OPS-16** Snapshot coarsening job — 2027, explicitly not now

**Model, in-season (all tuner work, none of it accuracy-chasing)**

*BT-1…BT-5 — the backtest window, 2026-08-18. Owner asked whether the 2015–22
archive backfill could tune the model. It could not directly — the backfill
writes to Supabase and the tuner reads CFBD into `.backtest-cache/`, two corpora
with nothing between them — but it answered the question that had kept the
window at three seasons for free: line coverage is 95–100% per season back to
2015, not the 55–70% assumed. Owner then chose, against two rules this file
states for itself: land the runs now rather than after Week 0, and make
2015–2025 the default rather than an opt-in flag. Both are recorded as decisions
rather than absorbed silently.*

- [x] **BT-2 — the window is a parsed value, default 2015–2025**, 2026-08-18.
      `scripts/lib/window.ts`; `--seasons=2023-2025` reaches the old reference
      window and reproduces its split exactly (pinned by test). 2015 is the
      SP+-seeded warm-up, **2020 is chain-only** — replayed so the chain into
      2021 does not step across a two-year gap the chain has no term for, scored
      by nothing, because empty stadiums collapse HFA league-wide and the
      Pac-12 played no non-conference games. Nine scored seasons where there
      were two. All tuners now score `SCORED`; four of them
      (`--tune`, `--tune-hfa`, `--tune-epa`, `--tune-sigma`) previously pooled
      every loaded season including the bootstrap. No parameter moved.
- [x] **BT-3 — the FBS pool was frozen for the whole window**, 2026-08-18, found
      while checking whether the window was really just a constant. It is not.
      `replaySeason` decided FBS membership by `priors.has(teamId)`; `priors`
      was seeded once and `chainPriors` carries exactly the key set it is given,
      so **any team promoted to FBS mid-window was priced at the flat FCS anchor
      (−30) for every game it ever played, with no error anywhere.** Over
      2023–25 that is three schools and went unnoticed for the life of the
      backtest; from 2015 it is roughly ten, concentrated in the FBS-vs-FCS
      slice `--tune-fcs` fits on. Fixed by `admitNewFbs`, applied **inside**
      `replaySeason` rather than in each of the dozen caller chain loops —
      eleven of twelve fixed is worse than none, because the twelfth produces a
      number that looks comparable and is not. Retirement is gated on feed
      health so a thin SP+ year cannot mass-relegate the league.
      `fcsMarginsVsFbs` now accepts a per-season membership lookup.
      Generalised into the changelog's methodology findings, which is where the
      transferable part lives.
      **Measured, and it is not a small number.** `--no-admit` reproduces the
      frozen pool as its own control, so the fix is compared against its own
      absence on an identical sample rather than against a report from before
      the widening (which also scored a different set of seasons — that
      comparison suggested a cross-tier regression and was an artefact of the
      sample change, which is exactly why it was isolated instead of acted on).
      Same window, same scored set: **MAE 13.22 → 12.93, NLL 0.5051 → 0.4861**,
      bias unmoved, every season improving ~0.29, cross-tier unchanged at 0.57
      SE. The tier recentre shipped on MAE −0.08 / NLL −0.0038; this is five
      times that NLL gain.
      **Now live in production's path too**: `build-preseason.ts` and
      `diagnose-tiers-2026.ts` pass `withSp`, so the pool the 2026 ratings are
      built from admits Jacksonville State, Sam Houston, Kennesaw State,
      Missouri State and Delaware instead of pricing them at −30. Landed
      2026-08-18, before the Aug 22 `--force` switch, so `preseason-refresh`
      picks it up on its own well inside the Aug 27 window.
      **Corrected 2026-08-19 — "instead of pricing them at −30" was wrong about
      production, and the real effect is smaller and sharper.** Read against the
      live 2026.2.0 board rather than reasoned from the replay bug: those five
      sit at **−3.15 to −13.90**, not −30, and the whole board's floor is
      −24.52. What is actually true is that all five carry
      `final_prev_rating` **null** in `preseason_components` — the chain has no
      prior-season rating for them, so their number rests entirely on talent,
      churn and luck with no carry-over term, a thinner basis than every other
      team rather than a broken one.
      That makes the fix's effect **testable**: after the 2026.5.0 build those
      five should carry a real `final_prev_rating`. `verify-preseason` asserts
      exactly that, so "did Track B reach production" stops being a claim and
      becomes a check. The −30 figure came from the replay, where the frozen
      pool really did flatten a mid-window entrant, and was carried across to
      production without being read there — the same mistake as DQ-14 and OPS-4,
      three rows apart.
- [x] **BT-1 — the history probe ran, 2026-08-19** (run `32206890515`, 78 calls).
      **The load-bearing row came back OK: `/ratings/sp` 2014 has 129 rows, so a
      2015 window start is seedable** and the default window stands. SP+ is OK
      for all of 2014–2025; `talent`, `player/returning` and weekly Elo are OK
      for every season 2015–2025.
      **Two real constraints.** `ratings/elo@wk1` is thin for 2015–2021 and only
      usable 2022–2025, which limits `--tune-anchors` to the recent end no
      matter how wide the window goes — worth knowing before that re-test is
      scheduled, since it was one of the two near-misses. And
      `stats/game/advanced` reads thin for 2020 only, which is a COVID-delayed
      opening weekend rather than a missing season; 2020 is chain-only and
      unscored, so nothing that matters reads it.
      **The probe also caught a bug in itself, which is the useful part.** It
      reported `rankings@wk1` as thin for *all eleven* seasons — the signature
      of a broken measurement, because genuine coverage gaps vary by year.
      `/rankings` returns an array of WEEK objects, so a single-week query is
      length 1 against a floor of 20, in every season, forever; the ranked teams
      are nested at `polls[].ranks[]`. Fixed by letting a feed declare *how* it
      is counted rather than special-casing this one, so the next nested payload
      does not repeat it silently. The manifest from that run was deliberately
      **not** committed: it would have frozen a wrong verdict into the file that
      gates the tuners.
      **The re-run confirms it was the count, not the feed** (run `32208194660`,
      2026-08-19, on the fixed code). `rankings@wk1` is OK for all eleven
      seasons at 125–250 ranked teams against a floor of 20 — 2020's 125 is the
      only season below 200, and that is a real COVID effect rather than a
      measurement one. Everything else is unchanged from the first run, which is
      the point: a fix that moved other rows would have been a second bug.
      `scripts/lib/cfbd-coverage.json` is now committed with `probedAt`
      2026-08-19 and 78 rows, so `assertFeedCoverage` is a gate rather than a
      warning. Checked against the real window before committing: of the
      seventeen entries in `FEED_REQUIREMENTS`, sixteen pass and **only
      `--tune-anchors` is refused**, with the error naming its own fix
      (`--seasons=2021-2025`). `--tune-epa` passes because 2020 is chain-only
      and unscored, which is exactly the interaction the `scored`/`all` split
      exists to get right. · dispatch
- [x] ~~**BT-1 — dispatch the CFBD history probe.**~~ `npm run probe:history`
      (`scripts/probe-cfbd-history.ts`), 78 calls one time, 0.26% of the monthly
      budget. Per-season row counts for SP+, talent, returning production, PPA,
      Elo and polls, 2014–2025, written to `scripts/lib/cfbd-coverage.json` and
      committed as a reviewed fact so `assertFeedCoverage` can refuse an
      under-covered window in CI without a key. **The load-bearing row is 2014
      SP+** — it is the bootstrap prior for a 2015 start, and without it the
      window starts wherever SP+ does. Until this runs the manifest reads
      `probedAt: null` and every affected tuner warns rather than refusing.
      Games and lines are deliberately not probed: BF-4 answered that from
      Supabase for nothing. **Schedule 08-19–21 or 09-01+, never 08-22/26/27/28**
      — those are the `preseason-refresh` escalation, checkpoint and freeze
      days, and nothing here may compete with getting production off 2026.2.0. · dispatch
- [x] **BT-4 — the restatement is paid, and paid continuously**, 2026-08-18.
      Runs `32186646908` and `32187035313`. The table is in
      `docs/CHANGELOG.md`; the headline is that on an identical 2,629-game
      basis the code change is MAE 13.25 → 12.96, and at the wide window the
      edge gate returns **b₁ = −0.043 (t = −1.46)** against +0.035 (t = 0.83)
      at n = 7,639. Rather than a one-off table, `backtest.yml` now runs the
      reference window beside the default on **every model PR**, so the
      comparison cannot go stale — a changelog entry is true the day it is
      written and drifts after. Marked as transition scaffolding and pinned by
      a test, so it is deleted on purpose once the docs are reconciled.
      **Two findings fell out of it.** The market's own MAE is
      window-dependent (11.98 vs 12.24), which is why the leak detector's bar
      had to stop being a constant. And 2020's chain-only row came in at bias
      **−1.98 ± 0.73**, the most negative of eleven seasons — the pre-registered
      prediction for an empty-stadium season, so the exclusion machinery has a
      free integrity check and it passed.
      *(As written this morning: "Making 2015–2025 the default means every figure
      in CHANGELOG and STATUS predating 2026-08-18 was computed on a different
      corpus… Owed: one run at each window, side by side, in its own commit…
      Until it lands, no wide-window number should be compared to a recorded
      one." That was right about the debt and wrong about the instrument — it
      assumed a one-off table, and a table someone has to keep true is the same
      shape of defect as a comment that describes code it has drifted from.)*
- [ ] **BT-5 — the wide-window runs, in this order.** Each carries its window
      label and gets a decisions-table row either way: `--tune-team-hfa` (the
      headline unlock — see 02:M-05 below), `--tune-fcs` (its own residual now
      closed), `--diagnose-edges` at n ≈ 10k, then the near-miss re-tests
      (`--tune-anchors` failed by 0.0004 against a 0.003 bar) with the original
      bars restated first and unchanged, then Q8 `--tune-churn` last. Honest
      expectations are written into each tuner: more data cannot move a
      grid-boundary optimum, un-flatten an unidentified likelihood surface, or
      reverse a directional failure like `--tune-epa`, which degraded
      monotonically at every weight. · dispatch
- [ ] **BT-7 — the backtest's main report chains priors without the coaching
      term.** Opened 2026-08-26 by the 2026.6.0 ship, recorded rather than
      hidden: the report's prior chain (and every tuner sharing its shape
      except `--tune-coaching`/`--tune-coaching-split`) applies no coaching
      adjustment — always true, moot while `newHcIntercept`/`newHcSlope` sat
      at identity zeros, and no longer moot with `newHcHealthyIntercept` at
      −6. Until the report chain learns the term, its headline numbers
      slightly understate the shipped model, and any future tuner fit on the
      un-coached chain fits a baseline production no longer runs. The fix is
      plumbing coach transitions into the report path the way the split
      tuner already does. The value itself is unaffected — the tuner that
      earned it measured the exact term that shipped. · S/M
- [x] **BT-6 — `talent` changes shape mid-window, and the floor cannot see it.**
      **Closed 2026-08-19 by the intersection it asked for.** `loadPriorInputs`
      — which every talent-reading tuner now goes through, `--tune-prior` and
      `--tune-sp-blend` having carried private copies of the same z loop until
      today — prints the per-season count of FBS (SP+) ids that actually landed
      a talent value, and warns loudly under 95% of the pool. No CFBD calls, no
      manifest change: the runtime layer the coverage header always said a
      manifest cannot replace. The table prints on every load, so no
      talent-reading number can be recorded on the wide window without it
      standing above the grid. Original finding kept below.
      Found while reviewing the committed manifest, 2026-08-19; not a gate
      failure, which is why it needs recording rather than fixing on the spot.
      Row counts run 232, 237, **157**, 237, 231, 219, 224, 233, 240, **134**,
      **134** for 2015→2025. Two separate things: the feed appears to return
      FBS+FCS for the older seasons and FBS-only from 2024, and **2017 is an
      outlier at 157 against ~235 either side**. Every season clears the floor
      of 100, so `assertFeedCoverage` passes and will keep passing.
      The floor asks "will the name→id join land at all", and the honest answer
      here is yes. It does not ask "did the join land for the same POPULATION
      each season", and six experiments read this feed (`--tune-prior`,
      `--tune-sp-blend`, `--tune-coaching`, `--tune-churn`, `--diagnose-tiers`,
      `--tune-tier-recenter`). If 2017's 157 rows are FBS+FCS mixed, FBS
      coverage that season could be well under 130 while the manifest says OK —
      the exact silent-degradation failure the coverage machinery exists to
      stop, one level down from where it currently looks.
      **Cheap to settle and not yet settled:** count how many of each season's
      FBS ids actually appear in `talent`, rather than counting the feed. That
      is a per-season set intersection over data already cached, no CFBD calls.
      Do it before any talent-reading tuner's number is recorded on the wide
      window; it does not block `--tune-fcs`, `--tune-team-hfa` or
      `--diagnose-edges`, none of which read talent. · S
- [ ] **02:M-04** `--production-chain` replay mode: measure backtest↔production
      prior drift · M · first in-season week
- [x] **02:M-05 / 03:M-1v — answered 2026-08-18, and the answer is 0.**
      The standing rule ("else set blend 0") fired on evidence. Gate 0 is an
      identification test run before any accuracy number exists: split-half
      correlation of raw per-team HFA across disjoint prior seasons, odd vs
      even, 2020 excluded from both. **r = −0.196 over n = 134 teams** — not
      merely under the 0.30 bar but *negative*, so a team's home edge over one
      set of years is slightly anti-correlated with its own edge over the other.
      The accuracy grid agrees monotonically (MAE 13.374 → 13.429 and NLL
      0.4957 → 0.4978 as the blend goes 0 → 1), so flat wins on every axis and
      the shipped 0.5 was costing MAE 0.012 / NLL 0.0006 for nothing.
      `teamHfaBlend` is now 0, which also retires audit 03:M-1 outright:
      `centeredBlendedHfa` was a mitigation for an inflated per-team table, and
      at blend 0 it returns `baseHfa` for every team.
      **The gate had to be fixed before it could answer.** Its first run
      evaluated at the FIRST scored season, which has one prior year — split
      odd/even that is one half and nothing, and it printed "r = n/a over n = 0
      teams" under the heading GATE 0 FAILS. An absent measurement reported as
      evidence of absence would have closed this row on nothing. It now runs at
      the last scored season and distinguishes "cannot be measured" from
      "measured and failed", pinned by a test.
      **Unblocked 2026-08-18 — the recorded blocker was wrong.** `ratings.ts`
      said "the tuner for it can only run once CFBD publishes 2026 data", which
      is true only if the validation means *scoring the 2026 `team_hfa` table*.
      It does not: `teamHfaBlend` is a model parameter and the point-in-time
      question — build each team's HFA from seasons **before** S, price S with
      it, score S — needs prior seasons, which BT-2 just supplied. Five
      independently scored seasons are available today with no 2026 data at all.
      `--tune-team-hfa` landed with the pre-registered rules; **Gate 0 is a
      split-half correlation (identification), not an accuracy bar**, because a
      home edge that does not reproduce against itself on disjoint samples
      cannot be rescued by any MAE number. Dispatch after the coverage probe.
      Note for whoever runs it: `replaySeason` priced at a flat `baseHfa` until
      today, which is exactly why 03:M-1's ~+1.9 inflation was invisible to
      every calibration report — `hfaByTeam` closes that gap.
- [ ] **CFBD-6 — recruiting classes also beat the FRESH composite, and that is
      a different question from the one CFBD-5 answered.** Recorded 2026-08-19,
      the same day the substitute shipped, from the same dispatch
      (run `32278795011`, `2015-2025/warmup1/covid-chain`). Pooled over 9
      scored seasons on the production-shaped chain: **recruiting classes MAE
      13.162 / NLL 0.4891** against **fresh composite 13.221 / 0.4905** — ΔMAE
      −0.059, ΔNLL −0.0014, comparable to shipped changes for scale.
      **Deliberately not acted on**, and the reason is the point rather than
      caution: `--tune-talent-source`'s pre-registered rule governs only what
      stands in *while `/talent` is unpublished*. It asked whether the
      substitute is non-inferior to the stale file, and every gate was written
      against that arm. Beating the fresh composite is a claim the experiment
      was not built to test and its gates cannot license — adopting it here
      would be reading a number the rule never covered, which is the failure
      mode `docs/CHANGELOG.md`'s decisions table exists to prevent.
      **What it would need:** its own row and its own pre-registered rule,
      dispatched with a window label — a bar stated before the run, a control
      for the composite being a *derived* file (the classes are its raw
      material, so the two are not independent), and an era split, since one
      pooled number over nine seasons can hide a sign flip. One run, one
      observation, not adversarially verified.
      **Nearly moot for 2026, with one live exception.** `/talent?year=2026` is
      empty, so the composite is not first choice in practice — the build takes
      the recruiting path either way. The exception is CFBD publishing between
      now and the **Aug 27** refresh (`load-preseason` refuses a season with
      completed games, so that is the last automatic load): the current rule
      would then silently swap in the arm that measured slightly worse. Ship it
      as designed if that happens — re-deciding a model parameter inside launch
      week is the worse trade, and §1's verdict stands that no model-accuracy
      work belongs before Aug 29.
      **The exception died 2026-08-26 — owner intel:** CFBD has said the 2026
      talent composite won't publish until about a week into the season, i.e.
      after the Aug 27 final automatic load, and `load-preseason` refuses a
      season with completed games after that. So the 2026 board rides the
      recruiting substitute all season, permanently — which is the arm that
      measured *better* (MAE 13.162 vs 13.221) — and the composite's eventual
      arrival changes nothing this year. What this row asks for (its own
      pre-registered rule for recruiting-vs-fresh-composite) becomes a 2027
      preseason question with a full season of slack to answer it.
      · **S** · decision · after launch
- [ ] **02:M-13 / 03:M-4** Real per-team tempo + `--tune-tempo` · M
- [ ] **03:M-6/M-7/M-8b/M-9a** Decay-knot grid, heteroscedastic σ, smooth cap,
      rest/travel tuner · S each
- [ ] **02:§2b** Promote `warnIfTooGood` / negative-coefficient checks to
      CI-failing assertions · S–M
- [x] **03:M-5 — opener-relative CLV aggregate, surface shipped 2026-08-17.**
      Receipts now grades every frozen lean from the opener to the close
      (`openerClv`, `src/lib/clv.ts` — the side is the model's disagreement
      with the OPENING number, which can differ from its freeze-time side),
      with the 4+ bucket broken out and the pre-registered rule printed
      beside the tiles: strategy conversation only at ≥ +1.0 sustained over
      n ≥ 200 leans; ≤ +0.3 by n = 200 replicates the backtest and closes the
      question (~mid-October earliest). The box tracks the surface; the
      decision itself is registered-not-run in the changelog decisions table,
      and no parameter moves on either outcome.
      **Decided 2026-10-08: abandoned.** n = 363 leans, avg CLV vs opener
      −0.10 (4+ bucket −0.12, n 213), against the ≤ +0.3 abandon bar. See the
      decisions table.
- [ ] **02:M-07 / 03:M-9b** "incl. adj" beside adjusted spreads + an admin
      warning that the spec's magnitudes are unvalidated · S
- [ ] **02:M-08** In-sample caveat on the Receipts explainer · S
- [x] **02:M-10/M-11/M-12** Settled 2026-08-13, three different answers —
      which is why the four were wrong to be one row.
      **M-09 was already closed** and is struck: Q4 built the FCS buckets on
      08-13, so the params are live at `fcs.ts:147` with four call sites and two
      test files. Both ship at −30, which makes them *inert*, not dead — the
      code path runs and the outputs coincide.
      **M-11 `suggestedStake` deleted.** No caller in `src/` or `scripts/`, only
      its own test, and the product deliberately does not size bets — edges are
      information, not wagers — so SPEC §5.4's ¼-Kelly was a feature the spec had
      moved away from. Took the now-unused `round1` with it.
      **M-10 `updateFromResult` kept**, against the row. It has no production
      caller but it is not dead weight: both live paths are specified *against*
      it — `ratings.ts` requires the off+def halves to move by "the overall
      update's K·marginError/2" and `replay.ts:249` says the same from the other
      side — and two tests exercise it as that reference. Deleting it costs the
      stated form of an invariant two other pieces of code are checked against
      and saves seven lines. Relabelled a reference implementation instead.
      **M-12 comment corrected, and it was hiding something.** It claimed tilt 0
      "matches production… unless `PRESEASON_TILT_CARRY` has been set" — but the
      default lives in the code, not the environment: `build-preseason.ts:91`
      reads `envNum("PRESEASON_TILT_CARRY", 0.4, …)`. **Production ships 0.4 and
      the headline calibration is computed at 0.** Left at 0 rather than
      silently restating every number the honesty gate has ever produced;
      re-decide with `--tune-preseason-tilts`. Now a §2.4-style open question
      rather than a comment that read as settled.
- [ ] **G5** Prediction attribution ("why this number") — freeze the
      decomposition and design the column set before the first retune · M

**Data quality**
- [ ] **04:DQ-12** Portal scoring from the `rating` field (S, present on 65% of
      entries) then production/snaps (M) + a decisions-table row. Today the
      term measures **headcount, not talent**: 91% of entries are 2–3 star, so a
      team shedding 20 backups scores like one losing 20 starters.
- [x] **04:DQ-5** Renamed to `returning_prod_usage` 2026-08-13, migration
      **0041**. **Far cheaper than this row assumed** — "schema churn during
      launch isn't worth it" priced a migration nobody had costed. The column
      has *zero* readers: nothing in `src/` selects it, the model's churn term
      comes from `percentPPA` rather than these columns, and `retDef` was
      write-only in the builder. One rename, one line of TypeScript, no
      backfill, no data movement; the stored numbers were always correct and are
      untouched. Only the label was wrong.
      The modelling consequence was found and fixed long before this —
      `backtest.ts:1556` records that the "defense" input being a second offense
      metric put ~10 of effective weight on one correlated quantity instead of
      5+5 on two, saturating the ±6 clamp for four of the top 40. What was left
      was the name, which is what would have sent the next reader down the same
      path.
- [ ] **DQ-16 — the model has no availability input, and cannot be audited on
      the one it does have.** Found 2026-08-19 from an owner observation that a
      Texas Tech quarterback is not expected to play this season. The roster
      claim is the owner's and is not verified here; **the finding does not
      depend on it**, because nothing in the pipeline could act on it either
      way.
      **What it would move, if the model could see it.** `qbReturns` is the only
      quarterback-shaped input there is, and it enters as `+1.0 / −1.0 / 0`
      (`ratings.ts:361`) inside a churn term that is **additive point-for-point**
      into the rating (`ratings.ts:307`). A flip is therefore a **2.0-point
      swing**, and Texas Tech's churn is **−0.06** — far enough from the ±6 clamp
      that the whole 2.0 would land. On the loaded board that is 27.1 → 25.1,
      first place to roughly fourth.
      **Why it does not see it.** `qbReturns` is `percentPassingPPA >= 0.5` from
      `/player/returning` (`build-preseason.ts:419`): it asks whether last
      season's passing production came back to the roster, not whether anyone
      will take a snap. A player on the roster when CFBD computed the feed
      counts as returning. That is the class **F3** exists for, and F3 is
      unbuilt.
      **The part that is new, and is not DQ-6.** DQ-6 says the proxy is the
      wrong measurement. This says **you cannot tell what the proxy decided**:
      `preseason_components.detail` persists `talent_kind`, `talent_stale`,
      `tier_recenter`, `coach` and `proxies`, and **not the qb term**. Read back
      from production, Texas Tech's stored inputs give
      `core = (0.53 − 0.6) × 6 × 0.741 ≈ −0.31` against a churn of −0.06, so
      `qb + netPortalPoints ≈ +0.25` — satisfiable by `qb=+1.0` with a portal
      loss, by `qb=0`, or by `qb=−1.0` with a portal gain. **The largest discrete
      term in the adjustment is not recoverable from the database**, which is the
      same shape as every `emptyIsHealthy` row in this file: absence of a
      recorded value read as if the value were known.
      **Not fixed before Week 0, deliberately.** There is no supported path to
      override one team's input, the model is gated, and building one nine days
      out is the trade this file keeps refusing. Exposure is also smaller than
      the ranking implies: Texas Tech has **no Week 0 game**, Week 1 is Abilene
      Christian (an FCS buy game priced off the −30 bucket, where their rating
      barely moves the number), and the first real line is **Week 2 at Oregon
      State, Sep 12** — by which point `ratings-update` owns the numbers and
      results are already correcting the prior.
      **What closing it looks like, cheapest first:** persist `qb_returns` and
      `net_portal_points` in `detail` so the term is auditable — **XS**, changes
      no number, and would have answered this question in one query instead of
      three-way arithmetic. Then **04:DQ-6** (roster facts instead of the proxy)
      and **F3** (availability at all), both post-launch and both larger.
      **Ask it of the board on Aug 24**, where Texas Tech at #1 is already on the
      smell-test list — now with a specific question rather than a vibe. · **XS**
      (audit key) / **M** (the real fix) · after launch
- [ ] **04:DQ-6** `qbReturns` from roster facts instead of the passing-PPA
      proxy · M
- [ ] **04:DQ-11** Real `turnoverMargin` for the luck rule · S/M
- [x] **04:DQ-15** Fixed 2026-08-13 — and **"local-dev only" was wrong**.
      `cached()` now declines to write an empty array. CFBD answers `200` with
      `[]` for a season it has not published yet and `cfbd.ts:69` only throws on
      `!res.ok`, so the old code cached the absence permanently: every later run
      read the file, skipped the fetch, and got `[]` again long after the real
      data landed — silent, and pointing the wrong way, because a build on an
      empty talent list reads as a modelling problem rather than a stale file.
      The scope was understated because roughly 25 call sites pass
      `useCache: true` as a literal rather than threading `--cached`, so
      `build-preseason` on a persistent working directory carries a poisoned
      entry between runs. Only on a fresh CI runner is the damage confined to
      one run. 4 tests, including that a non-array payload is still cached —
      the emptiness test is Array-shaped on purpose.

**Push notifications** — §23 #38, scoped and then built 2026-08-12. iOS
supports Web Push from 16.4, but **only for a web app installed to the Home
Screen**; a PWA in a Safari tab cannot even ask. Sending is standard VAPID Web
Push, the same code as Chrome and Firefox — no Apple Developer account, no APNs
certificate.

**Live and verified on a real iPhone.** The list below is kept with its original
scope text so the estimates can be judged against what it took; the two unticked
items are what is genuinely left.

- [x] **PUSH-1 — the delivery path.** Migration 0031: `push_subscriptions`
      (user, endpoint unique, keys, `last_seen_at`, failure count; RLS so a
      user reads and deletes only their own, service role reads all) and
      `notification_sends`, append-only, unique on (user, kind, subject) — the
      dedupe key *and* the receipt, same idiom as `predictions` and
      `cover_flips`. `public/sw.js` with `push`, `notificationclick` (deep-link
      into the game or the board) and `pushsubscriptionchange` handlers; iOS
      drops subscriptions on disuse, and without that last one delivery stops
      silently. A server action in `src/app/actions/` to store and revoke, and
      `web-push` in the job runner. Secrets, as actually read by the code:
      `NEXT_PUBLIC_VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`
      (there is no unprefixed `VAPID_PUBLIC_KEY` — the scope said so and it was
      wrong). `web-push` goes in **dependencies**, not
      dev: PUSH-2 wants a "send me a test" button, and that runs on Vercel. It
      is server-side only and never reaches the browser bundle. · 5 h
- [x] **PUSH-2 — the opt-in.** A row in `/me`. Permission has to be requested
      from a tap (iOS refuses on load), so it is a button, not an effect. When
      the app is not installed the row explains Share → Add to Home Screen
      instead of offering a switch — iOS has no `beforeinstallprompt`, so the
      instruction is the only lever. · 2 h
- [x] **PUSH-3 — picks due.** One nudge, ~90 min before the week's first
      kickoff, only to members with unsubmitted picks. New `notify-picks-due`
      task in `run-job.ts` and `jobs.yml`. Schedule it early: Actions cron lags
      5–30 min, which is already budgeted for in the close passes. · 2 h
- [x] **PUSH-4 — your bad beat.** `cover_flips` (0026) is written live by the
      scoreboard job, so the moment already exists and is already detected;
      this joins it to picks and bets and notifies only the people holding the
      side that moved. Send inside the scoreboard job, wrapped so a push
      failure can never fail a scoreboard poll. · 3 h
- [x] **PUSH-7 — the admin console.** A Notifications section on `/admin`,
      beside Invites and Jobs. Three parts, and the third is the one that
      matters: **compose and send** (title, body, link, audience — just me, one
      group, or everyone) so an ad-hoc push never needs a deploy; the **send
      log**, read straight off `notification_sends`, showing who was targeted,
      what was delivered and what bounced; and **a switch per trigger** —
      enabled, lead time, copy — stored in a `notification_settings` row rather
      than hardcoded. Without that last part every timing tweak is a code
      change, which is the difference between the owner running this and the
      owner filing a ticket for it. Ships with PUSH-2: together they are the
      point where the feature is self-serve. · 4 h
- [~] **PUSH-6 — guardrails. Declined by the owner 2026-08-12.** Kept rather
      than deleted because the exposure is real and someone will rediscover it:
      with no daily cap a chaotic Saturday sends one bad-beat push per late
      swing, and with no quiet hours a Pac-after-dark flip buzzes at 2am. The
      mitigating fact, and presumably why it was declined: bad beats now
      default OFF, so this reaches only someone who deliberately switched them
      on and can switch them back off. Revisit if anyone turns them on and
      regrets it. Original scope: two of the four shipped
      with PUSH-1: 404/410 pruning is in `sendToUser`, and per-kind preferences
      are the `notification_prefs` table. **What is left is the daily cap per
      user and quiet hours off `profiles.timezone`** — nothing limits how many
      bad-beat pushes one chaotic Saturday can fire, and a late Pac-after-dark
      flip will buzz at 2am. Less urgent since bad beats now default off, so it
      only reaches people who asked, but not gone. · 1 h

**Deliberately not notified:** line moves, edge alerts, "your game is starting".
BRAND §16 and §38 — this is an intelligence tool, and a product that pings you
about a two-point move is how people turn notifications off. What ships: one
picks-due nudge a week, three log-bets reminders on a Saturday for a betting
group, and bad beats only for someone who switched them on.

**PUSH-5, a Sunday results digest, was declined by the owner on 2026-08-12** and
the ID is left vacant rather than reused. It would have been one push after
grading with your record and the crew leader. The reasoning against: the recap
page already exists and Sunday is the one day nobody needs prompting to go look
at it — a digest would have been the first notification anyone muted, and
muting is per-app, so it would have taken the two that matter with it.

**How you know it is working**, without asking anyone: the test button in `/me`
proves your own device end to end, and the send log on `/admin` shows every push,
who it went to and what bounced.

There is **no absence check** on the notify jobs — see PUSH-10. An earlier
version of this section claimed the `watchdog` covered them; it does not. It
checks `refresh-lines`, `sync-games` and `scoreboard-loop` and nothing else.

**What still needs a code change after PUSH-7:** a genuinely new *kind* of
trigger — some event nothing currently watches. Timing, copy, audience, turning
a trigger off, and one-off sends are all table edits from `/admin`.

**Built and live 2026-08-12** — PUSH-1, 2, 3, 4, 7 and 8, plus a fourth kind
(`log_bets`, betting groups before each Saturday wave) and per-kind defaults
with bad beats shipping off. Migrations 0032/0033 applied.

**PUSH-6 is the only item left, and it stays declined** — owner call,
reaffirmed 2026-08-13. *(This paragraph used to end "Worth closing before Week
0", contradicting the `[~]` declined row above it. One or the other had to go,
and the owner's decision is the one that counts. The exposure is real and
recorded in that row; the mitigating fact is that bad beats default OFF, so it
only reaches someone who deliberately switched them on and can switch them back
off.)*

**What was wrong with this section, found 2026-08-13:** PUSH-3 and PUSH-9 were
ticked as shipped and were — but their crons were never routed, so neither job
had ever run. See SCHED-1 in §2.1c. The ticks were honest about the code and
silent about the wiring, which is the gap that let it sit for a day.

- [x] **PUSH-8** Migration 0031 applied and VAPID keys set in Vercel and
      Actions, 2026-08-12. **Verified end to end on a real iPhone (iOS 18.7):**
      installed to the Home Screen, subscription stored, test notification
      delivered, receipt logged `sent`.
- [x] **PUSH-9** `log_bets`, a fourth kind: one push per betting group per
      Saturday wave, three crons 15 min before the 11:00 / 14:30 / 18:30 CT
      waves. Plus per-kind defaults in `notification_settings.default_enabled`,
      with bad beats shipping **off**. Migrations 0032/0033, applied
      2026-08-12. Owner request.
- [x] **PUSH-10** Absence check on the notify jobs, 2026-08-12. `watchdogJob`
      now covers `notify-picks-due` and `notify-log-bets` on an 8-day horizon,
      **gated on there being a scheduled game inside the next week**. That gate
      is the whole design: both jobs are weekly and seasonal, so from December
      to August they are correctly silent, and an hours-since-last-ok check
      would go red every week for eight months until nobody read it. 8 days,
      not 7, so a run that slips a day is not a fault. Four tests, including
      the offseason case.

**Product / UX**
- [x] **STATS-1 — `/ledger/stats`, the breakdowns behind the Record tile.**
      Owner request 2026-08-14 ("click on your betting record and it'd show a
      whole bunch of stats"). Ten cuts across three groups: market, side,
      favourite-or-dog and price; teams backed and teams faded; kickoff window,
      day, stake and confidence — plus streaks and, once both leagues have
      graded bets, a CFB/NFL split.
      **The page renders and does not calculate.** Every table is
      `tallyBy(bets, cut)`: the cuts are a new pure `src/lib/bet-cuts.ts`, the
      arithmetic stays in `records.ts`. That module exists because six surfaces
      once disagreed about what a record is, and a stats page with its own
      private tally would have been a seventh. 34 new tests on the cuts alone.
      **Deliberately no CLV cut** — the owner picked the three descriptive cuts,
      and closing-line value already has a home on `/ledger` (the tile and the
      tail/fade audit). A second place for the same number is a second place for
      it to be wrong.
      **`favouriteOrDog` refuses to answer rather than guess**: spreads read the
      stored home-perspective line through the same conversion `lineForSide`
      does, moneylines read the price because they have no spread, and a total
      returns null because a total has no favourite. Every cut returns null for
      rows it cannot classify and the page drops them, with a line under each
      table saying how many of the settled bets it actually covered — so a cut
      that skips half your ledger says so instead of quietly rebasing.
      `BET_TYPES`/`TEAM_SIDED`/`TOTAL_SIDED` moved from `BetForm`'s privates
      into `db-types.ts` beside `CONFIDENCE_TIERS`, so the form and the stats
      page read one vocabulary.
      **Seen rendered at 375 px** (signed-out state) — and it needed it: the
      first shell nested `AppNav` inside `<main>` and omitted `w-full`, which
      made the page 768 px wide and scroll sideways. Measured, not eyeballed:
      `scrollWidth` 768 against a 375 viewport, now 375, matching `/ledger` and
      `/`. **Not seen with data** — that needs a signed-in user with graded
      bets, and the database holds two bets total. The populated tables are
      unrendered and say so here rather than being claimed. · done
- [ ] **G10-v1** Copy-digest ShareButton: Thursday (frozen slate / edges / "N
      haven't picked") + Sunday (results / movers / CLV) — best paired with the
      group board's real first Saturday · S–M
- [ ] **UX-14** Groups first-run pointer on the slate — pairs with G10, needs a
      live active-group cookie flow to test · S

- [x] **SHARE-9** The card title is possessive — `<display_name>’s Bets`, owner
      request 2026-08-14. Typographic apostrophe, not the ASCII one; all four
      committed fonts carry U+2019, which was already established when
      `sanitizeForCard` was written. A name ending in "s" still takes `’s`.
      The signed-out fallback stays "My Bets" rather than "My’s Bets".
      Rendering it turned up the part that was not obvious: the longer title
      **wrapped to two lines**, and the header is not a fixed-height block, so
      `HEAD_H` — which the whole row budget is computed from — quietly became
      wrong and a full slip could have pushed the footer off. `titleFontSize`
      scales the title to stay on one line. Its width budget is **860px, not the
      968px content width**, because the S stamp sits in the same row and a
      `nowrap` title runs *under* it rather than shrinking; the first advance
      estimate (0.62em) was also low and was corrected to 0.66 off the render.

**SHARE-8 — fixed 2026-08-14, from the first real card the owner shared.**
Four defects, none of which any test or synthetic render had caught, because
every one of them needed production data or a real bet count:
- [x] **Logos never drew.** The SSRF allowlist was `.espncdn.com` only, so all
      **264 CFB teams** fell to the monogram — the failure is invisible by
      design, so it read as deliberate. `teams.logo_url` is
      `cdn.collegefootballdata.com` for college and `a.espncdn.com` for the 32
      NFL teams; both https, both counted in production rather than inferred.
      The mistake was reading `demo-data.ts` — the one file that builds an
      espncdn URL — and assuming the ingest matched. Pinned by
      `share-card-assets.test.ts`, including domain-boundary impostors.
- [x] **Two bets rendered at twelve-bet sizes**, leaving two thin lines above
      900px of nothing. Row height, crest, and every type size now scale with
      the row count (`cardMetrics`), and a slip of three or fewer draws its rows
      as **panels** — the hero's own material language, so nothing new is
      invented. A full twelve-row card still reproduces the original numbers
      exactly, and that is pinned by a test.
- [x] **Paired crests overlapped into the text.** The overlap suited artwork
      with transparent padding; CFBD's logos fill their square, so UNC sat half
      behind TCU. Side by side with a gap now, and the slot is `2.14 ×` the
      crest — the hero carried the old width too, which put Georgia's mark on
      the matchup line.
- [x] **Twelve bets with a hero did not fit at all** — found by a test written
      during the fix, not by the card. 325px of hero plus tier headings leaves
      665px for eleven rows. The model now trims to what fits at a legible
      minimum and reports the rest through the existing `+N more`, rather than
      shrinking until it technically fits. An exhaustive test walks 1–12 bets ×
      3 tier spreads and asserts both that the rows fit **and** that nothing is
      silently lost.

**Share image** — owner request 2026-08-14, pulled forward. A second share
option beside the existing text share: a 1080×1350 card of a user's bets,
sorted by confidence tier then kickoff, titled `<display_name> Bets`, shareable
from the bet slip, the ledger and groups. This is the product's marketing
piece, so it colours from `BRAND` (§31, and `src/lib/brand.ts`'s docblock) and
not from the app's charcoal tokens. **No audit raised this** — there is no
prior ID, and nothing image-related appears in the rejected-experiments table.
The nearest neighbour is `G10-v1` above, which stays text.
Decisions taken with the owner, recorded so they are not relitigated: the tier
is stored on the bet, not chosen at share time; a *lean* is the bottom rung of
one ladder, not a separate unstaked object; the tier is editable until kickoff
and frozen after; pick'em picks get no tier; the group variant shares the
viewer's own bets, not the whole sheet.
- [x] **SHARE-1** Design directions at 1080×1350 in `public/design/`
      (`share-card-a|b|c.html`), per DESIGN.md exploration mode. Built
      flexbox-only with no grid and no `gap`, because the winner has to survive
      being ported into a `next/og` ImageResponse and satori renders a narrower
      CSS subset than a browser. Rendered and checked at full size, including
      the two hard cases — Miami (OH) at Western Michigan, and a futures bet
      with no game, no logos and no kickoff. **Done 2026-08-14. Owner chose a
      hybrid, `share-card-d.html` "The Sheet"** — B's row engine and its aligned
      Plex Mono column, A's tier headings printed in full but only on a tier
      *change*, and C's hero made conditional: the panel appears iff exactly one
      bet sits alone at the highest tier, so it can never promote an arbitrary
      row. All four hero states are rendered in that file, and rendering them is
      what earned its keep — three separate layout bugs were only visible at
      full size: A overflowed the frame by ~275px and clipped two bets and its
      footer, B's stub stretched and left a 200px hole, and D's single-bet hero
      ballooned into an empty green slab. The last two are one problem — a fixed
      1350px canvas holding a variable-length list — and are fixed by one
      self-scaling `filler` that collapses to nothing on a dense card and
      carries the S at 6% opacity on a sparse one.
      **One correction to the approved plan, on the record:** the plan had a
      single-bet card return no hero. That contradicted the rule it sat beside
      (a lone bet *is* alone at the highest tier) and rendered as one thin row
      on an empty card. The special case is gone; the rule is now one sentence
      with no exceptions. · S
- [x] **SHARE-2** Done 2026-08-14, `0045_bet_confidence.sql`, **applied
      2026-08-14 ~05:03 UTC**. 13 existing bets backfilled to `'bet'`.
      **Verified against production, not just against the test cluster.** Two
      probes, each inside a block that raises at the end so the whole thing
      rolls back — checked afterwards, and the table was untouched: 13 rows, no
      probe rows, no tier changed, max units still 1.00.
      The freeze: bet 12, whose game kicked at 00:00 UTC, refused the retag with
      the trigger's own message and still refused a units edit. The allow path
      needed a temporary row, because every one of the 13 live bets is either
      voided or already kicked off — an explicit tier survived the insert
      sanitizer (`lean`), a pre-kickoff retag landed (`century`), a retag
      carrying `units = 999` moved the tier to `year` and **left units at
      1.00**, and a tier outside the ladder was refused.
      `get_advisors` reports nothing new; every lint on the project predates
      this change.
      `bets.confidence text not null default 'bet'` with a six-value check, so
      existing rows land on the neutral rung and nothing downstream branches on
      a null tier. `enforce_bet_void_only()` gains exactly one transition,
      written in the same shape as the one already there — decide what may
      change, rebuild the row from `OLD`, re-apply only that — so a retag
      carrying a stake edit drops the stake edit, exactly as a void carrying one
      already does.
      **Kickoff, not grading, is the boundary**, and that is the whole design:
      a tier frozen at insert makes a typo permanent, while a tier that moves
      after kickoff destroys the only reason to store it — "how do my Bet of the
      Day picks actually do?" is answerable only if the tier was set before
      anyone knew. Futures have no kickoff and freeze at grading instead, which
      the existing `old.result is not null` guard already covers; a game whose
      `start_ts` is still null has not kicked off either, so TBD stays editable.
      The `"void own bets"` policy was **not** renamed despite now carrying the
      retag — that would break the trail back to `06:SEC-03`, so the drift is
      recorded in a `comment on policy` instead.
      Types in `db-types.ts`: `CONFIDENCE_TIERS` (ordered, and the order is
      load-bearing — the card sorts on the index, so append but never rearrange)
      and `CONFIDENCE_TIER_LABELS`, mirroring `REASON_TAGS`.
      **Verified: 174 SQL assertions pass, 0 fail**, including 11 new ones —
      default rung, explicit tier surviving the insert sanitizer, a tier outside
      the ladder refused, retag pre-kickoff, retag discarding a smuggled stake
      edit, retag post-kickoff refused, TBD kickoff allowed, futures allowed,
      another user's bet refused, a graded bet refused, and the original void
      path still working. `lint`, `tsc --noEmit` and 726 vitest tests clean.
      **Caveat on how it was run:** `npm run db:test` cannot complete in this
      container — migrations 0043/0044 `create extension pg_cron`, which is not
      installed here, and it fails before reaching any suite. That is
      pre-existing and unrelated to bets. The suites were run against the same
      throwaway Postgres 16 cluster with those two migrations excluded. **0043
      and 0044 have therefore never been exercised by `db:test` in this
      environment** — worth knowing before trusting a green run. · M
- [x] **SHARE-3** Done 2026-08-14. `src/lib/share-card.ts` — pure, no React, no
      I/O, pinned by 27 tests in `share-card.test.ts`, exactly as
      `share-text.ts` is. `sortForCard` (tier desc, then kickoff asc, unscheduled
      to the bottom **of its own tier** rather than of the card, ties keeping
      input order), `heroBet`, `groupByTier`, `tierHeadline`, `capForCard`,
      `formatUnits`/`formatOdds`.
      Three decisions worth not rediscovering later. **`capForCard` sorts before
      it cuts** — the other order would drop by placement time and could bin the
      Bet of the Year to keep a lean. **The `slate` tier groups by broadcast
      window, not just by tier** — two slate bets in different windows are
      genuinely different sections ("Bet of the Afternoon Slate" vs "…Primetime
      Slate"), and kickoff order already clusters them so nothing fragments.
      **The superlatives stay singular over several rows** because they are
      titles, not categories; only `bet` and `lean` pluralise.
      `formatUnits` always prints one decimal — `2u` over `1.5u` puts the
      decimal points out of register and undoes the only reason this is an
      image rather than text. `formatOdds` uses U+2212; **satori draws tofu
      rather than falling back**, so SHARE-5 has to confirm that glyph on the
      subset that actually ships, not on the family. · M
- [x] **SHARE-4** Done 2026-08-14. `SlipSelection` now carries `away`/`home`
      (abbr, logo, colour) and `tier`, filled at the two construction sites that
      already hold the `GameView` — `GameCard`'s `sel()` and `SheetLine`'s
      `selectionFor()`. `logSlipBets` validates the tier against
      `CONFIDENCE_TIERS` before the insert rather than letting the check
      constraint reject the batch, so one bad tier names itself instead of
      failing the whole slip. A `setTier` action on the store; retagging on the
      slip is a plain edit because 0045's freeze only governs a logged bet.
      **A tail inherits the number, not the conviction** — how strongly someone
      else liked it is their read, so a tailed selection starts at the neutral
      rung.
      **`league` deliberately not added to `SlipSelection`.** `GameView` carries
      no `sport`, and `slate.ts` says league is "derived from the season id,
      never guessed" — so the card builder derives it once via the existing
      `sportOfSeasonId()`. That is exactly as correct as the existing logging,
      which already writes a whole slip under one season. · S
- [x] **SHARE-5** Done 2026-08-14. `POST /api/share-card` — `ImageResponse`,
      node runtime, session-gated, zod-validated with bounded string lengths
      (the layout is fixed, so a 400-character "pick" does not scroll, it wraps
      until the card is unreadable). POST because the bet slip shares selections
      that do not exist in the database yet.
      `npm run brand` now also writes the four TTFs to `public/fonts/` and they
      are committed, so no request fetches a font. `card.tsx` is presentation
      only; `buildCardModel()` in `share-card.ts` makes every decision, which is
      what lets the hero states be tested without rendering a PNG.
      **Three things only rendering could have caught**, all fixed: a bet with
      no teams drew an **empty coloured circle** (the monogram has no abbr to
      set — it takes the S now); the lint rule against JSX in a try/catch was
      right and load-bearing, because `ImageResponse` renders lazily as its
      stream is consumed, so the guard caught nothing and only looked like it
      did; and the four fonts do **not** carry the ʻokina, so Hawaiʻi would have
      set a tofu box — `sanitizeForCard` swaps it. U+2212 *is* covered, which
      retires the flag SHARE-3 raised.
      **SSRF, worth naming:** the payload is client-supplied and satori will
      fetch whatever URL it is handed, from inside the deployment — and because
      the response is an image, a probe of an internal address fails silently
      and looks like a broken logo. Logos are therefore resolved ahead of render
      against an ESPN-CDN allowlist, with a timeout and a size cap. A test
      asserts `169.254.169.254` is never reached. · M–L
- [x] **SHARE-6** Done 2026-08-14. `shareImage()` (Web Share Level 2, download
      fallback), `ShareImageButton`, `ConfidencePicker`, `RetagBetButton`, and
      the payload builders in `share-card-build.ts`.
      Image share sits **beside** the text share — the slip footer, the
      post-log toast, the ledger header and the betting-group home. The text
      share is untouched. The tier is set in the slip (one row each), in
      `BetForm`, and retagged from the ledger's new Confidence column.
      Notes. `shareImage` passes **only `files`** — `share-sheet.ts` documents
      that adding `url` makes iOS append a link that pushes the content off the
      message preview, and a caption does the same thing to an image. It feature-
      tests with `canShare({files})` rather than `"share" in navigator`, because
      plenty of browsers have Web Share and refuse files. There is **no
      clipboard fallback**: image-to-clipboard is patchy and, where it works,
      hands the user something they then have to find a place to paste. A
      download is the honest second choice.
      The slip's Log button moved to its own full-width row beneath the two
      share buttons — lowest and widest is the thumb-zone rule, and it was
      sharing a row with three other controls.
      `RetagBetButton` deliberately does **not** decide whether an edit is
      allowed. It renders the picker when the row looks live and surfaces the
      trigger's own refusal when the browser's clock and Postgres's disagree,
      so the UI cannot drift out of step with 0045. · M
- [x] **SHARE-7** Done 2026-08-14, landed with SHARE-5. **The first test in the
      repo to exercise a route** (§23 #42 is now partially closed — one route,
      not the gap in general). 12 assertions: 401 unauthenticated, 400 on an
      empty bet list / a tier outside the ladder / a body that is not JSON, and
      then real PNG bytes for all four hero states, a card at the 12-bet cap,
      the longest matchup the product can build, a logo-less future, a name
      carrying the ʻokina, and the SSRF allowlist.
      It checks the PNG magic number and a floor on byte length rather than just
      the status, because a zero-byte or HTML response sails past a 200 check —
      and an empty canvas is exactly what satori produces when it renders but
      finds nothing to draw. · S

- [ ] **F10** "Biggest line move" slate sort — needs real movement data · S
- [ ] **F13** Returning-production % on team pages — lights up when data lands · S
- [ ] **UX-08 — four of seven done 2026-08-13; three need a layout decision.**
      The row listed five targets and there were **seven**: the two it missed
      are the bet-chip void `X` on a game card (`GameCard.tsx:922-937`, ~15px)
      and the BetSlip toast dismiss (`BetSlip.tsx:120-126`, ~21px).
      **Fixed:** the void link (`VoidBetButton`, a bare ~14px text line, now
      `min-h-11` with `-mx-2` so the target grows without widening its row), the
      BetSlip remove `X` and toast dismiss (both `min-h-11 min-w-11`), the units
      input (`h-7` → `h-11`), and the toast's Share button, which was `min-h-9`
      — 36px, short of the rule and not on anyone's list.
      **Still open, and not a class tweak:** the star, the pin and the bet-chip
      `X` all sit inside `.trow` rows about 30px tall, stacked two to a card. A
      44px target centred on a 13px glyph would overlap its sibling vertically,
      and overlapping targets mis-fire worse than small ones do. The fix is a
      taller row, which is a layout change that has to be seen on a device
      rather than reasoned about — pair it with the Aug 21 real-device pass.
      **Measured 2026-08-13** on a 375px viewport with the slip seeded: remove
      44×44, units input 48×44, and `error.tsx`'s "Try again" 44×44. · S
- [x] **UX-22** Fixed 2026-08-13. `PickerChip` tested only `win` and `loss`, so
      `push` **and `void`** fell through both branches and rendered exactly like
      an ungraded pick — a sighted member could not tell a push from a game
      nobody had graded yet, with only the `sr-only` string carrying it. Now a
      map covering all four results, per `chips.tsx:76`'s house rule ("icon +
      text, never color alone"): `Minus` + `text-push` for a push, and `Minus` +
      `text-dim` for a void, which is not the same event — a canceled game
      returns the stake and settles nothing. That is the distinction P1-1(b)
      already fixed in words on the home hub, where a void read "Push".
      No new tokens. **Not seen rendered** — the page needs a live Supabase.
- [x] **Error surfacing — fixed 2026-08-13, and my first measurement of it was
      wrong.** The claim was that a build pointed at a non-resolving database
      still served 200 on every route. **That experiment was invalid**: Next
      inlines `NEXT_PUBLIC_*` at build time, *including in server components*,
      so overriding the URL at `next start` did nothing and the server was
      talking to the live project the whole time. Verified by finding the real
      project ref baked into `.next/server` chunks.
      **The defect was real anyway, and is now measured properly** — rebuilt
      with the bad URL baked in, so the client genuinely could not resolve it:
      `/standings`, `/ratings`, `/receipts`, `/recap`, `/slate`, `/rankings`,
      `/teams`, `/ledger` **all rendered as an empty season, silently**, on
      `main`. After the fix, all eight render the error boundary.
      The cause was `const { data } = await supabase…` dropping `error` at
      every call site. New `src/lib/db-result.ts` — `required()` / `requiredOne()`
      — throws on a failed read and never on an empty one, because empty is a
      real state here (`/ratings` before the first preseason load). Applied to
      the rows each page **is**, not to enrichment: a missing dome flag or poll
      rank still degrades quietly rather than blanking a slate. 8 tests.
      Fixing this also corrected an unsound `as TeamRow[]` on `/recap`, where
      the query selects four columns and the cast claimed nine.

- [ ] **UX-06 (residue)** Sub-4.5 tokens: light `chalk/50–55` table headers,
      dark `/35–/45` decorative labels, edge-on-card — needs a rendered pass · S–M
      **Measured 2026-08-19, and all three suspects are confirmed** — plus two
      the row did not name. `src/lib/contrast.ts` computes WCAG ratios from
      `globals.css` itself rather than from a second copy of the palette, and
      `contrast.test.ts` pins them, so this is settled every time someone edits
      a token rather than once.
      On the card face (which is `--glass-surface` over the page, **not**
      `--surface` — in dark mode #201a14, not #241d16):

      | step | dark | light |
      |---|---|---|
      | `/35` | 2.95 | 2.20 |
      | `/40` | 3.45 | 2.51 |
      | `/45` | 4.01 | 2.88 |
      | `/50` | **4.64** | 3.34 |
      | `/55` | 5.33 | 3.89 |
      | `/60` | 6.10 | **4.56** |

      **Light mode is legible from `/60` up; dark from `/50`.** Below that,
      164 className strings in light mode and 112 in dark are under AA — and
      the 3:1 large-text exemption does not apply to any of them, because the
      usages are 9–14px (`text-[10px]`, `text-[11px]`, `text-xs`, `text-sm`).
      **Not swept, deliberately.** Bumping every failing step to the nearest
      passing one collapses `/25`→`/55` into a single value in light mode and
      erases the hierarchy the ladder exists to create. The real fix is named
      semantic steps whose VALUE differs per theme so each holds its contrast —
      a token change plus ~164 call sites, which under DESIGN.md means one
      screen converted and approved before anything propagates. Not a thing to
      start ten days from Week 0. · **decision**
- [ ] **UX-06b — `--accent` fails AA as body text in light mode.** Found
      2026-08-19 by the same pass; UX-06 never named it. `#a97b0c` on the light
      card face is **3.77:1** — fine as a focus ring or control border (SC
      1.4.11 asks 3:1) and **not** fine on the 11px text it carries in **277**
      className strings. Dark mode is 9.46 and clean, which is why it went
      unnoticed.
      A decision rather than an edit: `--accent` is a brand colour and
      `docs/BRAND.md` owns it, so darkening it for light mode is BRAND.md's call
      and not this file's. Pinned in `contrast.test.ts` as a finding, asserted in
      both directions so it fails if someone changes the colour without
      revisiting the row. · **decision**
      **More visible since 2026-08-19, and pointing the wrong way.** The slate's
      rank pip moved in front of the team name at 13px semibold (owner call,
      `docs/CHANGELOG.md`), and it is accent when a poll ranked the team and dim
      when the rank is only the model's. `--dim` clears AA in both themes and
      `--accent` does not in light, and 13px semibold is not "large text" (that
      bar is 18.66px bold), so **a poll-ranked team now reads less legibly in
      daylight than a model-ranked one** — the inverse of the hierarchy the
      accent exists to express. The change did not create this and swapping one
      surface off the accent rule would fragment a convention spanning 277
      className strings; it is recorded here because it raises what the decision
      costs.
- [x] **UX-21** Ledger "today" keyed to CT for non-CT bettors. Fixed
      2026-08-14 with UX-25, because they are one concern: the ledger now reads
      the viewer's stored zone. The bug it closes is narrow and real — a bet
      placed 10pm Pacific falls on the next Central day, so a Pacific reader
      opening the app after a late West Coast game saw an empty "today" and a
      day record that had already rolled over. Four sites: the day label, the
      `dayKey` the share card groups on, and the bet form's kickoff labels.
      `DEFAULT_TZ` no longer appears in the file.
- [x] **UX-24** Fixed 2026-08-13, and it was **three call sites, not one** —
      the week page plus both render sites on `/game` (`game/[id]/page.tsx:81`,
      rendered at `:399` and `:453`). The bug is home-side only: `fmtSpread`
      tests `spread === 0` to print "PK", so a string `"0"` prints a bare `0`,
      while the away side survives by accident because `lineForSide` negates it
      and `-"0"` is numeric `-0`. Coerced inside `pickSideLabel` rather than at
      the three edges — it is the single point every label already funnels
      through, and the next caller gets it for free. 1 test, both sides plus a
      stringly-typed total. See 05:N12 for the same question settled for the
      arithmetic path.
- [x] **UX-25** `profiles.timezone` surfaced on `/me` and used server-side.
      Done 2026-08-14. A select on `/me` that submits on change, plus
      `updateTimezone`; 0013 already granted UPDATE on the column, so no
      migration.
      **Server-side rather than sniffed from the browser**, which is the whole
      point: kickoff labels and the ledger's "today" are rendered on the server,
      and a client-side guess cannot reach them without a round trip the page
      does not otherwise need.
      **A curated list, not `Intl.supportedValuesOf("timeZone")`** — ~400
      entries is a worse control on a phone and ships the whole table for a
      setting most people never open. Seven zones, including Hawaii and Alaska
      because the product has games in both (Stanford at Hawai'i is on the Week
      0 board) and Arizona separately because it does not observe DST.
      **The list is the validation.** `updateTimezone` refuses anything not in
      it, so an arbitrary string cannot reach `Intl.DateTimeFormat` and turn a
      preference into a self-inflicted outage on every page that prints a
      kickoff. `tzOf` falls back to Central for the null case, which is every
      existing reader.
      **Not seen rendered** — `/me` redirects signed-out and there is no signed-in
      session available here. The control is a `select` in the existing card and
      `input` token, so it inherits the house form styling rather than
      introducing any.
- [x] **UX-27** Fixed 2026-08-13. `error.tsx` now renders `<AppNav />` like
      `not-found.tsx` and `loading.tsx` do — nav is not in the root layout
      (`layout.tsx:74-104`), every page mounts its own, and a boundary that
      skipped it left the reader on a dead end with no way out but the back
      button. It also gained `id="main"`, because `AppNav` renders a skip link
      to `#main` and would otherwise have arrived pointing at nothing. Both
      recovery buttons (`error.tsx`, `not-found.tsx`) went to `min-h-11`; both
      were ~36px. **Rendered:** the boundary shows top lockup and bottom nav,
      and "Try again" measures 44×44.
      **Checked while in there and *not* a bug:** `error.tsx` destructures
      `retry`, and Next's older contract passed `reset`. `retry` is correct
      here — both props exist in 16.3.0, `retry()` re-fetches and re-renders
      while `reset()` only clears the error state, and `retry` became stable in
      exactly this version (`next/dist/docs/.../error.md`, Version History).
      Reading the installed docs rather than the remembered API is what
      `AGENTS.md` asks for, and it was the difference between a fix and a
      regression.
- [x] **UX-28 — reopened 2026-08-13, closed 2026-08-21 as not a defect.** The
      change shipped (`min-w-0` on the team cell's flex parent, plus a `title`)
      and it is correct defensively, but **it fixes nothing measurable today**,
      so the box goes back. Measured against the live database: no school name
      clips at 375px (`scrollWidth == clientWidth` on all 138), none at 320px,
      the document never scrolls sideways, and the column widths are identical
      with and without `min-w-0` — `[172, 43, 64, 66]` both ways — including a
      forced worst case of the longest FBS name ("Florida International")
      beside full end-of-season records.
      It was briefly ticked as done on 08-13. That was wrong: shipping a
      defensive change is not the same as fixing a defect, and this file's
      whole contract is that a checked box means the thing is fixed. Either the
      audit's 375px observation predates a layout change, or it was reasoned
      from the markup rather than measured — the same failure mode that
      produced the nine rows in §8.
      **What would settle it:** the Aug 21 real-device pass. If nobody can make
      a name truncate on a real phone, close it as "not a defect" rather than
      as done. · S
      **Settled 2026-08-21 — not a defect.** The pass ran on device and nothing
      truncated, which is what the measurements already said. Closed on the
      evidence rather than ticked as fixed, exactly as this row asked.
- [x] **UX-31 / §23 #19** Week changes via `pushState` so Back traverses weeks.
      Done 2026-08-14. The old blanket `replaceState` was sound about filters —
      a query typed character by character would fill the history stack with
      garbage — and wrong about the week, which is a navigation. From week 3,
      Back left the slate entirely.
      Split by what changed: week or season type pushes, every other key
      replaces. A `popstate` handler restores the week from the URL and
      refetches, because without it Back would move the address bar and leave
      the grid where it was, which is worse than the old behaviour.
      **Verified in a browser, and it needed two rounds.** First attempt got
      the URLs right and the history depth one short: `lastNavRef` started null,
      so the first change of a fresh visit took the replace branch and
      overwrote the entry for the week you arrived on — Back from week 2 went to
      `about:blank`. Seeded with the loaded week instead.
      Measured on the real page rather than reasoned about: `/slate` (11 cards)
      → week 1 (94) → week 2 (89) → **Back** → `?week=1` with **94 cards and
      the selector reading 1** → Back → `/slate`, 11 cards, selector 0 →
      Forward → `?week=1`. The card counts are the point: they prove the grid
      moved, not just the URL.
- [x] **05:N12** Pinned 2026-08-13. The module's types said `number` while its
      implementation defended against strings (`num()`, and a test asserting
      `numeric` columns "arrive as strings"), and `audit/05` §29 had already
      verified live that they **do not** — PostgREST answers `-3.0` unquoted.
      The real defect was that the callers never agreed: `ledger/page.tsx`
      passes `payout_units` straight off the row and `Number()`s `units` in the
      next expression, so one line assumed the premise and its neighbour
      assumed the opposite.
      Settled toward the version that cannot break: `records.ts` is the
      arithmetic boundary, it coerces once in `num()`, and a `Numeric =
      number | string` type now says so. The alternative — delete `num()` and
      trust the types — means auditing every call site to add a `Number()`, and
      missing one turns `units` into string concatenation silently. Test kept,
      with its false premise replaced by the actual reason.
- [ ] **G7/G8/G11** Crew disagreement roll-up; fade-the-crew; pick nudge — need
      a *sample* of graded picks before they say anything true; pre-register n
      before building
- [x] **F3 — the news producer, shipped 2026-08-25 without the LLM.** The
      spec assumed Claude-with-web-search was the only way to *find* the news;
      probing ESPN's unauthenticated site API on Aug 25 showed the team-scoped
      news feed already carries it (the day's live test case: "Sources: Alabama
      names Keelon Russell QB1 for opener vs. ECU", team-tagged, free). And
      CFBD team ids **are** ESPN team ids — verified against every
      seed-fixture team plus live article tags — so there is no name-mapping
      layer at all; `parseTeamNews` refuses articles that don't tag the
      requested team, which turns any id drift into visible zero-row teams
      instead of silently stored wrong news. Daily `team-news` job
      (`scripts/lib/team-news.ts`, 11:30 UTC), scoped exactly as the spec
      scoped the LLM scan — teams playing in the next 7 days, not all 136 —
      storing to `team_news` (migration 0079), rendered pregame on the game
      page and fresh-only on team pages (`src/lib/team-news.ts`, tested on
      verbatim feed fixtures). $0/season against the ~$20 budgeted.
- [x] **F3b — pregame notes, shipped 2026-08-25; LLM for one dispatch, then
      deterministic by owner call ("I don't want to have to use api credits
      for this").** The LLM version below shipped, ran once, and wrote
      nothing — the `ANTHROPIC_API_KEY` secret does not exist in the repo,
      which the dispatch log finally proved (and which means questions/
      verdicts/drop have been green no-ops all season). The replacement costs
      nothing and covers both motivating cases exactly: an availability/
      roster/coaching note IS a stored headline that matches a rule (nothing
      generated, so nothing can be hallucinated — the TTU-QB-banned case),
      and a market note is poll-vs-model dissent arithmetic printed with the
      churn/coaching components as the cause (the Utah case; same math shape
      as the Drop's `dissents`). `scripts/lib/notes.ts` (`rules-v1`, tested,
      thresholds named), run as a plain `notes` run-job task — so it gets a
      `job_runs` row, which the LLM path never did. What the rules can't do
      that the LLM could: synthesize across headlines or catch an event no
      pattern names; the repair channel is adding a rule, and the LLM path
      stays one `git revert` away if reading ever justifies the spend.
      *(The original entry, kept as what was true for a few hours:)*
      **the classify layer, shipped 2026-08-25 as pregame notes.**
      Reading the raw F3 feed stopped scaling the same day it shipped: the
      owner's read of the Week 0 board was that per-team headline lists miss
      the point, which is *per-game* relevance — the projected QB who is
      suddenly gone, the exodus a poll rank hasn't priced. So the cheap
      batch-classification call this row already priced is now
      `scripts/generate-notes.ts` (daily `notes` task, 11:45 UTC, 15 min
      behind the pull it reads): per window game the LLM gets ONLY our stored
      headlines and the model's own stored numbers (rating + model rank vs
      poll rank, churn/coaching components, frozen line, market consensus —
      assembled by `scripts/lib/notes.ts`, tested) and returns 0–3 typed
      notes, zero the instructed normal. `game_notes` (migration 0080),
      rendered above the headlines on the game page. No web search —
      discovery stays free; input is ~1–2KB of our own text per game, at the
      SPEC's editorial-layer model. What stays deliberately manual: turning a
      note into a rating adjustment — the admin owns the number, per the
      model gate, and the SPEC §4 one-tap-confirm flow remains unbuilt with
      no evidence yet that reading the notes doesn't suffice. Structured CFB
      injury data still does not exist to load (ESPN answers `count: 0` for
      CFB, 75 for an NFL team — no league-mandated report), which is why this
      is classification of headlines rather than ingestion of statuses.
- [ ] **F4/F5/F6** Rooting guide; playoff race tracker; homepage-by-day · M each
- [ ] **F9** Ratings sparklines — needs weekly rating history
- [x] **F11 — §5.1 soft-market taxonomy on `/edges`, shipped 2026-08-17.**
      Renders as an editorial section with the honest framing (softness is a
      structural claim about the market, profit is not claimed, CLV is the
      only verification — §11.1), and the two tags the data can actually
      derive — G5-vs-G5 and Tue/Wed weekday (`src/lib/soft-markets.ts`,
      tested) — mark flagged rows. Backup-QB and derivative items stay words
      by design: nothing in the database knows a depth chart. The page now
      also leads with the 4+-vs-opener bucket (03:M-5's residual, 51.8% /
      +0.27), and deliberately gives no other bucket a heading — the splits
      that looked bettable were hunted and were noise ("beware the bucket
      that clears").
- [ ] **F12** Preseason team pages freeze at Week-1 kickoff · M
- [x] **F16 — systems on slate cards. The component existed; the gate was the
      bug.** Fixed 2026-08-15, and the row's framing ("the game page has it")
      was slightly off: `SystemsRow` has been in `GameCard.tsx` for some time,
      rendering SP+/FPI/Elo home-relative in the market's convention. It sat
      **inside** the `(p || liveProb !== null)` block, so it drew only once the
      model had a prediction or the game was live.
      `predictions` is empty until the Thursday freeze. So for the whole week
      before every slate — the days people actually use to form an opinion — the
      spec's "all four systems side by side on every game card" showed none of
      them. Moved out of that block: the systems have their own sync (0016) and
      no reason to wait on ours.
      **Verified rendered** on a CFB card with no prediction: `SP+ -5.9
      FPI -1.5` under the market lines, no layout shift, no overflow.
      *(Elo is absent because only **two** systems are currently synced, not
      three — a data state, not a render bug. `sync-systems` last reported
      `unmatched: ["nationalAverages"]`. Worth a look before Week 0 if Elo is
      meant to be there; it is not tracked here because nothing in this row
      broke it.)*
- [ ] **F-§3 / F-§6** Team-page LLM depth; tale of the tape · L / needs season stats
- [ ] **G13 / F18 / §23 #36 residue** Season archive + `SEASON` rollover · offseason

**NFL** — owner request 2026-08-13 ("NFL scores and lines as bets people can
make"; BRAND.md §17 has required the identity carry both leagues since v1.0).
Built on `claude/nfl-scores-lines-l4bhio`; the design and its evidence are in
`docs/CHANGELOG.md` (Aug 13, "The NFL, as a second seasons row").

**Where the NFL stands against CFB, minus the model** — audited against the live
database 2026-08-14, because "we added the NFL" and "the NFL works" are different
claims and only the first had evidence. League isolation is the part that came
out cleanest: `fetchCurrentSeasonWeek` takes a `sport` and filters on it, so the
two `is_current` season rows never collide; NFL teams carry
`classification = 'nfl'`, so `/standings`' `classification = 'fbs'` filter
excludes them without needing to know the NFL exists. Neither was luck — both
are `src/lib/league.ts`'s offset scheme doing its job.

| Capability | CFB | NFL | |
|---|---|---|---|
| Schedule ingest | `sync-games`, CFBD, 09:00 daily | `nfl-sync-games`, ESPN, chained onto the same cron | ✅ 321 games |
| Team reference | `sync-reference` | `nfl-sync-reference` (dispatch-only) | ✅ 32/32 complete |
| Venues + weather | ✅ | ❌ zero rows | NFL-25 / NFL-6 |
| Lines, display refresh | `refresh-lines` 12:00/22:00 | chained onto it | ✅ |
| Lines, close pass | 5 crons | 3 crons, with holes | ⚠️ NFL-23 |
| True opening line | first-snapshot proxy | the book's own `open.line` | 🟢 NFL is better |
| Live scores | CFBD via the Actions loop | 0044 edge function, 10s from Postgres | 🟢 NFL is better |
| Down/distance + last play | ❌ | ✅ | NFL only |
| Scoring timeline | `cfb-scoring` | `nfl-scoring` | ⚠️ neither observed |
| Grading + CLV | Sunday + `GRADE-1` live | Mon/Tue/Fri + `GRADE-1` live | ✅ `nfl-grade` graded 2 bets |
| Bets / ledger / slate / home | ✅ | ✅ sport-aware | ✅ |
| Pick'em boards | ✅ | regular season only | deliberate |
| Model, receipts, edges, ratings, rankings | ✅ | ❌ | by design |
| Recap, standings | ✅ | ❌ | see below |
| Watchdog | 5 jobs | none | ⚠️ NFL-22 |
| Push | league-agnostic | league-agnostic | ⚠️ inert everywhere, PUSH-11 |
| Demo data | ✅ | ❌ | NFL-6 |

- [ ] **NFL-26 — decision owed: do `/recap` and `/standings` ever carry the
      NFL?** Both are CFB-only today and neither was a decision — `/recap` reads
      the CFB season pointer and `/standings` filters `classification = 'fbs'`,
      so the NFL falls out of both without anyone choosing it. The division data
      to do standings properly is already there (`teams.conference` holds
      "AFC West" and friends, which is what makes the slate's conference filter
      and the groups' conference mode work). Recording it as a question rather
      than queueing a build: "the NFL is scores, lines and bets, not a second
      league to follow" is a perfectly good answer and costs nothing. · owner
- [x] **NFL-1** The whole build: `src/lib/espn.ts` + fixture-pinned odds
      parsing, migration 0042 (sport columns, one-current-per-sport,
      `groups.leagues`), the three ingest CLIs + cron wiring, `?sport=` slate
      with the CFB | NFL toggle and NFL kick windows, cross-league ledger /
      bets / home, `gradeSeasonFinals` + `nfl-grade`, `applyScoreboard` +
      dual-league scoreboard loop, group league scope + per-league splits,
      ticker with league tag. Model, freeze pricing and ratings replay
      untouched. 683 tests, 163 DB assertions, dry-runs against the live feed.
- [x] **NFL-2** Go live, in order: deploy the code, apply 0042, then bootstrap.
      **Done 2026-08-13, in the load-bearing order.** PR #62 squash-merged
      (CI green) → production READY on `0ca8f49` (Vercel
      `dpl_E1zhnFhzt2tQq1bdx6rNTF6a3CEz`) → migration `nfl` applied (41st;
      verified: 3 sport columns, `seasons_one_current_per_sport`, `groups.leagues`
      default `{cfb}`, RPC present) → data loaded. One deviation from the plan:
      the GitHub App could not dispatch workflows (403 on
      `workflow_dispatch`), so the three bootstrap jobs ran as direct writes
      through the Supabase integration using rows generated by the repo's own
      ingest modules (`espn.ts` + `scripts/lib/nfl.ts`) against the live feed —
      collision check first (0 event ids stored as CFB), then the 102026
      seasons row + 32 teams, 272 regular-season games across 18 weeks
      (TBD-time week 17/18 games carried `start_time_tbd`), 16 week-1
      DraftKings snapshots with true openers, `source='espn'`. Not metered
      into `api_call_log` (no service key in-session); the daily 09:00 UTC
      sync-games chain takes over from here and meters normally. Verified
      live: `/slate?sport=nfl` 200 with week 1, lines (SEA −3.5 checked
      against the book), divisions, NFL kick windows; `/api/slate?sport=nfl`
      returns sport nfl / season 102026 / 16 games / `prediction: null`; CFB
      slate, home, ledger, ticker unchanged (888 CFB games untouched);
      advisors show nothing new beyond `set_group_leagues` joining the
      designed 0020 definer-RPC list.
- [ ] **NFL-3** The DESIGN.md one-screen gate: `/slate?sport=nfl` on a real
      phone before any further NFL surface work — card density with no ranks /
      systems row, "Kansas City Chiefs"-length names in `TeamRow`, division
      filter labels, Early/Late window/Primetime section titles. · owner + 0.5 h
- [ ] **NFL-4** First settlement watched, not assumed: TNF Sep 10 — close pass
      at 23:45 UTC Thu (`nfl-lines-close`), `nfl-grade` Fri 13:30 UTC; check a
      logged bet grades with CLV against the captured close. A finaled
      preseason game on a Supabase branch works sooner. · 0.5 h
- [x] **NFL-5** The live-situation shape against a real in-progress game.
      **Done 2026-08-13, against GB@PIT live (preseason week 2):**
      status/period/clock, `shortDownDistanceText` ("1st & 10"),
      `lastPlay.text` and both scores all parse as `parseEvent` reads them.
      `situation.possession` is null at the kickoff snapshot (only
      `possessionText` — the spot, not the team) and populates mid-drive as
      the team id string: observed `possession='9'` with GB (away, id 9) on
      the ball at 2nd & 5, which is exactly the synthesized fixture's mapping
      to `"away"`. The kickoff gap renders as situation-without-football —
      degraded, not wrong — and needs nothing.
- [ ] **NFL-6 — three of its four parts are now done; the fourth is blocked on
      a feed.** Reduced 2026-08-14 rather than closed.
      **Playoff-round labels + postseason week browsing — done.** The selector
      offered one "Playoffs" entry, which could neither say which round you were
      on nor reach the other three. Now Wild Card / Divisional / Conference /
      Super Bowl, from `NFL_PLAYOFF_ROUNDS` in `week-range.ts` — **stored**
      numbering, not ESPN's, which puts the Pro Bowl at 4 and the Super Bowl at
      5. Getting that backwards would label the championship "Pro Bowl" in
      January. 4 tests, one of which fails if anyone widens the list.
      CFB is deliberately untouched: its postseason is a month of bowls, not
      four rounds, so it keeps one entry and its URLs are byte-identical.
      **Two bugs the browser found and the tests could not**, both in the same
      class — green types, green suite, wrong page. (a) Every round shared one
      URL, because the query-string writer only emitted `week` for preseason and
      regular; rounds were unlinkable and Back skipped straight past them.
      (b) With that fixed, `?st=post&week=3` still opened on Wild Card, because
      the *server* discarded an explicit week for the postseason — so a round
      was reachable by clicking and never by linking. Both fixed and re-verified:
      all four rounds deep-link, `?st=post` alone still lands on Wild Card, and
      CFB's `?st=post` is unchanged.
      **Watchdog rows — done** as `NFL-22`.
      **NFL venues — done** as `NFL-25`.
      **Still open: NFL weather, and NFL demo data.** Weather is not deferred
      by choice any more — it is blocked. ESPN's scoreboard venue carries no
      coordinates and `weatherJob` needs `latitude`/`longitude`, so this wants a
      second source (a static 32-stadium table is the obvious one, and is
      editorial data of the same kind as `NFL_DIVISIONS`). Demo data is
      unstarted. · S–M
- [x] **NFL-8** The 30-second live pull, owner decision 2026-08-14 ("the
      site should be pulling from espn on a 30 second refresh"). **Done and
      verified live 2026-08-14 ~00:40 UTC, owner-approved execution.** Edge
      function `supabase/functions/nfl-scoreboard/index.ts` (deployed v2,
      no-op-diffed writes, idle gate, verify_jwt off by design) invoked by
      pg_cron job 1 (`nfl-scoreboard-30s`, '30 seconds') via pg_net —
      migration 0043, applied. Evidence: 3/3 cron runs succeeded in the first
      90 seconds, all five live preseason games advanced past the last
      manually-bridged values with no session or Actions writer running
      (Actions had been stalled since 23:47), and two consecutive production
      API reads showed independent movement (ARI@LV Q2 11:20 → 10:00). The
      live path no longer depends on GitHub Actions or any session; the
      Actions loop remains a coexisting second writer. Context worth keeping:
      the same night surfaced the two Actions window gaps (fixed, #65) and an
      Actions outage — the reason this lane exists.
- [x] **NFL-9** The scoreboard left open, owner report 2026-08-14 ("it doesn't
      look like the nfl scoreboard is refreshing on its own — I have to leave
      the page and go to a different tab on the site to get it to refresh…
      also the place they're on the field with the football isn't showing on
      the game card like the cfb demo. Also the last play is getting cut off").
      Three defects on one screen, all client-side — the database was current
      each time, which is what navigating away and back proved.
      **(a) The poll could not survive a tab going away.** `setInterval` gated
      on `visibilityState`, with nothing that refreshes on the way back in, so
      a throttled or frozen timer resumed armed for a full fresh period; and
      the slate slowed to 180s whenever the realtime channel said
      `SUBSCRIBED`, which is what a socket that died on sleep also says. New
      `src/lib/use-live-refresh.ts` decides on the wall clock and refreshes on
      `visibilitychange` / `focus` / `pageshow` / `online`; both `SlateView`
      and `ScoreTicker` ride it. Cadence no longer reads the channel status:
      live 30s (matching 0043's ESPN pull), imminent 60s, else 120s.
      **(b) The field strip never rendered for the NFL** because `parseEvent`
      stored `shortDownDistanceText` ("2nd & 10"), which carries no spot —
      NFL-5 checked that field and recorded the consequence without connecting
      it to the feature. Now `downDistanceText` first in both writers, with
      the short form as the kickoff fallback; `parseSituation` also takes
      ESPN's token-less midfield form ("at 50") and `fieldPosition` accepts it
      only at the 50.
      **(c) The last play was one truncated line**, cutting ~half of a real
      play description; now a two-line clamp in a fixed two-line box, so no
      card changes height between snaps.
      15 new tests (698 total), lint/tsc/build clean, rendered and checked at
      1024×768 and 390×844. **`supabase/functions/**` moved to eslint's
      globalIgnores** — it is Deno, and it had been failing `npm run lint`,
      and therefore CI, since #66.
- [x] **NFL-9b** Redeploy the edge function so the live pull writes the long
      situation string — `supabase/functions/nfl-scoreboard/index.ts` is source
      of truth in the repo but ships to Supabase separately (NFL-8).
      **Done 2026-08-14 ~01:24 UTC, owner-approved.** `nfl-scoreboard` v3,
      `verify_jwt` still off, no other change to the function. Verified
      against live preseason: before the deploy all five in-progress games
      stored `"1st & 10"`; one cron tick after it, all five stored the spot —
      `1st & 10 at CIN 46`, `3rd & 2 at IND 35`, `3rd & 9 at LAC 47`,
      `1st & 10 at GB 42`, `2nd & 11 at LV 34` — with clocks advancing
      normally (GB@PIT 2:19 → 1:48), so the 30-second pull is intact on v3.
      Every side token matches one of the two stored `teams.abbreviation`
      values for its game, which is the condition `fieldPosition` resolves on;
      the ARI@LV row is at `possession: null` (end-of-half kneel) and renders
      as situation-without-football, the degraded state NFL-5 already
      recorded. The deployed v2 had drifted from the repo copy in two comment
      lines only; v3 is the repo file verbatim.
- [x] **NFL-16** A TV timeout erased the play it interrupted. Owner report
      2026-08-14 ("any tv timeout it says Official Timeout with the time
      remaining… also I don't think made Field Goals or extra points are
      working"). ESPN's `situation.lastPlay` is whatever happened most
      recently, and a lot of that is not football — `Official Timeout at
      11:36.`, `Timeout #2 by DET at 01:21.`, `Two-Minute Warning`. Each
      overwrote the stored play, and since a TV timeout follows almost every
      score, **the plays it replaced were the field goal, the extra point and
      the touchdown** — the only ones anyone reads. Cannot be filtered in the
      UI: by render time the real play is gone from the database.
      `src/lib/live-play.ts` (`isRealPlay`/`keepLastPlay`) is used by the
      shared `scoreboardPatch`, so CFB gets it too, and mirrored into the edge
      function (standalone Deno, cannot import from `src/`). Two signals:
      ESPN's `lastPlay.type.text` when present, else an anchored text pattern
      for CFBD, which supplies no type. **Deny-list, so it fails open** — an
      unrecognised type is a play and shows up rather than vanishing.
      Penalties count as plays; they explain a flag. Keeping the stored value
      also means the diff sees no change, so nothing fans out over realtime
      for a play that did not happen. 10 tests, every string captured from the
      live feed rather than invented. **Verified in production** (function
      v4): two distinct non-play moments observed with cache-busted reads —
      `Timeout #1 by SF` and `Official Timeout at 09:56` — and in both the
      database held the real play instead. 0 copied.
- [x] **NFL-17** Made field goals reach the card — **confirmed live
      2026-08-14 ~02:33 UTC**, which is what the owner could not tell ("can't
      see for sure though"). Two made kicks caught in the same window, both
      ESPN type `Field Goal Good`, both stored verbatim:
      `J.Slye 55 yard field goal is GOOD, Center-M.Cox, Holder-T.Townsend.`
      (TEN@SF) and `S.Shrader 61 yard field goal is GOOD, Center-L.Rhodes,
      Holder-R.Sanchez.` (IND@NE). The type is not in the deny-list, so
      NFL-16's fail-open rule keeps it, and NFL-11 means the block renders
      even once the score clears the down and distance. An extra point was not
      separately observed, but it is the same code path and the same scoring
      type family. What was never a bug: the kickoff after a score is itself a
      real play and legitimately replaces the scoring play after ~20–40s, so a
      made kick is visible for a few ticks rather than indefinitely. If
      scoring plays should *persist* instead of scrolling past, that is a
      separate feature (a remembered last-score line) needing a column —
      NFL-18.
- [x] **NFL-18 — the scoring play persists.** Owner decision 2026-08-15: yes.
      **Cheaper than this row estimated, because SCORE-1 changed the ground.**
      It said "needs a column (`last_score_play`) and a writer rule". It needed
      neither: `scoring_plays` (0048) already stores every score with a
      `sequence`, so "the last score" is a row that exists. One query for the
      live and final games on the slate, reduced newest-per-game in memory —
      a game has on the order of ten scoring plays. Estimates in this file go
      stale when the thing underneath them ships.
      **The design question was where to put it**, and the answer was already on
      the card: the situation row above carries the live state — down, distance,
      spot, field strip, red zone — and changes every snap. So the play line
      becomes the part worth remembering rather than the part that just
      happened. No new line, no height change, no layout shift.
      Lives on `GameView`, so the slate card and the home hub get it from one
      place — the `NFL-19` lesson about two answers to "what is happening in
      this game".
      **Verified against three live games**, not a fixture: Denver 17–0 Atlanta
      reading `3rd & 5 at DEN 18 · RED ZONE` above and
      `DEN Jaleel McLaughlin 5 Yd pass from Jarrett Stidham (Wil Lutz Kick)`
      below, while `lastPlay` had already moved on. 4 render tests, including
      the fallback to the live play before anyone has scored — a scoreless first
      quarter still has plays worth reading. The demo slate carries a fixture
      too, so the feature is visible at `/demo/slate` without waiting for a
      Saturday.
- [x] **NFL-19** The home hub's refresh tier read the wrong league, so it
      never fired. Owner report 2026-08-14, after NFL-14 shipped: "the Home
      Screen isn't refreshing at all, I have a live Titans 49ers game I'm
      tailing a bet on and it only updates if I click on another page."
      NFL-14 wired the cadence to `data.liveCount > 0` and `data.firstKick`,
      and **both describe the CFB week on purpose** — `fetchHomeData` says so
      in the code: "the hero stays CFB, Saturday is the product's spine". On
      Aug 14 CFB week 0 was fifteen days out with nothing live, so a hub
      showing a live NFL game the viewer had money on evaluated to
      `live: false, imminent: false` and sat on the **five-minute idle tier**.
      Five minutes reads as never. New `homeRefreshTier` decides from the
      positions actually on the page — which span both leagues — OR'd with the
      CFB week for a signed-out visitor who has none, using the slate's own
      −3h/+6h kickoff window so a game stuck at `scheduled` can't hold the
      fast tier forever. 9 new tests; the three covering the reported case were
      checked failing against the shipped derivation first. Also
      `HomeAutoRefresh.test.tsx`, because `router.refresh()` is the hub's only
      way to update and a no-op there would look identical to this bug.
- [x] **NFL-14** The home hub, owner report 2026-08-14 ("the home page is
      having the same refresh problem and doesn't show the down and distance
      or last play like it does on the slate"). Two defects, both worse than
      the slate's were. **(a) `/` never refreshed at all** — it is a server
      component top to bottom with no poll and no realtime, so it rendered
      once and sat there until you navigated; the ticker in the nav was the
      only live thing on the page. `HomeAutoRefresh` (client, renders nothing)
      drives `router.refresh()` off the same `useLiveRefresh` the slate and
      ticker use, which re-runs the server render in place — scroll and client
      state kept, and no `/api/home` duplicating `fetchHomeData`'s queries.
      Live 30s, imminent 60s, otherwise 300s, plus the wake handler, which is
      the tier that actually matters on an idle hub. **(b) The situation was
      never rendered** even though the data was already on the `GameView`:
      `fetchHomeData` goes through `fetchSlateView`, so `situation`,
      `lastPlay` and `possession` were all present and only the slate drew
      them. `LiveSituation` extracted from `GameCard.tsx` to its own module
      and used by both, with `compact` dropping the field strip — a 12px
      playing field in every row of a list reads as decoration. Also adds
      `HomeData.fetchedAt` so the imminent check has a deterministic "now"
      (`Date.now()` during render trips `react-hooks/purity`, and the slate
      already carries the same field for the same reason). Checked rendered at
      1024 and 390.
- [x] **NFL-13** The live pull at 10s, gated — owner request 2026-08-14 after
      being shown the invocation arithmetic. Migration 0044, **applied
      2026-08-14 ~02:04 UTC**. 0043 fired every 30s year-round and let the
      function decide; that decision was correct but too late, because an
      "idle" tick still costs a metered Edge Function Invocation (~87,700/mo,
      ~18% of the Free plan's 500,000). The gate moves into the cron command:
      pg_cron still ticks every 10s (free — it is a local query) but
      `net.http_post` sits behind a `where exists (...)` copy of the idle
      predicate, so the function is invoked only while a game is live or
      imminent. **~31,300/mo, ~6% of quota — three times fresher at a third
      of the cost.** The short-circuit was proved before applying, with a
      volatile function rather than a constant: `nextval()` behind a false
      `where exists` was not called (`is_called` false), and was called when
      the predicate held. *(The obvious `select 1/0 where exists (select 1
      where false)` test is worthless here — constant folding raises at plan
      time, which says nothing about a VOLATILE function.)* Verified live:
      6.1 ticks/min, 0 failures, clocks advancing. Also adds
      `games_sport_status_start` (the gate runs every 10s forever) and a
      `cron-log-purge` job — pg_cron writes a `job_run_details` row per tick
      regardless of the gate, ~712 bytes each, which at 10s is ~187 MB/month
      against a 500 MB Free-plan database and nothing purges it by default.
      Two days' retention is ~12 MB.
- [ ] **NFL-15** CFB has no database-side live pull. **The answer to "are you
      including nfl and cfb games" is no, and it was no in 0043 too.** The
      edge function is `.eq("sport","nfl")` against ESPN's NFL board; CFB live
      scores come only from `scoreboardJob` → CFBD → the GitHub Actions loop,
      i.e. the scheduler that stalled on 2026-08-13 and is the entire reason
      this lane exists. Week 0 is Aug 29. Two blockers, both real: `games.id`
      for CFB rows is a **CFBD** id and there is no ESPN id column
      (confirmed — no `espn`/`source`/`external` column on `games`), so an
      ESPN college board cannot be joined without building a mapping; and the
      CFBD route is metered (Tier 2, 30,000/month), where a 10s pull over a
      14-hour Saturday is ~5,000 calls a Saturday and would eat the budget the
      rest of the ingest chain runs on. · owner decision + build
      **2026-08-21 — the first blocker is probably not real, and that changes
      what this costs.** Read from the live table rather than assumed: CFB game
      ids run **401856634–401871103** and NFL game ids, which come straight from
      ESPN, run **401872656–401874394** — one contiguous, non-overlapping ESPN
      event-id space, CFB allocated just below NFL. CFBD appears to be passing
      ESPN's event ids through, so **the join key this row says has to be built
      already exists**, and an ESPN college board is free and unmetered, which
      takes the second blocker with it.
      **Not confirmed, and the confirmation is one command**: this container's
      network policy refuses `site.api.espn.com` (502 from the proxy), so the
      ids were never checked against a real ESPN response. `curl` ESPN's
      college-football scoreboard for a date with games and compare event ids to
      `games.id`. If they match, this row is a mapping-free build rather than a
      mapping project — and it is the only lever that gets CFB the 10-second
      path the NFL already has. Owner report the same day: *"the whole point of
      this app is getting the equivalent or better than ESPN on scoreboard
      timing."* At a 30s poll the ceiling is 30s + whatever CFBD's own lag is,
      and CFBD's lag has never been measured on a live college game.
- [x] **NFL-11** The touchdown was the one play guaranteed not to render.
      Owner report 2026-08-14 ("on the last play on the slate cards, it
      doesn't show what the touchdown play was"). `LiveSituation` opened with
      `if (!game.situation && !pos) return null`, and ESPN publishes a down
      and distance only while a snap is pending — so the whole dead-ball
      stretch after a score (the PAT, the kickoff), end of quarter, and
      timeouts between possessions all arrive as `situation: null` with
      `possession: null`, which made `pos` null too and dropped the entire
      block, last play included. Observed in the stored rows: game 401874392
      at 01:31 UTC held `current_situation: null` with a real `last_play`.
      The last play is now a situation in its own right; the down-and-distance
      row is skipped rather than left empty above it. New
      `GameCard.situation.test.tsx`, 4 tests — the touchdown case was checked
      failing against the old guard before the fix went in.
      **Not fixable from this feed, recorded:** the down and distance a play
      was *snapped* on. ESPN's scoreboard `lastPlay.start.down`/`.distance`/
      `.downDistanceText` are all null and `lastPlay.drive` carries only a
      text summary — verified across six live games. The card's own
      down-and-distance is the *next* one (post-play), which is why a sack
      shows "4th & 27" above "sacked for -12". Getting the pre-snap down
      needs `/summary?event=<id>`, one extra ESPN call per live game per
      tick; see NFL-12.
- [ ] **NFL-12** Decision owed: whether to pull `/summary?event=<id>` per live
      game for pre-snap down-and-distance and richer play typing. Cost is
      linear in live games (one call per game per tick, so ~16× the current
      single scoreboard call on an NFL Sunday) against a feed with no
      published rate limit. Not started — worth it only if the owner wants the
      play line to read "3rd & 7 · <play>". · owner decision
- [x] **NFL-10** `/api/slate` served week 0 to every parameterless request.
      Found 2026-08-14 while verifying NFL-9 against production, not by
      looking for it: `/api/slate?sport=nfl` returned `week 0`,
      `seasonType regular`, **0 games** with five preseason games live. The
      route read `Number(searchParams.get("week"))` — `get` returns `null`
      when the param is absent, `Number(null)` is `0`, and week 0 is a real
      addressable week (`MIN_WEEK`), so `isValidWeek` said yes and `hasWeek`
      also forced `st` to `regular`. `parseWeekParam` was written for exactly
      this (it separates absent from zero) and **had no callers**; the route
      now uses it. Why it hid for so long: `SlateView.refresh` always sends an
      explicit `week=`, so the slate itself was never affected, and on the CFB
      side week 0 is populated (the eight Aug 29 games), which made a bare
      call look plausible. New `src/lib/week-range.test.ts`, 5 tests, with the
      absent-vs-zero case as a named regression. The seven page routes that
      call `isValidWeek` take their param from `searchParams` destructuring,
      where absent is `undefined` → `NaN` → correctly rejected, so none of
      them carried this. **Residual, recorded not queued:** those seven still
      read `Number(raw)`, so a literal empty `?week=` would parse as 0 there.
      No known link produces one; `parseWeekParam` would close it if a reason
      appears.
- [x] **NFL-7** Preseason, owner request 2026-08-13 ("Can we add preseason
      too?"). `preseason` is a third season_type on the NFL side only: stored
      1:1 from ESPN (weeks 1–4, week 1 the Hall of Fame game), no schema
      change needed (season_type carries no check constraint anywhere —
      verified against the live catalog). `nflStoredWeek` passes it through,
      sync fetches the four boards (dry-run: 321 games = 272 + 49),
      refresh-lines picks its week by earliest scheduled kickoff instead of a
      season-type sort (pre → regular → post has no lexical order), the
      pointer's `toPointer` passes it through, and the NFL week select gains
      Pre 1–4 (`?st=pre&week=N`). Real games — scores, lines, bets, live
      states — but pick'em boards still reject the season type
      (`set_group_week_config`, deliberate) and the model never sees the NFL
      at all. CFB untouched: no CFB row carries the type.

**Betting / game-card batch** — ten items reported by the owner 2026-08-14 while
running test bets against live NFL preseason games. Built on
`claude/betting-game-card-updates-iticrj`. Three scope calls were made by the
owner before any code: **hard delete** for admin bet cancellation, **auto
tail/fade only** replacing the Why field, and the **full scoring timeline**
rather than a quarter linescore.
- [x] **GRADE-1 — a game now grades on the tick that sees it finish.** Owner
      question 2026-08-14 ("when a game goes final does it grade as soon as its
      final?"). **The answer was no**, and it was the cause of a second reported
      item: grading ran only from `ratings-update` (Sunday 13:00 UTC) and
      `nfl-grade` (Mon/Tue/Fri 13:30), while `applyScoreboard` wrote scores and
      touched no `picks` or `bets` row at all. A bet on a Saturday-night final
      stayed open on the ledger for up to a week, and the slate card had no
      result to render — which is most of why NFL-21 below looked broken.
      `gradeGames(db, gameIds)` is `gradeSeasonFinals` narrowed to a named set;
      both share `settleGames`, the same shared-function-plus-backstop shape
      P1-1 used for `voidWagersForGames`. The scheduled pass still runs and
      still catches the two things a live tick cannot: a game that finaled
      outside a scoreboard window, and the dead-game Rule #4 voids.
      **Deliberately not gated on a status transition**, though `stored` makes
      one cheap to detect. The NFL's 10-second edge function (0044) writes
      finals straight to Postgres, so by the next Actions tick the stored row
      already says `final` and there is no transition left — a transition-only
      trigger would have missed the league this was reported on. Every completed
      game on the board is offered instead; `gradeGames` filters `result is
      null` throughout, so later ticks settle nothing.
      **One ordering change that is not cosmetic:** the ungraded reads now come
      *before* the closing-line read, so `line_snapshots` is fetched only for
      games that actually have something to settle. Under the old order a live
      tick would have re-read snapshots for every final on the board every 30
      seconds all afternoon. Asserted directly — the test counts the reads.
      Grading errors are swallowed and logged: the scoreboard's job is scores,
      and a grading failure must not cost the slate its live layer. Asserted.
      10 new tests (**801 total**) on a new in-memory PostgREST stand-in
      (`scripts/lib/fake-supabase.ts`), because every interesting property here
      is at the database seam and no pure-function test can reach it. *(The
      test count in §1 and in NFL-9 had drifted — 659 and 698 — against 791
      before this change. 801 is measured, not carried.)*
      **Residual, recorded not queued:** the scoreboard loop only runs inside
      its cron windows (`jobs.yml:164-187`), so a game finaling outside one
      still waits for the scheduled backstop. The windows cover every kickoff
      slot, so this buys nothing today; closing it would need a standalone
      frequent `grade-finals` task.
      **Not verified from here:** no live game to watch it against. The honest
      proof is `NFL-4` — the first settlement watched, TNF Sep 10.
- [x] **ADM-1 — a site admin can delete a bet outright**, 2026-08-14, migration
      **0046**. Voiding was the wrong tool and the owner said so: a voided bet
      is still a row, rendered at 40% opacity in the ledger forever
      (`ledger/page.tsx:445`). Voiding is right for a bet really placed and
      taken back; it is wrong for a test row that should never have existed.
      **This is a deliberate exception to a stated invariant.** `0001:210` opens
      the table with "Append-only ledger: no deletes; voided_at instead (Honest
      Note #5)" and `docs/SPEC.md` §5.3 agrees. Rather than waive it, it is
      narrowed: every deletion copies the whole row into a deny-all
      `deleted_wagers` archive **first**, so the guarantee moves from "nothing
      is ever removed" to "nothing is removed without a record", and any row can
      be reconstructed by hand. The ordering is the entire basis for the
      exception, so it is asserted directly — with the archive write forced to
      fail, the bet must still be there.
      Service-role write behind `requireAdmin`, for the reason `setGameStatus`
      uses one (`games.ts:55-58`): DELETE is revoked from both API roles
      (`0001:360`) and opening a delete policy on the ledger would hand every
      signed-in user a power only an admin should have. **No status or kickoff
      gate** — deleting a *graded* bet is the central case, and it is the one
      `voidBet` provably cannot reach (the 0045 trigger raises on any update
      where `old.result is not null`). Surfaced on the ledger, the game page,
      and a new **Wagers** panel on `/admin`, which is the only one that reaches
      another user's rows. The panel is capped at 20 and says so rather than
      truncating silently.
      Also corrected: the ledger's own footer said bets "can be voided, never
      deleted", which this makes false. It now says an admin can, and that the
      removal is itself recorded.
- [x] **ADM-2 — group admins can cancel a member's pick**, 2026-08-14,
      migration **0046**. `remove_pick` could not be reused, in two independent
      ways: it deletes `user_id = auth.uid()`, so an admin calling it removes
      their **own** pick and reports one row happily; and it raises at kickoff
      (`0038:62-64`), which is the case an admin most needs. New
      `admin_remove_pick`, shaped after `remove_group_member` (`0038:114`), the
      repo's existing admin-acts-on-another-member RPC. Archives into
      `deleted_wagers` too. Zero rows stays a success, matching `remove_pick`
      and for the reason `0038:24-30` gives.
      Gated on `is_group_admin(p_group_id)`, **not** on `is_admin`: a site admin
      has no standing inside a group they are not in, and reaching into a pool's
      picks with a platform role would make every group's board editable by an
      outsider. A site admin who needs that uses ADM-1's `/admin` panel.
      Control lives on the week page's **By person** view, the only surface that
      renders other people's picks itemised and attributable.
      **Deliberate boundary:** betting-group admins get no power over a member's
      *bet*. A bet is one row in that person's own ledger and units record; a
      group is a lens on it rather than its owner (`tailing.ts:4-5`,
      `0027:1-36`). ADM-1 covers test cleanup there.
      **24 DB assertions, 174 → 198**, each checked failing against the pre-fix
      schema. That check found a real defect in the assertions themselves: the
      refusal helper passed on *any* error, so with 0046 removed all four
      "cannot cancel" assertions reported PASS on *"function admin_remove_pick
      does not exist"* — proving nothing about authorization. Each refusal now
      names the message it expects, and a missing-object error is reported as
      vacuous rather than absorbed. 9 unit tests, 801 → 810.
      **`npm run db:test` had been dead since 0043** and this is how it was
      found. 0043/0044 open with `create extension if not exists pg_cron`, which
      is Supabase-provisioned and not installable locally, so the runner aborted
      on migration 43 of 45 and **not one assertion ran** — it looked like a
      broken environment rather than a broken tool, which is why it sat. The
      runner now installs inert `pg_cron`/`pg_net` stubs when the real ones are
      absent, and refuses loudly rather than skipping migrations, if it cannot.
      §1's "163 DB assertions" was honest when written and has been
      unverifiable since 0043; 198 is measured today.
      **Not verified from here:** the delete against a real test bet in the live
      database, which needs production.
- [x] **NFL-20 — the game page no longer cuts NFL names in half**, 2026-08-14.
      `GameHeader.tsx:368` was `truncate` on `{team.school}`, in a `1fr` column
      beside a 48px mark inside an `overflow-hidden` card. `school` means
      different things in the two feeds: CFBD gives "Georgia", ESPN gives the
      full display name, "Jacksonville Jaguars", which is nearly three times as
      wide in the same slot.
      **No migration, in the end.** The plan called for a `teams.short_display`
      column; checking rather than assuming found the short form already stored
      — `nfl-sync-reference.ts:64` writes ESPN's `name` ("Chiefs") to
      `teams.mascot`, and `mascot` is already on `TeamView`. New
      `teamHeadline(team, sport)` uses it for the NFL and keeps `school` for
      CFB, where the mascot is a *different* word ("Bulldogs" for Georgia)
      rather than a shorter form of the same one.
      `truncate` also becomes a two-line clamp in a fixed-height box — same fix
      and same reason as NFL-9(c) for the last play. `min-height` in `lh` units
      so it is exactly two lines at both breakpoints the header uses; browsers
      without `lh` size to content, which can vary between games but never
      within one, so nothing shifts while a score updates.
      Found beside it and fixed in the same pass: the Systems section
      (`game/[id]/page.tsx:700`) is `card overflow-hidden` with **no** inner
      `overflow-x-auto`, where the Market section above it has had one all
      along — so a table wider than the phone was clipped rather than
      scrollable.
- [x] **NFL-21 — a final card says what happened to your money**, 2026-08-14.
      **Two independent causes, both confirmed by reading the routing rather
      than inferred.** (a) A final renders `FinalFooter`, which builds chips
      from `myPicks`, ATS, O/U and the model and **never reads `myBets`**.
      `PregameFooter` does have settled-bet chips, behind `settled = live ||
      final` — but a final never renders that footer, so the `final` half of
      that condition was **unreachable** and the comment beside it described
      behaviour the routing prevented. That comment is corrected in place; it is
      why nobody looked. (b) The big strip across the top was gated on
      `live && a pick`, so a bet could not trigger it in any state.
      The strip now runs on finals and reads a **bet** first, matching
      `tintFor`'s ordering — money is the louder fact. Word is Won / Lost /
      Push through the existing `.cover-covering / -losing / -push` tiers, so
      **no new colour, size or radius** enters the system; `.cover-word` is
      already the broadcast score-bug idiom the request asked for.
      The grader-first precedence rule had been written out by hand in three
      places with the same comment; it is now one `settledResult()` in
      `live-status.ts`. It matters in both directions — the grader settles types
      a score cannot (`team_total`, `first_half`, `future` are entered by hand),
      and until it runs, recomputing from the final score is the only thing that
      can answer. **That second half is what the NFL exposed:** `nfl-grade` runs
      Mon/Tue/Fri, so a Sunday final has `result: null` all afternoon. A voided
      bet returns no verdict at all — it never happened.
      12 tests, **9 of which were checked failing against the shipped code**;
      the other 3 are negative controls that must pass either way. One of them
      caught a vacuous assertion of my own: "names the bet" passed pre-fix
      because the ATS chip renders the same string, so it is now scoped to the
      strip element.
- [x] **UX-34a — three defects the design review caught in the marquee**,
      2026-08-14, same day. Each was real and each would have shipped.
      **(a) A mouse drag-off froze it permanently.** `onPointerUp` was on the
      track; touch captures the pointer implicitly and a mouse does not, so
      pressing a chip, dragging off the strip and releasing sent the `pointerup`
      elsewhere, `held` never cleared and the ticker stayed paused for the rest
      of the session. Now `setPointerCapture` on down plus `onLostPointerCapture`.
      **(b) It measured on the game COUNT, so live chips outgrew the frame and
      became unreachable.** Chip width moves a long way without the count
      changing — "7:00 PM" becomes "1st 12:43", and each score adds glyphs to
      both sides. A five-game strip that fitted before kickoff stayed `still`
      once the clocks appeared, and since the track is then `width:100%` with
      `shrink-0` children in a clipped viewport, the overflow had no animation
      AND no swipe. A `ResizeObserver` on the measured copy replaces the count
      dependency; it also fixes measuring before webfonts settle.
      **(c) `overflow: hidden` made the viewport a scroll container**, so tabbing
      to a chip past the frame set `scrollLeft` on it, and that offset stacked
      with the animation's own transform — one Tab pass and the strip was
      misaligned with its leading chips out of reach. `overflow: clip` is not a
      scroll container and `mask-image` applies to it identically.
- [x] **UX-34 — the ticker scrolls**, 2026-08-14. It was a static
      `overflow-x-auto` strip you had to swipe, so on a phone every game past
      the fourth was invisible unless you went looking. CSS marquee: the track
      holds the chip list twice and travels exactly −50%, so the wrap is
      seamless. Duration is set from the **measured** content width, not from
      `games.length` — chips are variable width — which keeps the speed constant
      at ~55 px/sec whether it is five games on a Tuesday or sixty on a
      Saturday. Paused on hover, on focus-within and while a finger is down,
      because every chip is a 44px link and a moving target is not a target.
      The duplicate copy is `aria-hidden` and untabbable, so a screen reader and
      the Tab key each walk the games once. Content narrower than the frame does
      not animate at all. Under `prefers-reduced-motion` the global clamp stops
      it and the viewport keeps `overflow-x: auto`, degrading to exactly the
      strip it replaced — with the second copy hidden, since without motion it
      would just be every score printed twice. `--ticker-h` is unchanged: the
      duplicate adds width, not height.
- [x] **UX-35 — zoom is off**, 2026-08-14, owner request. Three changes, because
      no single one covers every surface: `maximumScale`/`userScalable` in the
      viewport (honoured by the **installed PWA**, which is where this was
      reported, and by Android Chrome); `touch-action: pan-x pan-y` on
      `html, body`; and a `gesturestart`/`gesturechange`/`gestureend`
      preventDefault for **Safari in a browser tab**, which has ignored
      `user-scalable=no` since iOS 10. The handler is guarded on
      `"ongesturestart" in window`, so it is inert everywhere else rather than
      throwing.
      `globals.css` carried the sentence *"Zoom itself is untouched — pinch
      still works, and nothing here disables it."* That is now false and is
      corrected in place.
      **This fails WCAG 2.1 SC 1.4.4 and is recorded in §6 as a residual** so it
      is not rediscovered as a bug and reverted. What makes it defensible: the
      layout is fluid and reflows to the OS text size — nothing here is a
      fixed-width image of text — so a reader who needs larger type gets it from
      Settings. If that stops being true, this comes out. **Owner-verifiable
      only on a device**: the installed PWA and Safari-in-a-tab behave
      differently and only one honours the meta tag.
- [x] **UX-36b — the league toggle did not work, and I broke it**, 2026-08-14,
      owner report ("It's not letting me click on live cfb or nfl on the slate
      page"). **Reproduced in a real browser, which is how it should have been
      checked the first time:** tapping NFL went to `/slate?sport=nfl` and was
      immediately rewritten to `/slate?week=0`, snapping back to CFB. Tapping
      Live was worse — `sport=live` was stripped every time.
      **Cause, and it was mine.** UX-38a swapped the toggle from `<a>` to
      `next/link` to remove a full-reload seam a design review flagged. That
      turned a hard navigation into a soft one, and two latent defects that a
      page reload had always hidden became live:
      **(a) The URL-mirroring effect rebuilt the entire query string** from
      client state and `replaceState`d it, destroying every param it did not
      personally manage. `sport` belongs to the SERVER. Under a hard load the
      effect only ever ran after the server had resolved the league, so it
      re-derived the right value; under a soft nav it raced the router and won.
      **(b) `SlateView` seeds state with `useState(initial)`,** which reads its
      argument only on first mount — and a soft navigation reuses the component,
      so even with the URL correct the slate kept rendering the old league.
      Keying the component to force a remount was tried and did not resolve it.
      **Fixed by reverting the toggle to `<a>`** and keeping two real repairs the
      investigation produced: the mirroring effect now *preserves* the URL and
      edits only its own keys (which also stops it eating `?g=<group>` on a
      shared sheet link, and is what makes `sport=live` survive at all), and it
      no longer writes when nothing changed. The segments also went from 32px to
      a 44px hit area — DESIGN.md's rule, and on a phone a three-segment control
      at 32px is genuinely hard to hit, which is likely part of what "not letting
      me click" felt like.
      **The seam is the accepted cost** until `SlateView` derives its data from
      props instead of owning a copy — a rewrite of its state machine (poll
      merge, realtime merge, stale-week guard), not a one-line swap. The
      `<a>` carries a DO-NOT-CHANGE comment saying so.
      **Verified by driving Chromium at the real app**: tap NFL → 16 games, Pre
      2; tap Live → the empty state across both leagues; tap CFB → 8 games, Week
      0; 44px targets; no JS errors. **No test guards this**, deliberately
      stated: the failure only exists in a browser, which is exactly why 861
      passing tests, a clean build and a design review all missed it.
      **Found while looking, not yet fixed:** the *slate cards* still truncate
      long NFL names ("Tampa Bay Buc…"). NFL-20 fixed the game-page header only.
      `teamHeadline` would fix it, but `TeamView` carries no sport, so it needs
      that field threaded through the mapper. · S
- [x] **UX-36 — Live · CFB · NFL**, 2026-08-14. There was no live filter of any
      kind before this: only a count pill in the control bar and a "Live"
      section that appears solely when the sort is by kickoff. `?sport=live` is
      a third view rather than a third league — it spans both leagues and every
      week — so the week selector and day tabs are hidden on it (a week number
      describes one league's calendar; a day filter on a list that is by
      definition happening now has one value) and the conference filter says
      "All leagues".
      **Built out of `fetchSlateView`, not beside it.** The obvious
      implementation is one cross-league query on `status = 'in_progress'`, and
      it is wrong: half of `fetchSlateView` is enrichment keyed to a single
      season — ratings, poll ranks, SP+/FPI/Elo, season ATS records — so a
      cross-league query would have to fork every one of them, and the same card
      would drift between this tab and its league's. Instead the live ids are
      found first (one indexed read; 0044 added `games_sport_status_start` for
      almost this predicate), their distinct (season, week, season_type) buckets
      resolved, and each loaded through the ordinary path. Usually one bucket,
      two when an NFL Sunday overlaps a CFB Saturday night.
      **Buckets, not "the current week"**, and the difference is a real defect
      avoided: the NFL pointer rolls forward while Monday Night Football is
      still being played, so asking each league's pointer would empty the Live
      tab at exactly the moment somebody with money on MNF opens it.
      The refresh poller's week guard is skipped on this view — it has no week
      to compare, so the guard would reject every poll and the one view that
      must stay current would be the only one that never updated.
- [x] **UX-37 — the home hub says who has the ball**, 2026-08-14. A rendering
      gap, not a data gap: `fetchHomeData` goes through `fetchSlateView`, so
      `possession` was on the hub's `GameView` the whole time. The football
      lived in two places the hub cannot reach — inside `GameCard`'s own `right`
      override, and inside `FieldStrip`, which `compact` mode drops — so a live
      row gave the down, the distance and the last play and never said who had
      the ball. It is a `hasBall` prop on the shared `TeamScoreLine` now,
      rendered once for both callers. The two comments claiming the football is
      deliberately card-only (`GameCard.tsx:466`, `TeamLine.tsx:79-82`) are
      corrected. 3 tests.
- [x] **UX-38a — what the design review found on the same screen**, 2026-08-14.
      **The confirmation toast still carried the exact bug UX-38 fixed**: the
      slip moved to `.panel` and the toast that replaces it in the same fixed
      slot was left on `.card`, so the game cards still scrolled visibly through
      it. Also, raising the panel's opacity is what exposed the remove-selection
      icon at `text-chalk/30` — 2.5:1 dark, 1.9:1 light, under 1.4.11's 3:1 for
      a non-text control — now `/55`. Two 36px targets (Clear, Text) were missed
      when the rest of the row went to 44px. The text-share button was named
      "Share this slip" while reading "Text", which is a 2.5.3 failure for voice
      control. Errors on the slip and on both new destructive controls are now
      `role="alert"`; a delete that silently fails is the worst case of that.
      Both destructive controls were `text-chalk/40` — 3.4:1 dark, 2.5:1 light —
      and a delete affordance has no business being the dimmest text in its row.
      Both now carry the row's own text in their accessible name, so a screen
      reader's button list is not twenty identical "Cancel this pick" entries.
      **The one place UX-35 did collateral damage**, found here rather than
      assumed: the new audit's five-column table needs horizontal scroll on a
      phone, and pinch-to-zoom-out was the escape hatch that is now gone — a
      scroll region with nothing focusable in it is unreachable from a keyboard
      (2.1.1). Both tables are now `tabIndex={0}` labelled regions with
      `scope="col"` headers.
      Also: `.panel`'s blur dropped from 14px to the 12px the nav, header and
      ticker already use (a second radius is a new value for nothing), and is
      switched off entirely under the light theme, where `--glass-panel`
      resolves to opaque white and the filter composites a backdrop nothing can
      see on every scroll frame.
      And the `SportToggle` was three raw `<a>` tags citing "the LedgerTabs
      pattern" — which uses `next/link`. Every league switch was a full document
      reload: white flash, ticker remounted, scroll position gone. On a page
      whose governing rule is "never steal scroll position" that was the most
      visible seam on the branch.
- [x] **UX-38 — the bet slip is readable**, 2026-08-14. **Cause located:** the
      slip has no `backdrop-filter` at all. `globals.css:444-447` reserves blur
      for "the bars that genuinely have content scrolling underneath (nav,
      header, ticker)" and the slip — a panel fixed over the scrolling slate —
      was never counted. It also used `.card`, whose face is `--glass-surface`
      at **80%**, a value the comment at `:52-57` says was tuned for a game
      card, which has a controlled blurred aura behind it. The slip has neither,
      so 20% of the cards scrolling underneath came through unblurred.
      New `--glass-panel` token (96% of the same `--surface`; fully opaque in
      light mode, where the 4% would be the page's own grey) and a `.panel`
      class carrying the card's border, radius and shadow plus a blur. Derived
      from an existing colour, so this is a named step rather than a new value —
      the rule `docs/DESIGN.md:54` asks for. No sheen: it exists to make a large
      pane read as curved glass, and on a panel whose job is legibility it is
      one more thing between the reader and an 11px number.
      Small text lifted with it: the price and matchup off `--text-dim` and onto
      `--text` at reduced alpha, the stake input and confidence picker up one
      step on the existing scale, and the input borders from `chalk/12` to
      `chalk/20`. **No new sizes** — every value is one already on the scale.
- [x] **LEDGER-1 — the Why field is gone; tail and fade are derived**,
      2026-08-14, migration **0047**. Owner: *"Do we need the Why question on
      bets? I think it's only useful for tails or fades, but that should be
      automatic if betting with or against people in your betting groups."*
      That read was right and the automatic half already existed:
      `src/lib/tailing.ts` has derived origin/tail/fade from arrival order since
      betting groups shipped, and its docblock argues the case better than any
      of this — a stored pointer "would only be set on the ones who used the
      Tail button, which would make the stats a measure of button usage rather
      than of who is worth following."
      The required picker is out of both the slip and the bet form, and
      `logBet`/`logSlipBets` no longer take or validate a tag. **The column
      stays, nullable**: existing rows carry values that were true when entered,
      and `ledger/export/route.ts` ships `reason_tag` in the CSV — dropping it
      would silently change an export people may already hold copies of. The
      CHECK needs no change, since a CHECK passes on NULL by definition.
      The ledger's marquee section keeps its heading and changes its question:
      what you **opened**, what you **tailed**, what you **faded**, plus
      `pairStatsFor`'s "am I better off just copying Jeff?" — which
      `tailing.ts:210-217` notes is not answerable from anyone's own record.
      **Per betting group, never pooled**, because origination means "first in
      *this* group" and merging two crowds would invent tails that never
      happened. Viewers in no betting group see the section not render, rather
      than an empty table. The ledger's per-row Tag column is dropped rather
      than replaced: a relation is per group, so a single column could not say
      which group it meant.
      8 component tests, 2 DB assertions (198 → 200), both checked failing
      without 0047. `docs/SPEC.md` §4 and §5.3 amended.
- [x] **SCORE-1 — the scoring timeline, both leagues**, 2026-08-14, migration
      **0048**. Net-new everywhere, and the starting position is worth keeping:
      no plays, drives or linescore data existed, neither API client parsed any,
      and `current_situation` / `last_play` are **nulled the moment a game goes
      final** (`0007` header, `jobs-core.ts:365,373`) — so postgame there was no
      play text in the database at all. `scoring_plays` is the first table here
      that records what happened *during* a game rather than what is true now.
      Ordered by the feed's own array index, not by the clock: a game clock
      counts down, resets each quarter and stops, and a touchdown and its extra
      point are routinely stamped at the same second. The running score is
      **stored per row** rather than accumulated in the browser — a feed
      occasionally reports a score whose play we never captured, and a computed
      total would then be wrong for every row below it instead of for the one
      that is missing.
      **NFL** — ESPN `/summary?event=`, which is the call `NFL-12` left as a
      decision owed on the grounds that one per live game per tick is ~16× the
      scoreboard call on a Sunday. It is affordable because it is not per tick:
      each row carries the score after it, so the timeline says how many points
      are accounted for, and the call only happens when the scoreboard has moved
      past that. **~1 call per score** — a 47-point game costs about a dozen
      across three hours instead of ~360.
      **CFB** — CFBD `/plays`, filtered to `scoring: true`. Shape forced by the
      feed: there is no per-game plays route, so one call returns every play of
      every FBS game in the week. That is one call **per week**, not per game,
      so a fifteen-game afternoon costs one — but it is a multi-MB response, and
      it is why this rides a 3-minute tick inside the scoreboard loop rather
      than the 30-second one. CFBD publishes no play *type* and names the
      scoring team as a school string, both handled; a name matching neither
      team leaves the crest off rather than dropping the play.
      **Recorded, not hidden:** if the CFBD payload or its live lag proves
      unworkable on the first real Saturday, the fallback is `/drives` — far
      lighter, gives the scoring drive and its result, and gives up the player
      names that were the point of the request. That trade gets a
      decisions-table row either way. **First measurable Aug 29**; there is no
      live CFB game before then.
      Rendered on `/game/[id]` only, with quarter headings — the request was
      "when you click into it", and a timeline on a slate card would break the
      glanceable rule. 19 parser tests + 6 gate tests (836 → 861), 5 DB
      assertions (200 → 205).

---


**Open the front door** — owner decision 2026-08-15: "I do want to make it just
where they can join the site without me having to put in their emails, but we
can do that later." Today `handle_new_user` (0002) raises for any address not on
`invite_allowlist`, which is the single reason a new user gets an error at all
(AUTH-1, §2.1e). Deliberately queued, not done, because it changes who can have
an account and that is a decision with a blast radius, not a bug.
- [ ] **AUTH-3** Let someone create an account without the commissioner adding
      their email first. **Three shapes, and the middle one is the
      recommendation:**
      **(a) Fully open.** Drop the allowlist check. Anyone with an email gets an
      account. Cheap — delete one `raise` — and it opens more than it looks
      like: signed-in reads are wider than anonymous ones, every **public**
      group becomes joinable by a stranger, and `profiles` becomes a table
      anyone can add a row to, which is the table every leaderboard and roster
      joins against.
      **(b) Join-code-gated signup — recommended.** Signup stays closed by
      default, and presenting a valid group join code is what opens it. This is
      how the product already thinks: codes exist, they already mint
      memberships, and "someone sent me a link" is the actual way people arrive.
      The machinery is nearly all there — `signInWithOtp`'s `options.data`
      carries arbitrary fields into `raw_user_meta_data`, so the trigger can
      read `new.raw_user_meta_data->>'join_code'`, normalise it the way 0039
      does, and allow the insert when it matches a live group. Auto-joining that
      group in the same transaction is then free, which removes the "make an
      account, then find the code again" step the invite flow has today.
      Throttling has a home too: `group_join_attempts` (0039) is already the
      deny-all table for exactly this kind of guessing.
      **(c) Signed invite links.** A token in the URL rather than a code.
      Strictly better security, strictly more machinery, and it does not remove
      the commissioner from the loop — which is the thing the owner asked to
      remove.
      Whichever lands, two things move with it: the login form's copy stops
      saying "invite-only" (`LoginForm.tsx`, `INVITE_ONLY`), and AUTH-1's
      ambiguity resolves on its own — with the trigger no longer raising, a 500
      on the signup call means the mailer and only the mailer. · **M**

**Box score, part two** — `SCORE-2` (§2.1e) shipped the line score, derived from
`scoring_plays` with no new ingest. What a box score also means, and this does
not have, is the team stat line: total yards, first downs, third-down
conversions, turnovers, time of possession.
- [ ] **SCORE-3** A `game_team_stats` table plus an ingest, fed by ESPN's
      `/summary` `boxscore.teams[].statistics` for the NFL and CFBD
      `/games/teams` for CFB. Cost is the reason it is not in SCORE-2 rather
      than a design objection: the NFL side can ride the existing per-game
      `/summary` call that `nflScoringJob` already makes (`gamesNeedingScoring`
      keeps that to ~1 call per score), but the CFB side needs a route we do not
      currently touch, and the shape has to absorb two feeds naming the same
      stat differently — the same problem `scoring.ts` solved for plays. Do it
      after Week 0, when there is real data to check the parse against. · **M**

**Round 2 batches** — built on branch `claude/ultimate-football-site-b8tzog`
(2026-08-17), per `docs/ROADMAP.md`. **Merged to main 2026-08-17 by owner
decision**, overriding this section's original "nothing merges before Week 0"
posture — knowingly, with the reasoning that twelve days of preseason and the
Aug 22–23 dress rehearsal exercise the new code better than a cold
post-launch landing. The order the migrations demanded was honored and
verified in the apply-then-verify style §1 uses: migrations 0054–0059 and
0061 were applied to production FIRST (supabase_migrations went 52 → 59
rows; all 8 new functions and all 3 new `bets` columns confirmed present by
direct query; the security advisors surfaced nothing beyond the pre-existing
definer-RPC pattern), and only then did main fast-forward. `streak` and
`guess-lines` were dispatched once at merge so the watchdog's never-run
check could not fire before their first crons. Every box below means "built,
verified, merged, and live behind its own route".

- [x] **R2-A1** NFL standings: `/standings?sport=nfl`, divisions from
      `teams.conference`, ties count half, preseason excluded, no rating
      column (CFB-only data). Pure fold in `src/lib/standings.ts`.
- [x] **R2-A2** NFL recap: `/recap/[week]?sport=nfl` — finals, bad beats,
      crew CLV; model sections skipped before their `required()` reads.
      `?st=post` addresses playoffs. NFL upsets-by-close deferred: the
      stale-close guard lives in jobs-core and a display copy would drift.
- [x] **R2-A3** Calendar feeds: migration 0054 (`calendar_tokens`, RPC-only
      writes), `/api/calendar/[token]` (service client, uniform 404), pure
      `src/lib/ics.ts`, card in `/me`. DB suite `calendar.sql` (12).
- [x] **R2-A4** Grade the gaps: migration 0055 (`team_side`, `marked_odds`,
      `marked_at`; trigger rebased on 0045's — the retag branch survives, the
      bets suite proves it). team_total settles on its subject team;
      first_half settles only when `scoring_plays` prove the half exactly
      (over-count included — `unaccounted` clamps and would wave it through);
      legacy rows skip, never guess. **Futures auto-marking rejected** (no
      odds source in the sanctioned wrappers — the PUSH-11 silent-no-op
      shape); manual mark + staleness nudge in the ledger instead. ⚠️ 0055
      must apply before or with the A4 deploy: the grader selects
      `team_side`.
- [x] **R2-A5** Where-to-watch: `src/lib/watch-on.ts` network→service map,
      full label on the game page, `title` on the slate chip (no layout
      shift), .ics descriptions. Unmapped renders the network alone.
- [x] **R2-B1** Day-aware home: `src/lib/home-today.ts` planner (DoW in
      `DEFAULT_TZ`, never server UTC; live beats the calendar, due picks
      beat a kickoff, quiet renders nothing) + `TodayCard` atop the hub.
      Demo pins `{kind: "live"}` so it looks the same on a Tuesday.
- [x] **R2-B2** The Tuesday Drop: migration 0056 (`rating_drops`, read-only
      to the app), `scripts/generate-drop.ts` (arithmetic pure in
      `scripts/lib/drop.ts`; skips loudly when the ratings week hasn't
      advanced or there's nothing defensible to argue), Drop section on
      `/ratings`, hub Tuesday block links it. Cron `drop` Mon 15:00 UTC in
      the questions/verdicts script branch — ANTHROPIC_API_KEY confirmed in
      the job env (jobs.yml:280); `jobs-yml.test.ts` routes the cron.
- [x] **R2-C1** Guess the Lines: migration 0057 (`guess_line_slates` +
      `line_guesses`, RPC `make_line_guess` refuses the moment ANY snapshot
      exists — the race with the lines refresh is unrepresentable in the
      direction that matters), job `guess-lines` (Mon select top-8 marquee
      CFB + all NFL, Tue/Wed grade vs the open — `openingSpread` in
      consensus.ts: true opens where `spread_open` exists, earliest-capture
      proxy for CFB), `/guess-lines` page with the reveal and the
      "sharpest eye" board. Cron `30 16 * * 1,2,3` + jobs-yml route. DB
      suite `daily-games.sql`.
- [x] **R2-C2** The Streak: migration 0058 (`streak_days` + `streak_picks`,
      kickoff lock in the RPC, 0023-shape reveal), job `streak` daily
      (grade yesterday — tie/dead → void passes through; select today-if-
      missed and tomorrow, most-marquee across both leagues), streak math
      DERIVED in `src/lib/streak.ts`, `/streak` page, watchdog absence row
      (30h). Cron `0 14 * * *`. ⚠️ at merge, dispatch `streak` once so the
      watchdog's never-run check doesn't fire before the first cron.
      Offseason other-sports expansion: open question, not built.
- [x] **R2-C3** Guess the Game: migration 0059 (`gtg_guesses` own-row only +
      `gtg_leaderboard` definer fn), rendezvous-hash daily selection over
      the 2023–25 CFB backfill (no job; stable under deck growth — pinned
      by test), server-authoritative `/api/guess-game` (the anti-spoiler
      contract is a pure test: unsolved payloads never contain the home
      school), six guesses, hint ladder, spoiler-free emoji share string.
- [x] **R2-D1** Crew splits — smaller than planned, and better for it. The
      planned migration 0060 (`group_game_splits` definer fn) was REJECTED
      during build: pick splits computable under RLS are exactly the splits
      the design permits (pre-kick hidden splits stay rejected — reverse-
      engineerable at crew size), and MatchupCard's MarketSplit already
      renders them with the lean bar. What actually shipped: **crew money**
      on the game page — tickets vs units by side (`src/lib/splits.ts`,
      markets with 2+ bets), from the crew-readable ledger.
- [x] **R2-D2** Pool Machine: `src/lib/pool-machine.ts` imports `tally` from
      records.ts, never re-implements (the no-toggles parity test is the
      drift alarm); `<PoolMachine>` in a `<details>` on the group week board
      — toggle who covers, the race re-sorts. Totals stay pending under any
      toggle (a side can't answer a number); hidden picks aren't in the
      projection and the UI says so.
- [x] **R2-D3** Win-the-week %: `src/lib/pool-odds.ts` seeded Monte Carlo
      (mulberry32, deterministic in tests) over the board's pending picks —
      frozen `homeWinProb` where it exists, market-implied via the published
      logistic slope otherwise, coin flips for covers/totals (the founding
      evidence says so). Rendered as the % column in the Pool Machine.
      Delta pushes deferred (push kinds are their own verified system).
- [x] **R2-D4** Reactions: migration 0061 — visibility is INVOKER semantics
      (`reaction_subject_visible` asks "can the caller see the subject" under
      the caller's own RLS), so a hidden pick and a nonexistent one refuse
      identically — the existence-oracle proof is in `daily-games.sql`.
      Four allow-listed emoji, toggle semantics, `ReactionBar` on the game
      page's crew picks. Bets have the schema; more surfaces post-launch.

**Admin**
- [x] **ADJ-1 — manual rating adjustments were broken, and had been since the
      NFL landed**, 2026-08-17. `addAdjustment` resolved the season with
      `is_current = true` and no `sport` filter, then `.maybeSingle()` — which
      over two true rows (2026 CFB and 2026 NFL, since migration 0041) is a
      PostgREST error, so every adjustment answered "No current season
      configured". Invisible because the failure is a polite message pointing
      at a `seasons` table that is actually correct, and because nobody had
      reached for a §2.2 adjustment yet this season. Fixed with the sport
      filter (CFB, because the ratings replay is CFB-only) and a regression
      test that seeds the NFL row first so it can tell the two versions apart.
      Only unscoped runtime read of `is_current` in the codebase.

- [ ] **OPS-15 — move `backfill-games` back down the dispatch list.** It sits
      at position two so the owner could reach it from a phone (OPS-14); the
      deck is filled now, so it is dead weight above eleven jobs that get run
      far more often. Not urgent, and not free either — `jobs-yml.test.ts`
      pins `backup` first, so the reorder has to keep it there. Do this the
      next time the workflow file is open for another reason.

**The daily puzzle's deck**
- [x] **GTG-1 — Guess the Game had no deck, and the deck could not heal**,
      2026-08-17, owner-reported ("it says there's no puzzle today, why not?").
      The route built its candidates from a literal `[2023, 2024, 2025]`; those
      seasons were never ingested here, so the deck was empty every day since
      R2-C3 — and it could not self-heal, because 2026's games are season 2026
      and the list did not name it. Nothing went red: the puzzle has no job, so
      there was no cadence to miss. Seasons are now **discovered** from the
      `seasons` table, migration **0063** seeds 2023–25 (`is_current` false —
      the pointer resolves on that flag), and `backfill-games` lands the games.
- [x] **GTG-2 — the deck is filled**, 2026-08-17. `backfill-games` ran green
      at 19:03 UTC: **2,759 games** across 2023 (909), 2024 (918) and 2025
      (932), of which **2,624** are deck-eligible (regular-season finals with a
      score). Only **5 games** were dropped for an unknown team across all
      three seasons — the `teams` table's FCS coverage turned out to be far
      better than the drop path assumed, so nothing further is needed there.
      One follow-up landed with it — the deck no longer caches an EMPTY result
      (GTG-3 below); the other is queued as OPS-15.
- [x] **GTG-3 — an empty deck is no longer cached**, 2026-08-17. `deckCache` is
      per-instance per-day, so a warm instance that read the deck between the
      deploy and the backfill would have pinned "no puzzle today" for the rest
      of the day — landing 2,700 games would have changed nothing until it
      recycled. That is the same shape of invisibility that hid GTG-1 for
      weeks. An empty deck now forces a re-read on the next request; a
      non-empty one is still cached, since it only ever grows. Not covered by
      a unit test — the deck read lives inside the route, and routes are the
      known §5 gap (`§23 #42`), not something to restructure for this.
- [x] **OPS-14 — the dispatch list is 34 long and the phone shows 12**,
      2026-08-17, owner-reported with a screenshot. GitHub's mobile workflow
      form renders about a dozen choices and stops, so two thirds of the list
      cannot be reached from a phone at all. The jobs.yml comment had warned
      since `backup` sat at 14 and was unfindable — that was written up as a
      visibility quirk and is actually a hard ceiling; reordering around it is
      a workaround, not a fix. Fixed with a `task_override` free-text input
      that wins over the dropdown when non-empty, so any job is reachable by
      typing its name. The dropdown is untouched (still the discoverable list,
      still `backup`-first for the accidental-default rule). Read through
      `env:` rather than `${{ }}` inside the `run:` body — free text spliced
      into a shell is injection — and constrained to `[a-z0-9-]+` before it
      reaches the runner. Both properties are pinned by `jobs-yml.test.ts`.

- [x] **GTG-4 — the guess box has a type-ahead**, 2026-08-17, owner question
      ("if I put UNT and it's North Texas will that count?"). It already did —
      the route matches school and abbreviation, and an unresolvable guess
      costs no attempt — but nothing about the box said so. `matchSchools`
      (pure, tested) filters the 266 CFB schools as you type and shows each
      abbreviation beside its school. Absolutely positioned so the guess
      history does not move; tapping fills rather than submits, because six
      guesses is not enough to spend one on a fat-finger. A full dropdown was
      rejected: 266 rows on a phone, and it turns recall into recognition.
- [x] **GTG-5 — the "closing spread" clue was a shrug on every puzzle**,
      2026-08-17, owner-reported. `line_snapshots` holds zero rows for
      2023–25 (the backfill landed games, not lines), so the rung bought by the
      first wrong guess always read "no line survives for this one". Replaced
      by the home team's record coming in, computable for the first time from
      the 2,759 backfilled games. Owner chose to drop the spread outright
      rather than fall back to it, so every puzzle reads the same way.

- [x] **GTG-6 — practice rounds**, 2026-08-17, owner request ("a way to play
      for fun that won't count"). `/api/guess-game/practice`, stateless and
      **with no write in the file** — points come from `gtg_leaderboard()` over
      `gtg_guesses`, which only the daily route writes, so "doesn't count" is
      the absence of an INSERT rather than a rule to remember. Today's game is
      filtered out of the pool before the pick (`practicePool`, pure and
      tested against 300 seeds) so no practice round can spoil the shared one.
      The client holds the round and sends its own attempt count, which is
      safe only because nothing is scored — stated in the header so nobody
      copies the pattern to the daily. Reads are shared with the daily route
      via the new `src/lib/guess-game-data.ts`, extracted so the two cannot
      drift.
- [x] **GTG-7 — crests on the puzzle**, 2026-08-17, owner request. `TeamMark`
      (logo, colored-monogram fallback) on the type-ahead rows, the guess
      history, the clue that names the visitors, and the reveal. `GtgHint`
      gained an explicit `team` field rather than the client scraping a school
      name out of the clue text, and it only ever carries a team the clue has
      already given away — the home crest is gated on `done` alongside the
      name, since a logo gives away exactly as much. 264 of 266 CFB teams have
      artwork; the other two fall back to the monogram.

- [x] **GTG-8 — the puzzle read like a settings page**, 2026-08-18, owner
      request ("it should feel like a game, not a form"). Presentation-layer
      rewrite of `/guess-game`, mobile only, with the route, the payload and
      the model untouched. The final score is hoisted out of the clue list
      into a full-width scoreboard at 72px — the largest type on the screen by
      3x, where it was previously set at 14px in a table row. All five clue
      rungs render on load, the four unbought ones behind a lock and a dimmed
      bar, so a wrong guess is a visible trade rather than a surprise; the one
      a miss buys flips open over 300ms. A guess is now a crest, a name and
      three fixed-width chips (CONF / REGION / RECORD) instead of an emoji
      square and the trailing words "right conference". Six pips carry the
      count. Both end states are new (a gold burst and the winning crest on a
      solve, a card up from the bottom on a bust) and both hand off to a stats
      strip. The group pills moved off the top of the screen to head the
      board, which is what they actually select. Presentational parts live in
      `src/components/guess/` and practice shares them, so the two halves of
      the screen cannot drift apart. Verified rendered at 390px in both
      themes: no tap target under 44px, no horizontal overflow, all five
      animations wired and covered by the global reduced-motion clamp.

- [x] **GTG-9 — all three guess chips are real comparisons**, 2026-08-18,
      opened by GTG-8 and closed the same day on owner instruction. The
      redesign asks each guess to report CONF, REGION and RECORD against the
      answer and only CONF had data behind it. Both are now computed
      server-side and **stored** with the guess, so a reload shows the row you
      saw when you guessed and a GET does not re-derive six historical
      comparisons.
      **RECORD** compares the guessed team's record entering the puzzle's own
      kickoff against the home team's — the same cut, via one shared
      `recordFor`, because a full-season record measured against a mid-season
      one would light at random. Both halves must match.
      **REGION** is Census region (`src/lib/regions.ts`), derived from the
      modal state of the team's non-neutral home venues. Not from the
      conference: the Big Ten reaches both coasts and the ACC holds a
      California school, so a conference-derived region would be wrong about
      exactly the realignments a fan notices first. Neutral sites are excluded
      so a Dublin opener does not move a school.
      **No migration.** The marks ride in the existing `guesses` jsonb; a row
      written before today has no marks and reads "not compared", which is
      what it knows. The chip state stayed three-valued, so an unresolvable
      region (no home venue on file, no state on the venue) is still undecided
      rather than a dark chip claiming "not this". Practice scores the same
      three axes and still has no write in the file.

- [x] **GTG-10 — the record follows the account, not the browser**,
      2026-08-18, opened by GTG-8 and closed the same day on owner
      instruction. Streak, best solve and the solve distribution were folded
      into localStorage because no payload carried a per-day history; a second
      phone started at zero. `/api/guess-game` now folds the caller's own
      `gtg_guesses` rows into the payload. **No migration and no new definer
      function** — the route already reads that table through the service
      client scoped to the session's user, so this is one more read on a query
      path that was always the caller's own data, and a year of play is 365
      rows of three columns.
      The arithmetic did not move: `recordDay` is unchanged from the
      localStorage version and `gtgStanding` is that reduce with the rows
      sorted, which is why the edge-case tests (month boundaries, busts, gaps)
      carried over intact. Sorting is the route's job to get wrong and the
      fold's job to survive — `recordDay` refuses a day it has already passed,
      so a newest-first feed would report "played once", and there is a test
      for exactly that. Days still in progress are filtered out before the
      fold: counting today's two wrong guesses as a bust would zero the streak
      of anyone who opened the puzzle and walked away. The "Kept on this
      device" line is gone with the storage it described.

**Replacing Guess the Game** — owner request 2026-08-18: *"I like the concept,
but it's way too random. There's hardly any trivia around it and just trying to
randomly guess a team."* Two causes, both confirmed in the code. The deck
(`cfbDeck`) is every CFB regular-season final we hold, uniformly weighted, so
most days the answer is a game nobody watched. And the ladder (`gtgHints`)
carries almost nothing until the last rung: a final score narrows 266 teams to
266, and the visitors narrow it to one. GTG-8's presentation stays; the mechanic
under it is being replaced by **three** games, tried side by side —
**The Tape** (`/tape`), **Depth Chart** (`/depth-chart`) and **Chains**
(`/chains`). Owner also ruled: widen the archive to ~2015, implementation mode.

- [x] **BF-1 — the archive reaches 2015**, 2026-08-18. Migration **0067** seeds
      seasons 2015–22 (`is_current` false — a ninth `true` row makes
      `fetchCurrentSeasonWeek`'s `maybeSingle()` ambiguous and takes the slate
      down, which is 0063's point repeated because eight rows is eight chances).
      Week 0 dates are the real last-Saturday-of-August openers, checked against
      a calendar rather than derived. `backfillTargets` already discovers every
      non-current CFB season, so no job code changed to pick them up.
- [x] **BF-2 — conference is stored at kickoff, not as of today**, 2026-08-18.
      `teams.conference` is the CURRENT conference, so reading it for a 2016
      game files Texas under the SEC and Maryland under the ACC — a clue a fan
      spots instantly, and the same failure GTG-9 dodged by deriving region
      from venues. CFBD was already sending the right value
      (`CfbdGame.homeConference`, alignment at kickoff) and `backfillRows`
      dropped it. Migration 0067 adds `games.home_conference` /
      `away_conference`; the backfill and `sync-games` both carry them.
      **Deliberately not backfilled from `teams.conference`** — copying today's
      alignment into the column that exists to not be today's alignment would
      be unrecoverable, so NULL means "unknown at kickoff" and readers fall
      back explicitly.
- [x] **BF-3 — the archive has a market and polls**, 2026-08-18. `backfill-lines`
      and `backfill-rankings`, both dispatch-only for the same reason as
      `backfill-games` (a finished season does not change, so there is no
      cadence to be late for). Season-scoped endpoints — one CFBD call each per
      season, ~16 for the widening. This is what GTG-5 needed and did not have:
      the "closing spread" clue was a shrug on every puzzle because
      `line_snapshots` held nothing before 2026, and the rung was deleted
      rather than the data fixed. Rankings reuse `syncRankingsFor`, factored
      out of `syncRankingsJob` rather than copied.
      **The load-bearing detail is `captured_at`.** The closing line is "the
      last snapshot before kickoff", and the column default is `now()` — years
      after a 2016 kickoff, which would make every reconstruction invisible to
      every reader and present as a CFBD coverage problem. Reconstructions are
      stamped one hour before kickoff, carry `source = 'cfbd-backfill'` so a
      re-run deletes only its own rows and a real observation is never
      mistaken for one, and an hour's lead means a real `--burst` snapshot
      still wins the closing slot. Pinned by a test that runs the output
      through `consensusFromSnapshots` rather than by asserting the string.
- [x] **BF-4 — the widened backfill ran, and here is what landed**,
      2026-08-18. All three jobs green. **2015–22: 6,731 games**, every one a
      final and every one carrying its kickoff-time conference. Line coverage
      came in far better than estimated — **95–100% of games per season**
      against a guess of 55–70% — and polls landed 15–16 weeks a season,
      ~950–1,000 rows each. Total games 3,968 → **10,378**.
      **The number this item existed to answer: The Tape's eligible deck is
      8,902 games** — finals with a closing spread that is neither null nor a
      pick'em, a closing total the game did not land exactly on, and a poll
      actually published that week. The floor below which the five-question
      shape would have needed rethinking was ~400, so that decision is not
      needed. `TAPE_DECK_SIZE` stays 900, which is now the top ~10% by
      salience rather than most of what exists.
      **Salience verified against real data, which was the point of it.** The
      top of the deck, unprompted: Howard over UNLV as a 45-point dog, the 2018
      Rose Bowl in 2OT, Tennessee 52–49 Alabama, Kansas over Texas at +31, LSU
      32–31 Alabama in 2OT, Illinois over Wisconsin at +29.5, Ohio State's 2015
      loss to Michigan State. The golden-ordering test held up in production.
      **The `--force` gap is real and measured**: 2023–25 have `conf_filled` 0,
      exactly as predicted, because the workflow passes no `--force` and those
      seasons already had games. Harmless for The Tape and Chains; it narrows
      Depth Chart's `conference_in` facts to 2015–22. Queued as DC-3.
- [x] **DC-3 — the fact index is 95% one family, and the diversity cap did not
      hold**, 2026-08-18, found by measuring the real index rather than by
      review. BF-4 produced **2,424 candidate categories — and 2,306 of them
      are head-to-head**: 1,159 `lost_to` plus 1,147 `beat`, against 86
      `conference_in`, 19 `state`, 12 `ap_top10` and 1 `dome`. Two consequences
      the original generator got wrong, both invisible without the numbers:
      `DC_MAX_PER_KIND = 2` permitted two `lost_to` **and** two `beat`, a board
      of four categories that all read "played team X in year Y" — precisely the
      "one puzzle wearing four hats" failure the cap was written to prevent,
      since the two kinds are the same claim pointed in opposite directions. And
      a twelve-fact sample of a 95%-skewed index contains no other family more
      than half the time, so the cap could not fill the fourth slot anyway.
      Fixed by capping per **family** (`lost_to`/`beat` collapse to `h2h`) and
      by drawing family-by-family in a seeded round-robin instead of filtering
      a random sample — so a board reaches four *different* families whenever
      four exist, and the spread is structural rather than a hope about the
      index. `DC_ATTEMPTS` went 200 → **800** on a measured curve (86.7% →
      98.3% → 100% success over sixty days, 44 → 88 → 163ms per day): attempts
      are cheap now that nothing shuffles the index, and the alternative to one
      more attempt is a missing day. Pinned by a fixture that reproduces the 95%
      skew rather than an even spread, because the even spread is the case that
      already worked.
- [x] **SAL-1 — a salience score, so the deck stops being uniform**,
      2026-08-18. `src/lib/salience.ts` (pure) + `salience-data.ts` (reads).
      Terms: both teams ranked, a ranked team losing, an upset priced by the
      closing spread with a premium past double digits, rivalry and trophy,
      postseason and bowl name, a one-score finish ramped rather than a cliff,
      a capped shootout, neutral site. This is the half of the owner's
      complaint that no mechanic change fixes on its own — a better question
      about a forgettable game is still a question about a forgettable game.
      The weights are a judgement and are labelled as one; what the tests pin
      is the properties. **Total-nullability is the load-bearing one**: the
      archive is full of games with no line and no poll, and a NaN would make
      `Array.sort` order-dependent garbage and corrupt the deck silently. Then
      monotonicity per term, and a **golden ordering** over four real games —
      the only test that catches weights which are individually sensible and
      collectively wrong, which is what the complaint is actually about.
      Ranking is kept separate from eligibility so a game with no line does not
      both score zero and vanish with no way to tell which happened. Ties break
      on game id because all three new games pick content by rendezvous hash
      over this deck, and an order depending on the query's row order would
      hand different players different puzzles. Postseason is included, unlike
      Guess the Game's deck, where its absence was a side effect of a
      `season_type = 'regular'` filter rather than a decision.
- [x] **TAPE-1/2 — The Tape** (`/tape`), 2026-08-18. One game from the archive
      a day, named up front with crests, then five questions one at a time: who
      won · who was favoured · by how much · over or under the real closing
      total · was the home team ranked that week. The scoreboard starts blank
      and fills in as facts settle. Migration **0068**, `src/lib/tape.ts` (pure)
      + `tape-data.ts`, `/api/tape`, `/tape`, `TapePlay`.
      **Answers are frozen at generation**, which is `six-pack.ts`'s closure
      rule applied a step earlier and coming out stronger: a question is minted
      only if its answer is already computable, so there is no pending state, no
      settler returning null, and no re-grade. A corrected poll row landing next
      season cannot restate an answer somebody was already scored against.
      **"No going back" is server-enforced** — a POST whose `idx` is not the
      next unanswered one is a 409 — because later questions become answerable
      once earlier ones settle, and the chain between them is most of what makes
      the round interesting.
      **What it deliberately does not claim**: an anti-spoiler property. The
      fixture is named, so every fact about it is public — `games`,
      `line_snapshots` and `poll_rankings` are all anon-readable (0011) and the
      answers are on the open internet besides. Withholding the score until the
      round is over is worth doing; calling it a guarantee would be a lie. Guess
      the Game's contract worked because the game's IDENTITY was hidden.
- [x] **PUZZ-1 — the generator has a watchdog lane**, 2026-08-18.
      `daily-puzzles` banks `QUEUE_TARGET` days ahead and the run FAILS below
      `QUEUE_FLOOR`, so queue depth is the health metric. This is GTG-1's
      lesson made structural: Guess the Game computed its puzzle on read, so
      there was no cadence, nothing could be late, and an empty deck went
      unnoticed for weeks. A transient error with a fortnight banked is now a
      green run carrying an error string; a generator broken for ten days is a
      red one, days before any player sees an empty screen. Rendezvous
      selection did not go away — it moved inside the generator, so the same
      day still yields the same puzzle for everyone.
- [x] **DC-1/2 — Depth Chart** (`/depth-chart`), 2026-08-18. Sixteen teams,
      four hidden groups of four, four mistakes. Migration **0070**,
      `src/lib/depth-chart.ts` (pure) + `depth-chart-data.ts`,
      `scripts/lib/dc-facts.ts`, `/api/depth-chart`, `/depth-chart`,
      `DepthChartPlay`.
      **The only one of the three with a real hidden answer.** The Tape and
      Chains both name what they are about, so neither can promise secrecy —
      every fact in them is public. Here the hidden thing is not a fact but a
      GROUPING, and no amount of looking up tells you which four categories
      today's sixteen tiles were drawn from.
      **The validator is the whole build.** A grid is fair only if exactly one
      partition satisfies it. `countPartitions` decides that exactly, as a DFS
      over (tile, remaining capacity per group) — 16 x 5⁴ states, sub-
      millisecond, and it runs at generation. It early-exits at two; caching a
      truncated count is safe because a truncated value is always ≥ the limit,
      so the answer is exact below it and "at least two" above, which is the
      question being asked. Tested against the case a naive "any tile in two
      categories is ambiguous" heuristic gets wrong: an overlap the capacities
      still resolve.
      **The external-ambiguity promise is bounded and written into 0070's
      header**: no fact stored in `dc_facts` covers exactly four of the sixteen
      tiles beyond the intended four. A player may always notice that four of
      them are in Ohio; NYT's Connections has the same hole. If that proves too
      weak, the fix is to widen the index, not to weaken the validator.
      **One refinement was needed to make it usable at all** — see the
      changelog. Rejecting on the count alone threw away about three quarters of
      otherwise-fair grids, because a dense index almost always has some fact
      lying exactly over one of the chosen groups. A rival whose four tiles ARE
      an intended group is corroboration, not ambiguity.
      Facts are materialised rather than evaluated, so the owner can read
      `dc_facts` and see exactly what the game believes. `conference_in` reads
      `games.home_conference` (BF-2, alignment at kickoff) and never
      `teams.conference` — "were in the Big 12 in 2016" from today's alignment
      would list Texas and omit Missouri, which is the most obviously wrong
      thing this game could say.
      A day the generator cannot solve is a MISSING day, not an unfair one: an
      unfair board marks a correct player wrong, which is worse than the problem
      being fixed. The queue floor turns a run of those into a red job days
      before anyone sees a gap. Generator success rate is pinned by a test over
      sixty days.
- [x] **CHAIN-1/2 — Chains** (`/chains`), 2026-08-18. A fixed daily run of
      higher-or-lower over the archive: two games side by side, which had more
      points / was won by more / had the bigger favourite. Keep calling until
      you miss; run length is the score. Migration **0069**,
      `src/lib/chains.ts` (pure) + `chains-data.ts`, `/api/chains`, `/chains`,
      `ChainsPlay`.
      A comparison cannot be the thing the owner complained about — there is no
      space to guess into, it is one in two every time, and the only thing that
      moves you off the coin flip is knowing something.
      **The deck is ordered by decreasing gap**, normalised per kind, and that
      is the load-bearing piece: a run of coin flips is a geometric random
      variable and says nothing about the player, so easiest-first is what
      turns run length into a ladder. Card one is a blowout comparison; card
      fifteen is two numbers a point apart.
      **Ties are refused at generation rather than voided at play** — six-pack
      grades a push as `void`, and a run has nowhere to put one, since there is
      no slot between "kept going" and "stopped". Refused by the generator and
      again by a check constraint.
      The deck is the answer key AND the future of the run, so `chains_cards`
      carries no select policy and the route ships exactly one face-up card.
      The rest arrives only once the run ends — which is the payoff, not a
      leak: "you stopped on card nine, here is what ten through twenty were" is
      the reason to come back.
- [x] **PRAC-1 — practice rounds for all three**, 2026-08-18, owner request
      after playing the dailies ("is there a practice mode for each so I can
      play today?"). Guess the Game has had one since GTG-6 and the three
      replacements shipped without; that was an omission, not a decision.
      Migration **0071**, `src/lib/practice-data.ts`, three routes under
      `/api/*/practice`, and the same three play components with a `practice`
      flag.
      **Stored, not generated per request**, which is the whole design question.
      GTG's practice re-derives its puzzle from a client seed because cutting a
      hint ladder is free; none of these three is that cheap. The Tape and
      Chains both draw from the salience deck — eleven seasons joined to polls
      and lines, a once-a-day read. Depth Chart is worse than heavy, it is
      *unbounded*: a fair board takes up to 800 validated draws, and an unfair
      board is not an acceptable fallback. So `daily-puzzles` tops the pools up
      alongside the queue using the same generators and the same validator, and
      a practice board is therefore exactly as fair as a real one — the property
      a cheaper practice path would have quietly lost.
      **There is no write path in any of the three routes, and a test reads the
      source to prove it.** Practice progress is supplied by the client, which
      is safe for one reason only — nothing is scored — and that stops being
      true the moment one of those files learns to write. Asserted against the
      source rather than behaviour, because a write added down an untested
      branch would pass every behavioural test in the file.
      **Two holes closed during the build, both in the first draft.** The GET
      handlers originally took progress on the query string, so
      `?solved=a,b,c,d` would have revealed every Depth Chart label and
      `?length=5` would have handed over the Chains deck. Progress now arrives
      only on POST and is *replayed* server-side: `solved`, `mistakes` and run
      length are conclusions the server draws, never values it accepts. Both are
      pinned by tests that ask for the leak explicitly.
      Practice renders through the same components as the dailies rather than
      copies, because the practice routes return the identical payload shape —
      a near-copy of a board is how practice ends up practising a slightly
      different game.
- [x] **DC-4 — Pass B rejected 85% of grids over rivals nobody could see**,
      2026-08-18, found by the first real `daily-puzzles` run going red.
      **The queue floor worked**: Tape and Chains filled 14 days and 30 practice
      rounds each, Depth Chart managed **one** board (Aug 23 — not even today's)
      and the job failed on `daysQueued < 4`, five days before anyone would have
      hit a gap. That is the lane GTG-1 could never have.
      The histogram named the cause: **`rival_category` 9,555 of ~11,200
      rejections (85%)**, against `ambiguous` 941 and `too_easy` 92. Pass B
      rejected any grid where *any* of the 2,489 stored facts covered exactly
      four tiles — and with 2,306 head-to-head facts over 266 teams, some fact
      does on essentially every grid.
      **The mistake was conceptual, not a bad threshold.** "These four all lost
      to Vanderbilt in 2019" is not a red herring: nobody scanning sixteen
      school names spots it, so it can never be submitted by mistake. Only a
      *visible* grouping can — geography, conference, a poll finish, a dome —
      and there are 118 of those. Checking the other 2,306 protected the player
      from nothing and cost the game its queue. `DcCategory` now carries
      `spottable` and Pass B checks only those. Measured after: **100% success
      at every attempt budget**, `rival_category` down to ~5% of rejections,
      15ms/day at 200 attempts (`DC_ATTEMPTS` stays 800 — the headroom is nearly
      free and this is exactly the surprise it insures against).
      **The fixture was the real failure, and it is rebuilt.** It reproduced the
      95% head-to-head skew but not the density: 1,268 facts over 120 teams with
      members on an arithmetic stride, so every set overlapped every other
      evenly. Real facts CLUSTER — the teams that lost to Georgia in 2022 are
      largely the SEC that year — and clustered sets collide far more often. It
      now matches the live counts (2,306/86/19/12/1 over 266 teams) and draws
      from overlapping clusters. **A fixture easier than production is worse
      than no fixture: it reports a number nobody should act on.**
      New regression: a test asserting no single rejector exceeds half the
      histogram. One rejector swamping the others means the generator is
      fighting the index rather than filtering it, and it moves long before the
      success rate does — it would have caught this before the queue floor did.
      **What this gives up, recorded rather than glossed**: a player who looks
      up results could construct a grouping the game rejects. 0070's promise was
      only ever about stored facts; it is now stored facts a player could see
      unaided.
- [ ] **TRIAL-1 — the arcade fold, once.** The three trial games deliberately
      do **not** feed `arcade.ts` while the trial runs, and Guess the Game is
      left running untouched as the control. `weeklyCeiling()` equalises each
      game's weekly ceiling into [60,70]; adding three and later removing two
      would re-score a live cumulative board twice, and `arcade.ts`'s own
      header says a total that decreases is one nobody trusts. One commit at
      the end picks the winner, retires the rest and moves the ceiling once,
      with the measured distributions recorded.

**Arcade calibration**
- [ ] **UX-41 — re-check the arcade weights after Week 6.** The four weights
      in `ARCADE` equalise each game's *theoretical* weekly ceiling into
      [60,70], which is the right thing to pin before any data exists but is
      not the same as equalising what people actually score. If by Week 6 one
      column dominates every total, the ceiling was the wrong invariant and
      the weights should be refit against observed medians — recorded in the
      changelog either way, including "no change". `weeklyCeiling()`'s test
      is what makes such a change deliberate rather than incidental. Related
      and cheap if it ever matters: crew-wide trophies would need a definer
      aggregate over `gtg_guesses` exposing min-attempts-on-solve, which is
      the only reason the shelf is viewer-only today.

**Round 3 — the Games section** — owner request 2026-08-17: the R2-C games
were undiscoverable (URL-only plus a 12px line on the hub) and every board
was site-wide, so there was no way to compete inside a pool. Built on
`claude/games-section`, per `docs/ROADMAP.md` §10.

- [x] **R3-E1** The Games tab, hub and group scoping. `/games` (loader +
      `GamesHub`, the `HomeHub` split), `src/lib/games-scope.ts` (pure
      precedence + the roster read), a pool picker on all four game surfaces,
      and all three boards roster-scoped. **No migration** — the roster IS the
      scope, exactly as `betting-groups.ts` says of `bets`: you play once and
      your result ranks in every pool you're in. Nav gains `overflowOnly`,
      Games takes the fifth bottom slot, `/edges` moves to the More sheet
      (UX-33, answered above). The hub's 12px games line became a 64px row —
      it had been under DESIGN.md's 44px rule since R2-C shipped it.
- [x] **R3-E2** The Six-Pack — migration 0062 (`six_pack_slates`/
      `questions`/`entries`; **no `locks_at`, no `group_id`, no rollover
      counter** — all four derived), `submit_six_pack` RPC taking all six at
      once with seven refusals, pure rules in `src/lib/six-pack.ts` (the
      closure rule: every question settles from the slate's own games), the
      `six-pack` job with a repair path, `/six-pack` + `SixPackForm`, and the
      watchdog's weekly+seasonal lane. Crons `0 17 * * 2` (generate) and
      `30 14 * * 0,1` (grade) landed with their `jobs-yml.test.ts` route
      assertions in the same commit. ⚠️ 0062 applies to production BEFORE the
      E2 deploy — the page selects `six_pack_questions`. Dispatch `six-pack`
      once at merge.
- [x] **R3-E3** Arcade standings and trophies — `src/lib/arcade.ts` (weekly
      ceilings equalised into [60,70]; imports `streakFold` and consumes the
      GtG points column rather than re-deriving either), `src/lib/trophies.ts`
      (derived predicates, never stored), sections on `/games` and the group
      hub for all three group kinds. **No migration.** The four component
      columns render beside every total — a sum with no breakdown invites the
      question it cannot answer — and there is no participation floor, because
      a floor makes a November joiner literally unrankable; `n` and `perWeek`
      answer the same question without hiding anyone. The trophy shelf is the
      **viewer's own**: `gtg_guesses` is own-rows-only under RLS (0059), so a
      shelf rendered for another member would silently omit Ice Cold, and a
      badge that quietly fails to appear is worse than no shelf. Re-check the
      weights against real numbers after Week 6 — **UX-41** below.

**Two doors into a group** — owner request 2026-08-18: "I want to be able to
add people to groups by name along with join code." The code was the only way
in, and it is three steps of ceremony (send it, read it, type it) between an
admin and somebody who already has an account on an invite-only site. The code
stays — it is the only path for a person the admin cannot see yet.

- [x] **GRP-1** An admin adds a member by name. Migration **0064**:
      `search_group_candidates` (admin-gated, membership state carried rather
      than filtered, `%`/`_` in the query escaped, two-character floor so a
      keystroke is not a directory dump), `add_group_member` and
      `add_group_member_by_name`. The insert is `join_group`'s minus the code
      and the throttle, and it keeps `join_group`'s role rule from SEC-02
      (0038): an admin removed you, so the role does not come back with you —
      one rule, two doors. **`display_name` is not unique** (0001:181) and never
      has been, so the typed-name path refuses a shared name instead of picking
      a person; the search resolves to an id, which is what the UI's Add button
      sends. No throttle and no new boundary: unlike `join_group`, the caller is
      exercising a privilege they demonstrably hold, and the worst case is a
      wrong name added to a group they already run. 23 DB assertions
      (327 → 350), 6 component tests (1292 → 1298).
      ✅ **0064–0066 applied to production 2026-08-18**, in order and ahead of
      the deploy — they only add functions, an enum value and a settings row,
      so all three are inert against the running code. See the Database row in
      §1 for what was verified afterwards.
- [x] **GRP-1b** `/groups/[slug]/settings` stopped redirecting the other two
      kinds. It rendered pick'em's board and so refused betting and survivor
      groups outright, which meant *their* admins had no page for the roster,
      the name, the visibility, the join code or archiving — every RPC existed
      and nothing called them. The board load is now a `loadBoard` split that
      runs for a pick'em admin only (it was fetching the slate for plain
      members too), and `GroupAdmin` hides the two pick'em-only controls: a
      betting group has no picks to hide and `set_group_leagues` refuses it a
      league scope. Both homes gained the Members link they never had.
- [x] **GRP-2** Being added tells you so. Migrations **0065/0066** — the
      `added_to_group` kind and its seeded row, split for the reason 0032/0033
      and 0036/0037 were: Postgres refuses to use a new enum value in the
      transaction that adds it. **`default_enabled` true**, unlike bad beats:
      the firehose argument is about volume, and this fires a handful of times
      ever and is always about you — shipping it silent would miss exactly the
      people who never open the notification settings. The copy names the admin
      (`{{admin}} added you`), because "you were added to Saturday Boys" reads
      like something the site did, and a person is who you ask about it. Sent
      from the server action inside `after()` so a push does not sit in front of
      a roster that has already changed, and it throws nothing back — a
      notification that failed to send is not a membership that failed to
      happen. Subject is the group, so it fires once per person per group, ever;
      a re-add a season later is silent, which is the trade the receipt table
      makes everywhere else. Also fixed in passing: `updateNotificationSetting`'s
      allowlist never carried `watchdog`, so 0037's "editable from /admin like
      every other kind" had been false since it was written. 4 DB assertions
      (350 → 354), 3 unit tests (1298 → 1301).

**Owner report 2026-08-18, minutes after GRP-1 shipped** — "I had added hayden,
i assume successfully, but it didn't pop anywhere that he was in the group. I
want a member roster." The add had worked: the membership row was written at
03:18:49 and the GRP-2 notification fired and recorded `skipped — no devices`,
which is correct for someone who has never installed the app. What was missing
was any screen that says so.

- [x] **GRP-3** A plain member roster on every group home. Every kind already
      listed its members and every one of them did it *through* something —
      pick'em ranks by record, betting by units, survivor by who is still alive
      — so a person with no picks, no bets and no entry sat at the bottom of a
      leaderboard reading like a rounding error rather than like a member. The
      new `GroupRoster` section is names, who runs the place, and when each
      person came in, and it is last on the page because it is a reference, not
      something anyone glances at during a game. `joinedLabel` says "joined
      today" / "joined yesterday" for the recent days and a date after that,
      compared **by calendar day in the group's timezone** rather than by
      elapsed hours — someone added at 11pm was added today, not twenty-three
      hours ago, and the one person who can check that is the person it is
      about. The same label now rides each row of the settings roster too,
      because that is the screen the admin is standing on when they add
      somebody. The member count in each header stopped being a dead end and
      links to it. `fetchGroupMembers` carries `joined_at`; **no migration** —
      the column has been on `group_members` since 0020. 9 tests
      (1301 → 1310).

**Owner report 2026-08-18, with a screenshot** — the Degens page reading "0
bettors" and "MEMBERS · 0 people" while the add box refused hayden as *already
in this group*. Both were right: the membership existed and the roster query
could not read it.

- [x] **GRP-4** The roster query has returned nothing since **2026-08-13**.
      `group_members` has two foreign keys to `profiles` — `user_id` (0020) and
      `removed_by`, added by **0038** — so PostgREST could no longer tell which
      relationship `profiles!inner(…)` meant and answered **PGRST201** instead
      of rows. Reproduced against the live API before touching anything, and
      fixed by naming the constraint:
      `profiles!group_members_user_id_fkey(id, display_name)`.
      **Five days, and the whole product's idea of who is in a group.**
      `fetchGroupMembers` feeds pick'em standings, the betting sheet and its
      header count, survivor standings, the week grid, the picks page, the
      arcade and the settings roster — every one of them has been rendering an
      empty list confidently. It is also why GRP-3's brand-new roster shipped
      empty, and why GRP-1 looked like it had not worked.
      **The reason it lasted five days is the second fix.** The function did
      `const { data } = await …` and returned `[]` on error, so a broken query
      and an empty group were the same answer. It now throws: a group always has
      at least one member (the keep-admin trigger, 0020), so no rows is never
      truthful here, and a page that renders a roster it could not read is
      telling the reader something false. An error page is worse to look at and
      better to have — somebody reports it the same day.
      Guarded by two tests that read the request string, because nothing
      mockable can see PostgREST's parser; both were checked failing against the
      pre-fix source. `group_members → profiles` is the **only** pair in the
      schema with two FKs to the same table that anything embeds — audited, not
      assumed. **No migration.** 3 tests (1310 → 1313).

**Fun Mode — opt-in pageantry (FUN-1…FUN-12)** — owner request 2026-08-20:
"this needs to be an app that feels like Football Season… immersion of the
pageantry of college football… optional toggles… not corny or cheesy or AI
slop." Eight pieces picked from an offered set, all behind per-piece toggles
under one master switch at `/me`, everything **off by default**. The owner
explicitly exempted these opt-in surfaces from "motion means money" and, in
exactly one place, from the no-new-fonts rule — recorded as a decisions-table
row in the changelog, not silently violated. Still binding everywhere:
`prefers-reduced-motion` (every fun-mode animation is plain CSS, so the global
clamp flattens all of it), league rules (The Panel flips only picks RLS
already shows), brand voice, and no layout shift for content (atmosphere is
backgrounds and overlays). Taste gate: the four judgement-heavy pieces have
standalone mockups in `public/design/fun-{cover,light,signs,panel}.html`,
openable on a phone.

- [x] **FUN-1** Infrastructure. `src/lib/fun-mode.ts` (the `client-store.ts`
      idiom: localStorage `slate-fun`, `useSyncExternalStore`, defaults
      master-off/pieces-on so one switch delivers the whole show),
      `FunModeSettings` on `/me`, and a pre-paint script in `layout.tsx`
      beside the theme's so the CSS-gated attributes (`data-fun-light`,
      `data-fun-broadcast`, `data-fun-rivalry`) never flash on. Preview
      overrides `?funday=sat|sun` and `?daypart=…` pose a gameday on a
      Tuesday. 15 unit tests (fun-mode + stubs).
- [x] **FUN-2** Fall light engine. `data-daypart` set by `FunAtmosphere`
      (timeout-to-boundary, no interval; catches up on `visibilitychange`),
      one fixed layer behind the page per daypart — dawn haze off `--push`,
      flat noon off `--text`, the 3:30 golden hour off `--accent`/`--edge-c`,
      under-the-lights beams off `--text` — every wash a color-mix of
      existing tokens, no new colors. Light theme keeps only the evening dim.
- [x] **FUN-3** Weather on the glass. `WeatherGlass` renders the stored
      forecast on the pane — rain/snow strips (plain CSS sweeps, no canvas,
      no rAF, index-derived positions so SSR agrees with the client), wind as
      drift, a still frost rim below 25°. Scoped to the game header and to
      live/pinned slate cards only; reduced motion gets a static streak
      texture. Demo poses it on the live rivalry card.
- [x] **FUN-4** Broadcast package. Under `data-fun-broadcast`: status swaps
      wipe (`bug-wipe`) instead of dissolving, the field-strip ball *travels*
      between snaps, scores slide in (`bug-pop`), and the situation line
      becomes a lower third with the possession team's color as its end cap
      (`live-sit` + `--tc`, set by `LiveSituation`).
- [x] **FUN-5** Rivalry takeover. `data-rivalry` + both team-color vars on
      the card article; under the flag the card splits into the two colors at
      a chalk-stitched seam and the trophy's name sits above the matchup in
      the brand display face. No motion — banner craft.
- [x] **FUN-6** Pennants. Starred + favorite teams hang as felt clip-path
      pennants over the gameday slate; tapping one pins that team's game to
      the Focus row, so the decoration is also the fastest Saturday setup.
- [x] **FUN-7** Ticket stubs. `src/lib/stubs.ts` derives a stub per fully
      graded week of picks (void-only weeks buy nothing; an ungraded pick
      holds the week back; a re-grade reprints) — the trophies idiom, nothing
      stored. Shelf on `/me`.
- [x] **FUN-8** The Cover. `GamedayCover` on `/`: a gameday program cover —
      masthead in Graduate on `.brand-surface`, issue line (Vol. year ·
      No. week), the marquee matchup as the cover story via the slate's own
      `pickHero` over one `/api/slate` fetch, first kick and game count —
      once per gameday per device (`slate-cover-seen`; `?funday=` previews
      never stamp). Escape/tap dismisses; body scroll locked while up.
- [x] **FUN-9** The Panel. Crew picks for the Game of the Week turn over as
      staggered 3D flips, last chair gets the long beat; "Run it back"
      replays; one animated showing per session. Theater over `crewPicks`
      that RLS already reveals — a hidden-picks group has nothing to flip
      until kickoff, by construction.
- [x] **FUN-10** Crowd signs. Migration **0075** (`crowd_signs`: one row per
      season/week/member, 80 chars, `authenticated` read, own-row writes — a
      deliberate, bounded free-text surface; the header says why it does not
      reopen "reactions, not a chat room"), `setCrowdSign` action
      (upsert-in-place, empty body takes the sign down), and the wall over
      the slate Friday–Sunday: marker on inverted chalk, tape strip, a degree
      of lean. The marker face (`Permanent_Marker` via `next/font`) is the
      one font exemption. ✅ **0075 applied to production 2026-08-20** via
      the Supabase MCP alongside PR #103, and read back rather than trusted:
      74 files / 74 recorded rows in sync, RLS enabled, exactly 4 policies
      (crew-visible SELECT, own-row INSERT/UPDATE/DELETE), **0 anon
      policies, 0 TRUNCATE grants** to either API role. Ordering was free as
      designed — nothing running reads the table until the PR deploys.
- [x] **FUN-11** The Rundown. First slate load of a gameday session: kickoff
      windows arrive as a broadcast rundown — title card slides in, cards
      cascade on their existing stagger — ~1.2s total, once per session
      (`useRundown`, the no-hydration-complaint store shape).
- [x] **FUN-13** The pulse. Live cards breathe — one ring painted once on
      `.card-live::after`, opacity-only (`fun-breathe`), cadence from
      `--pulse-cycle` set inline by GameCard via `pulseCycle()` (5.2s base,
      2.8s red zone, 1.8s under two; `underTwo` hoisted from GameCard into
      `kick.ts`). Scoped by `.card-live`, so <15 cards breathe on the
      busiest slate — the 8fps aura lesson was 70 blurred layers moving;
      this is unblurred fades. Companions: a touchdown floods the scoring
      team's end zone (`isTdDelta` rides the card's existing score diff —
      one detector; `lastScore` was rejected as the key because realtime
      rows don't carry it and it lags ~30s behind the poll), and
      in_progress → final exhales the aura once (`data-exhale`, the flare
      idiom) before `card-final` dims it.
- [x] **FUN-14** News ripples. (a) A scheduled → live flip "takes the
      field": one team-color sweep + the field strip wiping in — detected on
      the actual transition via a prev-status ref, never on mount. (b) The
      ticker wave: the chip whose score changed flashes and ≤2 neighbors
      echo at 80ms steps (`detectWave` runs in the data-arrival handlers,
      not an effect; an inner keyed span, never re-keying the focused Link;
      a track-space traveling gradient was rejected — it fights the
      marquee's transform loop). (c) Momentum surge: `probSurge` (≥8-point
      swing) sweeps a shimmer across `WinProbBar` toward whoever gained —
      the widths already transition; the shimmer is the announcement.
      (d) The drive trail: `drive-trail.ts` folds observed ball spots
      (possession change resets, dedupe, cap 5) into fading ghost dots on
      the field strip — real history only, statically placed, the
      adjust-state-during-render pattern so nothing cascades.
- [x] **FUN-15** View transitions. **Next 16.3.0 needs no config flag** —
      the App Router ships React canary, which exports `<ViewTransition>`;
      but the installed react@19.2.8 (what vitest resolves) does not, so
      everything goes through `src/lib/react-vt.tsx`: the real component in
      the app, a props-ignoring passthrough under tests. Card → game page
      morph via shared `game-hero-<id>` names (`default="none"` load-bearing;
      pinned games carry no name — they render twice and duplicate names
      make the browser skip; cold forward taps suspend into `loading.tsx`
      and get the enter instead of the morph, the API's designed
      degradation — back nav morphs reliably). Week changes slide like
      program pages: `startTransition` + `addTransitionType` in
      `changeWeek`/popstate (the selector is client state, not a router
      nav), grid keyed by `(seasonType, week)`, direction from
      `weekDirection()`; the sticky bar and ticker sit outside the wrapper
      so they anchor, and scroll is untouched by construction. The global
      reduced-motion clamp cannot reach the `::view-transition-*` pseudo
      tree, so a sibling rule zeroes those durations under the same media
      query. No `document.startViewTransition` anywhere.
- [x] **FUN-16** The Sign-Off — the Gameday Arc's closing beat, owner
      direction 2026-08-20 ("come up with some direction"): the day now has
      a shape — the Cover opens it, the slate and the Jumbotron carry it,
      and this closes it. After 9pm local on a gameday, once finals exist
      and NOTHING is still live (a goodnight over a live game would be wrong
      twice), the site signs off: "That was Saturday." — tonight's upset (a
      top-15 team beaten by someone ten spots worse) or the closest call,
      the finals count, how many the viewer had a piece of. **Action counts,
      never results** — pick'em grades land with Sunday's job, so a
      Saturday-night record would be a guess wearing a number, and the copy
      says the recap tells the whole story. Shares the Cover's toggle (the
      bookends are one ritual), its once-per-gameday stamp, and its
      `/api/slate` diet; `?funday=sat&daypart=lights` poses it un-stamped.
- [ ] **FUN-12** The taste pass. Owner opens the four mockups and `/demo`
      (plus `/slate?funday=sat&daypart=golden` with the master switch on) on
      a real phone and keeps, redirects, or kills each piece — "not corny" is
      the bar and the owner is the judge. Now also covers the three Motion
      toggles (FUN-13…15): the pulse and ripples against a live game (NFL
      preseason works), the card morph via back-nav, and the week slide.
      (**0075 is applied** — see FUN-10.) Record the verdicts in the
      changelog, including anything killed.

**Round 5 — best-in-class surfaces** — owner request 2026-08-20 ("What else
should we add? Come up with best-in-class ideas"), three picked from an
offered four (swipe + instant nav declined this round). **Features, not
costume** — none sits behind a Fun Mode toggle, by decision recorded in the
changelog: the Jumbotron and Wrapped are destinations you deliberately
enter, Game Flow is information beside MovementChart. No migrations; the
model untouched (read-only `liveWinProb`/`fractionRemaining` imports).

- [x] **R5-A** The Jumbotron. `/jumbotron` — the leave-it-running stadium
      board on `.brand-surface`: featured game at `.scorebug` scale with
      `LiveSituation` reused whole, the other live games on a ≥44px rail,
      the empty state a next-kickoffs board. Rotation is the pure reducer in
      `src/lib/jumbotron.ts` (rank extends the ROADMAP §12 whip-around
      recipe; ~20s dwell; red zone or a closing one-score game jumps the
      queue; round-robin in rank order so every game gets air) — 13 tests.
      Wake lock via `src/lib/use-wake-lock.ts` (navigation is the gesture,
      first-tap retry, re-acquire on visibilitychange; iPhone has no element
      fullscreen, so wake lock is the load-bearing half and the installed
      PWA is already chromeless). Data: the Live view's own 30s heal poll —
      **and a finding recorded here: the cross-league Live view's realtime
      subscription has been effectively inert** (placeholder seasonId/week 0
      from `fetchLiveSlate`; the poll was always the backbone). Fixed
      honestly for this surface with an additive `SlateData.buckets` field
      (the per-(season, week) list `fetchLiveSlate` already computes) and
      one refcounted channel per bucket. Entries: a "Jumbotron" link on the
      slate's control bar while `liveCount > 0` (plain `<a>`, the SportToggle
      posture) + a More-sheet row (`overflowOnly`; nav test extended
      deliberately). `/demo/jumbotron` poses the three sample live games,
      network dead. SlateView untouched beyond the entry link — its fragile
      state machine (UX-36b) was not the place to bolt a rotation onto.
- [x] **R5-B** The Game Flow river. `src/lib/game-flow.ts` (13 tests):
      `pregameMarginFor` (CFB frozen-model-first, market fallback; **NFL
      market-only by design** — SPEC §10.5, and the caption says "market
      prior"), `gameFlowPoints` — the pregame anchor, every clocked scoring
      play at its stored score-AFTER, synthetic ~2-game-minute samples
      between plays holding the standing score (computable decay, not
      invention), OT in a compressed band past x=1 (`fractionRemaining`
      flattens OT, so order spaces it), the terminal point pinned to the
      outcome (a final is a fact; an NFL tie pins to 0.5), unclocked plays
      counted but never drawn — and `flowExtremes` for the caption's flip
      count (and the recap, later). `GameFlow.tsx` is the MovementChart
      idiom: server SVG, no client JS, the 50% line the one loud gridline,
      quarter boundaries, team-color banks above/below the chalk curve,
      scoring dots in the scorer's color with a ground ring, identity at the
      poles in text ink. Mounted on `/game/[id]` for finals, above
      ScoringTimeline (the chart's data table). Renders nothing without
      clocked plays or a prior. Live-game flow is a noted follow-up, not v1.
      **Verifiable today**: NFL preseason finals since Aug 14 carry
      `scoring_plays` and exercise the market-prior branch; CFB verifies
      Aug 29–30.
- [x] **R5-C** The Slate Wrapped. `/wrapped` — full-viewport `.brand-surface`
      story on native scroll-snap (no hijacking), one fact per card in
      `.scorebug` mono, each card sharing as a 1080×1350 image.
      `src/lib/wrapped.ts` (11 tests) mints only what the data supports: the
      record and the ledger (`tally`, League Rules), high water
      (`cumulativeUnits` peak), best call (biggest dog that cashed, else
      top-CLV winner), the contrarian (sole side + a played game + a win),
      the heater (kickoff-ordered win run ≥3; pushes are no action), the
      worst beat (`cover_flips` joined to the viewer's losing sides,
      smallest `seconds_left` wins, `last_play` verbatim), the truth serum
      (avg CLV at n≥10, framed honestly in all four quadrants), and the
      crew finish (`tallyBy` + `byLeagueRules`, the standings' own rank).
      **Not derivable today and deliberately absent**: player stats,
      time-watched, per-quarter splits. Loader (`wrapped-data.ts`) uses the
      home.ts query shapes — RLS-visible group picks, own bets, one
      games/teams pass for labels — **no definer functions, no service
      role**. Gated by `wrappedUnlocked` (CFB schedule empty + a postseason
      final); `?preview=1` renders **fixtures only**, never partial real
      data. Share: a `kind: "wrapped"` discriminated branch on
      `/api/share-card` (the bets payload carries no kind and parses exactly
      as before — its route test unchanged and green) + a brand-hex satori
      layout. A teaser card appears on `/me` once bowl finals exist.
      **Fixture-verified only until January**, stated plainly.

**Seats and the extreme survivor race** — owner request 2026-08-28: "add
people to a group that don't have logins at the moment and pick for them as an
admin and then have me assign the alias of the name … I do a pickem with my
dad and uncles, Jeff, John, Greg and may take them a week to get on board",
and "toggle an option to pick multiple teams per week, but if one loses you're
out … a fun version of first to 100 without getting one wrong … maybe make
another group format called extreme survivor." Full reasoning and numbers in
the changelog's Aug 28 entry.

- [x] **SEAT-1** A member without a login. Migration **0081**: a seat is a
      real `profiles` row under the admin's alias, backed by an `auth.users`
      row that can never sign in — no password, an `@managed.invalid` address,
      and the invite allowlist opened for exactly one statement inside
      `create_managed_member` rather than a bypass flag a signup could set.
      `managed_members` records whose group each seat is; the candidate search
      and `add_group_member` both refuse unclaimed seats, so a seat never
      leaks into another group. Rename is `rename_managed_member`, admin-only.
- [x] **SEAT-2** The admin picks for the seat. `p_for` on `make_pick`,
      `remove_pick`, `make_survivor_pick`, `remove_survivor_pick`, resolved in
      one place (`acting_user`): null is yourself, non-null is admin-only and
      must name an unclaimed seat still on the roster. Every other rule binds
      the seat as it would anyone. Two RLS policies let admins read a seat's
      pregame picks under the blind — the admin entered them, and a board that
      hides them reports the tap as failed. UI: "Picking for" switcher
      (`?for=`, resolved server-side against the roster) on the pick'em board
      and the survivor home; share sheet withheld while acting, since it
      speaks as "me".
- [x] **SEAT-3** The hand-over. `claim_managed_member` moves the membership
      row and every pick to the real account and marks the seat claimed;
      refuses an account already in the group, another seat, or an account
      with picks from an earlier membership in this group — merging two pick
      histories has no right answer a function should invent. The claimed
      seat's profile and auth row remain as an inert husk, recorded in §6.
- [x] **SEAT-4** Apply **0081/0082** to the live project **before** the deploy
      carrying this code. Ordering is not free in that direction: the new
      actions name `p_for`/`p_format` arguments that do not exist until the
      migrations run, while the old build's 4-argument named calls still match
      the recreated functions (defaults fill the new parameters) — so
      migrations first is safe and deploy first is not.
      ✅ **Applied 2026-08-28, in order, ahead of PR #160's merge** — 0081 via
      the migration tool, 0082 the same way after an owner approval (the
      session's permission gate refused the `drop`-carrying statement until
      the owner said yes; the interim state, 0081 live under the old build,
      was verified safe before stopping). Read back after applying, not
      inferred: `survivor_pools` carries `format`+`target_wins` and the one
      existing pool sits at classic; `survivor_picks`' primary key is the
      six-column form ending in `team_id`; `make_survivor_pick` is 4-arg and
      `remove_survivor_pick` 5-arg with exactly one `create_survivor_group`;
      both "admins read seat …" policies present; ledger carries both rows —
      80 files, 80 rows, counted.
- [x] **SEAT-5** Switching seats left the last seat's highlights on the board.
      Owner report 2026-08-28, minutes into using seats: "the highlighted
      picks don't go away if I try to switch through names and make picks on
      the same game … it looks like it's saving the picks, but not staying
      highlighted per person." The writes were correct — `p_for` rode every
      tap — but PickBoard's running count and PickButtons' optimistic
      overlays are client state seeded on MOUNT, and the "Picking for"
      switcher is a same-route navigation: React keeps the instance, props
      change, mount-seeded state does not. An optimistic guess only retires
      when the server row agrees with it, and the next seat's row is usually
      absent, so the previous seat's highlight survived indefinitely. Fixed
      by keying PickBoard and SurvivorPicker on `(seasonType, week, subject)`
      — a different person or week is a different board, remounted and
      reseeded — which also closes the same latent staleness across week
      chevrons. Plus a banner on both boards while acting ("You're picking
      for Jeff — the highlights show *their* picks"), because the chip alone
      was not carrying it. Source-scan test on both usage sites, the
      groups.test.ts pattern, checked failing against the pre-fix pages.
- [x] **BRD-1** Text the board. Owner request 2026-08-28: "share the board
      into a text or email so that it'd have the match ups selected with the
      teams, line, and totals." A "Share the board" button on the group picks
      page: `boardShareText` (share-text.ts) through `shareOrCopy`, the same
      sheet-or-clipboard dance as every other share point, built server-side
      from the rows the board renders. **BRD-1b, same day:** the first
      rendering — sentences under kickoff headings — came back "clunky and
      cumbersome"; it is now the table this crew has always mailed: one game
      a row, TAB-separated so it pastes into email as columns and into
      Excel/Sheets as cells, the HOME team's spread as stored and the total
      beside the matchup, `Game / Home line / O/U` header, kickoff row-order
      with TBD last, title line and CTA link only.
- [x] **HUB-4** The hub owed picks from deleted groups. Owner report
      2026-08-28 with a screenshot: two live groups, "26 picks still to
      make". `fetchOpenPickCount` read `group_members` unfiltered — no
      `removed_at`, no archived-group check — so every board from every group
      the viewer ever touched counted forever, archived test groups included.
      Fixed with `removed_at is null` + `groups!inner(archived_at)` filtered
      null; the same unfiltered reads in `notifyPicksDueJob` and
      `notifyLogBetsJob` fixed with it, since they share the definition and
      would have nagged removed members and archived rosters by push.
      Source-scan guards on all three reads, checked failing pre-fix.
- [x] **SURV-5** Extreme survivor. Migration **0082**: `survivor_pools.format`
      ('classic'|'extreme') + `target_wins` (5–500; the house game is 100),
      `survivor_picks` key widened to include `team_id`, classic's
      one-per-week rule restated explicitly in the RPC's classic branch — all
      27 pre-existing survivor assertions pass unchanged, which is the
      regression test that matters. Extreme: any number of picks a week, each
      locking at its own kickoff; a loss or tie eliminates (strikes pinned to
      1 at creation); a missed week is NOT a strike — classic needs that rule
      or stalling is a strategy, a race punishes sitting out by itself; both
      sides of one game refused. Wins and "finished" are derived in
      `survivorStandings` the way elimination always was — recomputed, never
      stored.

**Logging bets for a member** — owner request 2026-09-04: "my friends aren't
using the site that much. Can I log their bets for them cause they send them
in the text, but sometimes it's after kick off" — and, asked what shape that
should take: "as the admin of the betting group, impersonate a user or make
the picks easily as another person in the group." Full reasoning in the
changelog's Sep 4 entry.

- [x] **LOGF-1** The grant. Migration **0083**: `bets.logged_by` (nullable,
      references profiles) and `can_log_bet_for(p_user)` — true when the
      caller is a current admin of a live *betting* group that `p_user` is a
      current member of (a real account or a seat, the rule does not care),
      and `p_user` is not the caller. The insert policy on `bets` widens to
      that grant and **requires the byline on a proxy row** — a self row may
      carry null or its own id, a row for somebody else must carry the
      admin's, and anything else is refused by RLS. The void policy widens
      the same way (the admin who typed the wrong number from a text needs
      to undo it); `enforce_bet_void_only` still decides what may change.
      Pick'em and survivor rosters grant nothing (no ledger), nor do removed
      members or archived groups. 27 new DB assertions
      (`supabase/tests/log-bets-for.sql`), `bets.sql` and
      `managed-members.sql` unchanged and green beside them.
- [x] **LOGF-2** The switcher. A "Logging for" row on the betting group's
      home — admins only, one chip per other member, resolved server-side
      against the roster like the pick'em seat switcher — and, while acting,
      a banner, the manual bet form writing as them, their open bets with a
      void, and a "Bet the slate as Jeff" link. That link opens `/slate` with
      `?g=<group>&for=<member>`: the slate renders as the member (their chips
      on the cards), the slip logs as them (`logSlipBets` carries the id),
      the `/api/slate` refresh carries `?for=` so the first poll does not
      swap the cards back, and both share points on the slip are withheld
      while acting (they speak as "me"). Every write re-asks
      `can_log_bet_for` in the action before touching the table; the URL is
      never trusted. Actions: 9 vitest cases on the row shape and the
      refusal (`actions/bets.test.ts`); resolver: 9 (`lib/log-for.test.ts`).
- [x] **LOGF-3** The byline. A row somebody else logged says so on the
      owner's ledger ("logged by Chase" under the description), names
      resolved in one read. The sheet and the slate cards show the bet as the
      member's, which it is.
- [x] **LOGF-4** Apply **0083** to the live project. Ordering is free in
      both directions: old code inserts with no `logged_by` (the self branch,
      unchanged), and new code deployed first still logs for yourself — only
      the proxy path fails, closed, on the missing function.
      ✅ **Applied 2026-09-04 (`20260904003120`), ahead of the PR's merge, on
      the owner's instruction.** Read back after applying, not inferred:
      `bets.logged_by` present; `can_log_bet_for` executable by
      `authenticated` and **not** by `anon`; `bets` carries exactly 4
      policies — `anon read bets`, `read all bets`, `insert own bets`,
      `void own bets` — the two rewritten ones under their old names;
      0 rows with a byline yet; ledger at **81 files, 81 rows, counted**.

- [x] **LOGF-5** The favorite could not be typed. Owner report 2026-09-04,
      minutes into using LOGF-2: "I can't log a favorite bet since it's
      -6.5." The line field was `inputMode="decimal"` and the odds field
      `inputMode="numeric"`; a phone's decimal and numeric keypads carry no
      minus or plus key, so every favorite and every plus-money price was
      unenterable from the device this form is used on. The sign is now a
      button beside the magnitude (`SignedInput` in `BetForm`), joined back
      into the original field name for the action, which reads "-6.5" and
      "+145" exactly as before. Totals get no sign button. jsdom test.
- [x] **LOGF-6** The form suggests the number. Same report: "if I do a live
      game or one that happened, I want to be able to just click whatever
      the closing line is for that bet unless I want to change it." Picking
      a game, a market and a side now fills the line (and the price, for a
      moneyline) from the same `line_consensus` row the slate card shows —
      labelled **closing line** once the game has started and **current
      line** before, since nothing is captured after kickoff. Editable; a
      hand-edited number survives until the next selection, then is
      re-suggested. Team totals, first halves and futures suggest nothing
      (the grader captures no closing number for them either). Pure logic in
      `lib/bet-form-prefill.ts` (8 tests) and `fetchBetFormOptions` reads
      the consensus in one query beside the teams; 7 jsdom cases on the
      form. Applies to the ledger's own form too — same component.
- [x] **LOGF-7** Who bet what, and logging after the week. Owner report
      2026-10-12: "No idea if Hayden's Green Bay +1 against the bears was
      logged, if Hayden had tailed Erics the colts +3 … I also need an
      easier way to add bets after kickoff as Hayden or Eric." Checked live
      first: none of the three was logged. **Shipped 2026-10-12:**
      `/groups/[slug]/bets` lists every member's bets for a Tuesday-to-Monday
      week, both leagues, with an empty section for a member with none; under
      each bet "+ name" copies it onto another member's ledger (`copyBet`,
      the 0083 grant, duplicates refused) and "+ Me" tails it yourself. The
      acting form gains a "Who" row so one entry logs for several members,
      writes its own description from game, side and line, and lists games
      eight days back (was three) in day/league groups with a team search.
      Linked from the group home and from each week in Week by week. 29 new
      tests (`actions/bets.test.ts`, `lib/week-bets.test.ts`,
      `lib/bet-form-prefill.test.ts`, `components/BetForm.test.tsx`).
      Not seen rendered (needs a signed-in member of a private group).
- [x] **GRP-12** The betting group ran on the CFB calendar alone. Owner
      report 2026-09-10: "I think the betting groups are for cfb only, we need
      to make it to be nfl and cfb." Correct, and GRP-6 (Aug 22) had already
      been closed against this symptom. What GRP-6 did: kept the page on the
      CFB week and swept in any other bet whose kickoff fell between that
      week's first and last kickoff. What it missed: a CFB week runs Thursday
      to Saturday night, so an NFL Sunday or Monday game was never inside the
      window — only the Thursday game could ever cross over, and Week 1's
      Labor Day Monday game is why the fix looked right the week it shipped.
      `groups/[slug]/page.tsx` also pinned the kind to `["cfb"]` by hand
      (`kind === "betting" ? ["cfb"] : leagues`), so the week jump, the label
      and every slate link were CFB's, and NFL preseason and playoff weeks
      were unreachable.
      **Fixed 2026-09-10.** A betting group is a both-league group, decided
      once in `groupLeagues` (`lib/groups.ts`) rather than in each page: the
      row still stores the column default `{cfb}` — `set_group_leagues`
      refuses the kind — and the summary overrides it. The home gets the same
      CFB / NFL tabs a two-league pick'em group has, extracted into
      `LeagueTabs` and used by both hubs; each tab is that league's own week
      on that league's own calendar (`?league=nfl` beside `?week=`/`?st=`,
      exactly as the pick'em pages spell it), the sheet is that league's
      games, the week jump and heading name the league, and every slate link
      from the page — "Go bet the NFL slate", the empty state, "Bet the slate
      as Jeff" — opens `?sport=nfl` on the NFL tab. GRP-6's sweep stays but
      within the league in view, which is the case it was actually good for
      (a rescheduled game whose `week` differs while its kickoff does not).
      The season standings and the member page were already both leagues
      (0042) and are unchanged. The tab switch keeps `?for=` so an admin
      logging a member's NFL bets is not sent back to their own ledger by
      changing league. 4 tests on `groupLeagues`, 4 jsdom on the tabs.
      **Not seen rendered.**
- [x] **GRP-13** The season numbers follow the league tab. Owner, minutes
      after GRP-12 merged: "Will the stats on the betting groups also break it
      out on nfl and cfb?" They half did: each member's card captioned a
      CFB/NFL record once both had graded, and the member page had a tile
      for each — but the ranking was whole-book units, and every tail/fade
      number (they open, others tailing them, you tailing them, who they
      follow) was computed across the whole book with no per-league cut at
      all. Switching to the NFL tab changed the week's sheet and nothing
      below it.
      **Fixed 2026-09-10.** `SheetMember.byLeague` carries every number in
      `stats` and `form` cut to one league. Classified once across the book,
      then sliced — origination and the tail/fade relations are decided
      inside one game, and a game is in one league, so the cut is lossless
      and `classifyBets` never runs on a subset (the rule GRP-6's docblock
      set). Three pure helpers: `betsInLeague`, `memberCut`, `byUnitsIn`.
      The home's Season section is now "NFL season · by NFL units": ranked
      on the league in view, each card's record, form and trio cut to it,
      with "all leagues 8-9 −1.0u" as the caption's tail so a 3-1 NFL card
      under an 8-12 season is not a lie by omission; the viewer's pair table
      says "NFL only". The member page gets All / CFB / NFL tabs (the
      `LeagueTabs` All mode, bare route = whole book) that cut the record,
      the form, the trio, your pair, who they follow, the market and
      bad-beat cuts and the bet history. Links from a card open the member
      on the same league. The home hub's group card still ranks by the whole
      book, which is what a season is. 9 tests on the helpers, 4 jsdom on
      the card's cut, 2 on the tabs' All mode. **Not seen rendered.**
- [x] **MSTAT-1** The model had no record page. Owner request 2026-09-04: "I
      want to be able to view the model's full stats somewhere. It doesn't
      have its total record, I want to see how it's doing on a bunch of
      different buckets." Receipts had a four-tile strip and the book;
      `/model` had the parameters and the decisions. `/model/stats` now
      grades the season's frozen receipts the way Receipts does (SU, lean ATS
      vs the freeze line) and adds what nothing computed before — the
      model's side vs the close, totals vs the closing consensus total, MAE
      and signed bias — then cuts it by week, edge band (the backtest's
      disjoint bands), systems consensus, opener→freeze move, lean side,
      favourite/dog, spread size, tier matchup, conference, site, day,
      window, totals by lean and size, win-prob calibration, and model
      version. Every win rate carries ±1 SE and n; thin rows are dimmed; the
      49.2% verdict leads the page. Pure arithmetic in `lib/model-stats.ts`
      (26 tests); the page renders, and a render smoke test against a fixture database proves it does (`model/stats/page.test.tsx`). Linked from `/model` and the Receipts
      calibration header. No migration.
- [x] **MSTAT-2** The first render was unreadable. Owner, same night, with
      the page in hand at 18 graded games: "It looks incredibly confusing."
      It was: eight tiles in six units with no hierarchy, fifteen tables of
      five figures each, and nearly every row n=1–3 printing 0% or 100%
      beside ±35. Rebuilt around one record — the leans against the spread,
      the only record that says anything, with "12 games with a line · 7
      without" under it so the straight-up 13-5 stops competing with the ATS
      2-9. Straight-up and CLV beneath; the other five figures in one list.
      Tables are two figures wide (record, CLV). A split shows only once one
      bucket has 10 graded games (`MIN_BUCKET`), buckets under 5 fold into
      "Other" (`MIN_ROW`), and until then the section says "Splits appear
      after about 40 graded games" in one line. Five splits by default (week,
      edge size, favourite/dog, market spread, tier); the rest behind a
      `<details>` fold. Duplicate column headers gone, records `nowrap`, the
      two disclaimer paragraphs cut to one sentence. Rule and fold live in
      `lib/model-stats.ts` (`splitRows`, 4 tests); the render test grew to 5
      cases including the thin-sample placeholder.
- [x] **FREEZE-3** 71 of 91 Week 1 receipts were stamped with no market
      line. Owner, 2026-09-04, off the new stats page: "We have a ton of
      games without a line on the receipts." Every one of those games had
      book lines on file since Aug 5 (FBS) or Aug 22 (FCS). **Root cause:
      PostgREST's 1,000-row ceiling.** The freeze read every `line_snapshots`
      row for the week's games in one unpaged request; Week 0 (8 games, ~560
      rows) fit, Week 1 (91 games, **4,423** rows before the 13:07 UTC run)
      returned the first 1,000 — which covered exactly the 20 games that got
      a line. Silent: no error, no count, the rows simply were not there.
      The Sunday grader's closing-line read had the same shape and the same
      failure (only 3 of 8 Week 1 finals got a close).
      **Fix:** `pageAll` (lifted from `salience-data.ts` into
      `lib/page-all.ts`, 4 tests) on every read that can grow past the
      ceiling — the freeze's snapshots, `ratings` and `system_ratings`; the
      grader's snapshots and `scoring_plays`; `gradeSeasonFinals`' season
      games; the game page's team-ATS snapshots; Receipts' and Model stats'
      season-wide predictions. `FakeSupabase` learned `order`/`range` so the
      grader tests exercise the paging path.
      **Backfill, owner decision 2026-09-04 ("Fix and backfill"):**
      `recoverFreezeLine` (`lib/freeze-recovery.ts`, 6 tests) rebuilds the
      freeze-time consensus from the snapshots captured before each row's
      `created_at` with the freeze's own functions, and writes the market
      fields only — `vegas_spread`, `open_spread`, `edge`, `edge_flag`,
      `cover_prob`, plus `clv` where a close was already stored. The model's
      number is untouched; `adjustments.line_recovered` marks the row and
      Receipts prints a dagger and a footnote. ✅ **Applied to the live
      project 2026-09-04 ~06:53 UTC** via SQL generated by that function from
      the live inputs: 71 rows, 0 left unlined, 0 model fields touched, read
      back after. `scripts/recover-freeze-lines.ts` is the same operation as
      a re-runnable, idempotent script.
- [ ] **FREEZE-3b** `consensus_flag` on the 71 recovered rows still reads
      false: with no line at freeze, `priceGame` never ran its systems
      comparison. Reconstructible (system_ratings rows at week ≤ 0 were the
      latest at 13:07; sync-systems wrote week 1 at 13:16), not done here —
      the flag is a minor cut on `/model/stats` and worth a deliberate pass,
      not a hurried one. Until then Week 1's "Systems" split is biased toward
      "On its own." · S
- [ ] **FREEZE-3c** Two reads still unpaged by judgment, recorded so they
      are not rediscovered: the grader's frozen-predictions read (one week's
      finals, ~90 rows) and `settleGames`' `games` read by id list (same).
      Both are bounded by a week, not a season. · S
- [x] **GRADE-3** Every bet on the Friday Week 1 slate but two sat open
      overnight. Owner, 2026-09-05: "Why haven't the bets settled from
      Friday night yet." All 8 games were `final` with scores; 8 bets on
      four of them were ungraded. **Root cause: FREEZE-3's paging ordered
      the grader's `scoring_plays` read by `id`, and that table has no `id`
      column** — its key is `(game_id, sequence)`. The read only runs for a
      final carrying an ungraded `first_half` bet, so it never fired in
      testing or on the two Eastern Michigan bets that settled at ~01:30
      UTC; from the moment Oklahoma/UTEP went final (bet 59, "OU -13.5 2Q")
      every tick and all three GRADE-2 sweeps threw `column
      scoring_plays.id does not exist` *before* grading anything, taking
      the other seven bets down with it. The loop swallows grading errors by
      design, so all four Actions runs were green. `grade-at-final.test.ts`
      could not see it: the fake sorted by an undefined column silently.
      **Fix:** order by `game_id, sequence`. `FakeSupabase` learned an
      opt-in `columns` map that answers a filter or order on an unknown
      column with Postgres's own 42703, and one test declares migration
      0048's list and settles a first_half bet through it. The next
      scoreboard-loop launch (or a `ratings-update` dispatch) sweeps the
      slate. *Two bets need a hand afterwards:* bet 62 ("OU/UTEP 1Q Over
      13.5") was logged as a full-game `total` and will grade as a win on
      51–0 — there is no first-quarter type; bet 59 settles only if the
      plays prove the half, else it waits for manual settle as designed.

- [x] **WEEK-1** Neither the ledger nor a betting group had a weekly record.
      Owner request 2026-09-15: "In the ledger and on the betting groups, I
      need to see the records week by week total, and also in cfb and nfl
      individually. I also want to be able to sort by day for that specific
      week too." `/ledger` had the season (four tiles, the curve, the CFB/NFL
      split) and `/ledger/stats` cut it fourteen ways, none by week; the
      betting group had this week's sheet and the season standings and nothing
      between them.
      **Shipped 2026-09-15.** `lib/week-records.ts` — pure, database-free,
      18 tests — buckets wagers into **weekends anchored on Tuesday**, not
      league weeks. GRP-12 is why: CFB week 3 and NFL week 2 are the same
      weekend, so neither number can label a row carrying both, while a
      Tue→Mon window is what both leagues actually run (and puts a Labor Day
      Monday with the games it was played alongside). It buckets and does not
      tally — every number is `records.ts`'s. `/ledger` gets a "Week by week"
      section, one row per week with the total, CFB and NFL, opening onto
      Thu · Fri · Sat · Sun · Mon; the betting group home gets the same per
      member, a week ranking the roster by that week's units and a "By day"
      fold re-ranking it one day at a time. Server-rendered `<details>`, the
      `SourceCard` idiom — no client JavaScript and no navigation. The
      per-league caption appears only when both leagues graded in the slice
      (on an all-CFB week it would just repeat the total); a week nothing has
      graded in says "3 open", not "—"; a bet on no game is in no week and the
      note under the list says how many. The ledger's two game reads collapse
      into one; the group home adds one narrow read. 32 tests in all.
      **Seen rendered** — 375px, dark and light, collapsed and expanded,
      `scrollWidth` 375 in both.
- [ ] **WEEK-2** `focus:outline-none focus-visible:outline-2` computes to
      `outline-style: none`, so the focus ring it looks like it sets is
      invisible. Measured in Chromium against the built stylesheet while
      rendering WEEK-1 (`outline: rgb(242,182,60) none 0px`). Fixed in
      `WeekRecords` and `GroupWeekRecords` by dropping `focus:outline-none` —
      `:focus-visible` already keeps the ring off a mouse click — and
      insetting the offset (`-outline-offset-2`) so a `.card`'s
      `overflow-hidden` cannot clip it. **21 more occurrences across 10 other
      components** pair the two the same way — `SourceCard` (in
      `BettingHub`), `SettledDisclosure`, `WeekJump`, `SlateView`,
      `LoginForm`, `InviteForm`, `ProfileSettings`, `NotificationsPanel`,
      `GameStatusPanel`, `AdjustmentsPanel` — and are still broken: a
      keyboard-only reader navigates all of them with no visible ring. One sed
      and one render pass, not done here because it touches ten files this
      change has no other business in. · S


- [x] **WEEK-3** WEEK-1's rows only counted what the grader had settled. Owner,
      the same day, with the lists in hand: "So it only shows when everything is
      graded? I want live week by week and day by day to see how we're doing
      live." Correct and the right complaint — `result` is written by the Sunday
      grader, so all Saturday afternoon the current week read "6 open" and all
      Sunday morning an NFL week showed a record hours out of date.
      **Shipped 2026-09-15.** Every slice is answered twice: `settled` (stored
      results, does not move) and `now` (the same three cuts with every
      unsettled wager graded off the board as it sits). Rows lead with `now`
      and carry `settled` underneath, labelled. `standingOf` reads the same
      game row the live chip on the bet reads, so the two cannot disagree. A
      game in progress wears the pulsing dot; a final the grader has not reached
      says "1 not graded" — both count, only the first is live. A stored result
      always wins, so the board never regrades a hand-settled exotic. A
      projected win pays at its own American odds via `payoutAt`, lifted out of
      the grader into `records.ts` and now called by both, so a live number and
      a settled one cannot disagree on a +2500 moneyline. The group's roster
      ranks on `now`, and a week with something being played opens itself.
      Both pages are server components, so `HomeAutoRefresh` moved to
      `components/LiveRefresh.tsx` as `LiveRefresh` (it was never home-specific)
      and both drive it from `refreshTier` — the positions decide the cadence,
      not the calendar. 54 tests. **Seen rendered** at 375px, dark and light,
      with a live Saturday, an ungraded Sunday final and a Sunday yet to kick.


## 5. Not built, by choice

Additive features, no defect behind any of them. Verified still open 2026-08-12.

| ID | Item | Why it's fine |
|---|---|---|
| §23 #40 / F7 | Futures tracker with weekly mark-to-market — `future` is a valid `bet_type` and BetForm accepts it; nothing marks it to market | · M, and nobody has logged one |
| §23 #44 | Generated db types — `src/lib/db-types.ts` is still hand-written | Drift risk is real but slow; `next typegen` in CI covers the route layer only |
| §23 #45 | ⌘K quick-switcher + keyboard navigation | Table stakes for a "command center", zero users blocked today |
| §23 #31 | BetForm game **search** — labels, validation and the −3d/+9d window shipped; the picker is a plain `<select>` | Fine at 60 games/week |
| §23 #42 | **Route smoke tests** — 91 test files, 1,239 tests. Exactly one exercises a route (`api/share-card`, 2026-08-14); the claim here said "none" until 2026-08-17, which was wrong the day after it was written. The gap now has evidence: **GTG-1 and GTG-3 both lived inside a route** and neither was reachable from a unit test — the puzzle said "no puzzle today" for weeks with every test green | The one partial that touches correctness; named, not rounded up |

**Explicit slip order** if time runs out (`SPEC.md` §10, Buffer — cited by
section rather than by line, because the 08-13 §8 amendments moved it from 253
to 255 and it will move again): team-page LLM verdicts
and the admin review queue first, then F13/F9/F16, then P1-2 FCS buckets, then
P2-2/P2-5. **Never slipped:** the slate, pick'em, the ledger, the freeze, the
close passes.

---

## 6. Known residuals — recorded, not queued

Things that are true, understood, and deliberately not being fixed. They are
here so they aren't rediscovered as bugs.

- **A claimed seat leaves a husk** (SEAT-3, 2026-08-28). After
  `claim_managed_member`, the seat's `profiles` and `auth.users` rows remain —
  claimed in `managed_members`, on no roster, holding no picks, unable to sign
  in, refused by every seat RPC and excluded from the candidate search. They
  will also appear in the Supabase auth dashboard as unconfirmable
  `@managed.invalid` users. Deleting them from a security-definer RPC is how a
  cascade eats the pick history that was just handed over, so they stay.
  **Recorded rather than queued.**
- **A proxied bet's `placed_at` is when it was typed in, not when the text
  arrived** (LOGF-1, 2026-09-04). The insert sanitizer (0013) stamps
  `placed_at` for every authenticated insert, so an admin logging a bet from a
  text sent at noon at 9pm gets a 9pm row — and if that is after kickoff, a
  row indistinguishable from one placed after seeing the score. Letting any
  authenticated caller choose `placed_at` would let anyone backdate their own
  rows, which is worse than the honest gap. The byline says who typed it; the
  text thread says when. Tail/fade credit on the sheet follows `placed_at`, so
  a late-logged bet reads as tailing whoever logged first. **Recorded rather
  than queued.**
- **A bet logged for two people at once credits the first one ticked**
  (LOGF-7, 2026-10-12). One entry for several members is one insert, so the
  rows share `placed_at` and the sheet's tiebreak is the row id — the member
  ticked first. When neither held the bet before, that member reads as the
  source and the other as tailing them. When the source's bet is already
  logged, use "+ name" on the who-bet-what page instead: the copy lands
  later and attributes correctly. **Recorded rather than queued.**
- **The betting home's week jump drops `?for=`** (LOGF-2, 2026-09-04). Same
  shape as the survivor one below: `WeekJump` builds its links from a base
  path, and threading the member through it touches every group surface. The
  switcher is one tap away and labelled. **Recorded rather than queued.**
- **The survivor week switcher drops `?for=`** (SEAT-2, 2026-08-28). On the
  survivor home, jumping weeks through `WeekJump` returns the admin to picking
  for themselves; the pick'em board's own week chevrons carry it. The switcher
  is one tap away and clearly labelled, and threading an extra query through
  `WeekJump` touches every group surface the day before Week 0. **Recorded
  rather than queued.**

- **`preseason-refresh` is invisible to `job_runs` and therefore to `/admin`.**
  Noticed 2026-08-20 while watching the dated row for that day: nothing has
  ever matched `preseason-refresh` in `job_runs`, because the task runs
  `build-preseason`/`load-preseason` directly rather than through
  `recordJobRun`. A red run is loud (a failed Actions run mails), and a run
  that silently stopped firing would be visible as a stale `ratings` board
  rather than as a missing row — which is what `verify-preseason` (OPS-19)
  reads. So the absence check that matters is covered; what is missing is the
  freshness card's tile, and adding one now means touching the load path four
  days before the last refresh cron. **Recorded rather than queued** — after
  Week 0, if anyone misses it.

- **The FCS anchor (flat −30) was calibrated against the old G5 level.** With G5
  down ~5.1 after the tier recentre, September FCS buy games will pull the pools
  back together ~1–1.5 points through the Elo before prior decay makes it moot.
  Watched by the FBS-vs-FCS slice row.
- **Within-pool rating spread is compressed** — our SD ~8 vs SP+'s ~10.5–11. A
  separate, smaller defect the recentre deliberately does not touch.
- **The 2026 gate's week-1 lines are the fit set**, so t < 2 there is by
  construction. Out-of-sample evidence is the 2024–25 weeks 2–4 result, and
  going forward the weeks-2+ 2026 lines as they post.
- ~~**`TRUNCATE` is granted to `anon` and `authenticated` on every public
  table.**~~ **Fixed 2026-08-14, migration 0049** — moved out of this section
  because it stopped being a residual. It affected **32 tables**, which is more
  than the six this row originally listed; the count comes from the failing
  assertion, which names them.
  Two statements, and the second is the one that lasts: the revoke fixes the
  tables that exist, and `alter default privileges` stops the next `create
  table` re-inheriting it — without that half, the migration would read as done
  while the hole reopened on the next table anyone added. Scoped to `postgres`,
  the role that creates every table in this repo. `supabase_admin` carries an
  identical default ACL for tables *it* creates, and altering that needs
  membership in that role; **not attempted rather than attempted and swallowed**,
  because a `DO` block catching `insufficient_privilege` would make a migration
  that did half its job look exactly like one that did all of it.
  New `supabase/tests/truncate.sql`, 10 assertions, **7 of them checked failing
  against the pre-fix schema** — the local harness reproduces Supabase's
  `grant all` default (`00_shim.sql:24`), so the proof is real rather than
  vacuous. The 3 that pass either way are deliberate controls: anon keeps
  SELECT, authenticated keeps INSERT, `service_role` keeps TRUNCATE, because
  the revoke has to be surgical and a suite that only checks the removal would
  not notice it took the app's reads with it. 215 DB assertions total.
  *(Not applied to the live project — same rule as every migration here.)*
- **The light theme's `--accent` on `--accent-ink` is 3.83:1**, under 1.4.3's
  4.5:1 for the 12px labels that use it. Pre-existing — it carries the slip's
  primary action and the pick buttons — and UX-36's active segment is a new
  instance of it. **Not changed here on purpose:** `--accent` is the product's
  value language and lives in `docs/BRAND.md`; darkening it to ~`#8f6800`, or
  setting light `--accent-ink` to `--text`, is a palette decision and DESIGN.md
  §"no new colors" says to ask rather than pick silently. Owner call. · S
- **`touch-action: pan-x pan-y` is app-wide, so nothing can opt back in.**
  A consequence of UX-35 rather than a defect: effective touch-action is the
  intersection down the ancestor chain, so a future surface that genuinely wants
  to be zoomable — a full-size crest, a share-card preview, a chart — cannot
  enable it per-route. It would have to come out of the `html, body` rule.
  Recorded so that is a decision rather than a surprise.
- **Zoom is disabled, and that fails WCAG 2.1 SC 1.4.4** (UX-35, owner request
  2026-08-14). Recorded here rather than left to be rediscovered as a bug and
  "fixed" back. What makes it defensible is that the layout is fluid and reflows
  to the OS text size — nothing in the app is a fixed-width image of text — so a
  reader who needs larger type gets it from Settings rather than by pinching. If
  that stops being true, or if anyone using the app reports needing pinch,
  remove the three changes together: the viewport scale limits in `layout.tsx`,
  the `touch-action` on `html, body` in `globals.css`, and the `gesture*`
  handler. The `web-design-guidelines` review will flag this every time it runs;
  that is correct and is not a reason to stop running it.
- **Nothing on the site defines a `:focus-visible` style** — every button and
  link on every page rides the browser's default ring, and the only `focus:`
  rule in the codebase is the skip link's. Surfaced by the design review on
  `/welcome` (2026-08-15) and recorded rather than fixed there: adding rings to
  the one new page would have made it the only page with them, which is the seam
  DESIGN.md's "would someone notice" check exists to catch. Fixing it properly
  is one rule in `globals.css` applied everywhere, on the accent token, and it
  is a whole-product change. Owner call. · S
- **The invite address is printed in plain text on a public page.** `/welcome`
  offers `mailto:` twice (`INVITE_EMAIL` in `components/welcome/parts.tsx`),
  which is a scrape target. Accepted deliberately: the alternative offered was a
  capture form, which is a new public write endpoint and a bigger surface than
  the spam it avoids, and obfuscating a mailto in markup stops no scraper worth
  the name. One constant to change if it ever starts costing anything.
- **The blind reads `start_ts`, not status.** A game whose `status` goes final
  while `start_ts` is stale stays hidden. Left as-is: one source of truth in a
  security boundary beats two.
- **P2-8** Cron comments name ET/CT; the crons are UTC and don't shift for DST,
  so Nov–Mar every label reads an hour early. Documented in place at
  `jobs.yml:75-78`.
- **CLV has no data yet.** Built, migrated, tested — the first real values
  arrive the Sunday after Week 1.
- **The matchup split has only been seen with a synthetic second member.**
  Geometry, lean bar and graded chips are verified; nobody has seen the card
  with two real names and a full week of picks (`UX-32`).
- Untested model ideas that remain plausible: pass/rush splits, special teams
  and field position, QB modeling from player PPA (one boolean today),
  re-expanding the compressed within-pool spread, letting the FCS anchor follow
  the recentred G5 pool. **Check `docs/CHANGELOG.md`'s decisions table before
  proposing any model idea** — per-play efficiency, SP+ blending, and widening
  early-season σ have each already been tested and rejected on evidence.

---

- **A failed sign-up cannot say *which* 500 it was.** `AUTH-1` (§2.1e) narrows a
  GoTrue 500 to the signup call, which is most of the value, but the invite-only
  trigger and a failing SMTP sender are the same opaque 500 from the browser, so
  the message names both. Closing it properly needs one of: an
  `is_invited(email)` RPC granted to `anon` — which is an enumeration oracle on
  the allowlist, cheap to build and a real (if small) disclosure; or GoTrue
  surfacing the trigger's raise message, which it does not and which we do not
  control. Not queued: the current message tells the reader what to do in either
  case, which is the part that was missing.
- **A survivor entrant who is already eliminated can still insert a pick.** By
  design and stated in 0053's header: elimination is derived from the picks and
  the finals rather than stored, so there is no flag for the RPC to check, and
  adding one would create the second source of truth the design exists to avoid.
  It has no effect — every standing is recomputed from the whole history on each
  read — and the UI does not offer the control. Recorded because "the database
  enforces every invariant" is this project's rule and this is the exception.

## 7. Corrections from this reconciliation (2026-08-12)

What the previous checklists got wrong, found by re-reading the code. Nothing
here was decided by a commit message.

| Where | Claimed | Actually |
|---|---|---|
| `audit/CHECKLIST.md` `05:N9` | `[x]` postponed/canceled grade void | **Partial.** The grader is right; nothing writes those statuses. Re-opened as **P1-1** in §2.2. |
| `audit/CHECKLIST.md` `04:DQ-13` | `[x]` rejects NaN/empty `PRESEASON_TILT_CARRY` | **Partial.** NaN is caught, empty string silently becomes `0`. Re-opened as **P2-1**. |
| `audit/CHECKLIST.md` `SEC-01` | "migration 0026" | Stale — 0026 and 0027 are taken; next free was **0028**. *(And that correction went stale in its turn, twice: SEC-01 shipped as **0039** on 08-13, and 0040/0041 followed the same day. Next free is **0042** — count the directory rather than trusting this cell.)* |
| `audit/AUDIT-2026-08.md` §23 | 46 raw `[ ]` boxes, all unchecked, below a table saying 38 are done | The boxes now carry their verified status. The table was right; the boxes were three months of drift. |
| `audit/AUDIT-2026-08.md` Bug #9 | cites `actions/picks.ts:54,58` | The fix moved into the `remove_pick` RPC (`0021:255-257`) and got *stronger*. Citation queued for correction in §2.3. |
| `docs/CHANGELOG.md` Aug 12 (portal) | — | Created a new open item (**Q8**, re-run `--tune-churn`) that no checklist carried. Now in §2.4. |
| `docs/CHANGELOG.md` Aug 12 (observe) | — | Same: the `observe-scoreboard` dispatch and the stale `probe.ts:52` comment existed only in prose. Now in §2.4 and §2.3. |
| `jobs.yml` | `07:OPS-9` backup job `[x]` | The job is right and inert-until-secret as designed, but it is **cron-only** — not dispatchable, so setting `SUPABASE_DB_URL` cannot be verified until a Sunday. New row in §2.1. |
| `audit/KICKOFF_READINESS.md` P0-1/P0-2/P0-5, P1-7, P1-10 | open | All closed on 2026-08-12 (early-kickoff scenario doesn't fire; Tier 2 confirmed; all 11 endpoints reachable; portal fix shipped in `5c58fb3`). |

**Verified open today by reading the code, not the docs:** P1-1
(`sync-games.ts:93`), P1-3 (no `.env.example`), P1-4 (`jobs.yml:163` maps no
cron to `refresh-lines-burst`), P1-6 (`crew/page.tsx` is a redirect), P2-1
(`build-preseason.ts:82-86`), P2-3 (`supabase/functions/jobs/index.ts` present),
P2-6 (`ratings/page.tsx:56`), P2-10 (`0 10 * * 6` is the weather cron), P2-11
(`sync-games.ts:63`), §23 #40/#44/#45, #31, #38, #42.

---

## 8. Corrections from the 2026-08-13 §4 pass

Nine rows described their own defect wrongly. Found by writing the fix, not by
re-reading the prose — which is why they had survived a reconciliation that was
looking for exactly this. In four cases the wrong detail changed the fix.

| Row | Claimed | Actually |
|---|---|---|
| §1 **Database** | 0034/0035 "not yet applied"; 32 migrations | **36/36, applied.** Both stale when written. P1-1's re-pick fix *is* 0034 and OPS-2's push needs 0036/0037 — and `notifyWatchdog` returns `{notified: 0}` rather than throwing when its settings row is absent, so it would have been silently dead. Confirmed live. |
| **P2-5** | `remove_pick` "returns `ok:true`" | The RPC returned `void`; the `ok:true` is `actions/picks.ts:79`. |
| **SEC-01** | codes are base32-ish; "next free number is **0028**" | **Upper hex, six chars** — 16^6, not 36^6. 0028–0037 were taken; SEC-01 shipped as 0039. |
| **SEC-02** | "a removed admin rejoins as admin" | True, but the obvious fix breaks a real case: always rejoining as `member` locks a sole owner out of their own group, because `leave_group` lets the last member out and the keep-admin trigger then refuses the insert. Needed `removed_by` to tell removal from departure. |
| **P1-1b** | the row "is re-read as ungraded every Sunday forever"; costs "a few wasted rows per week" | **Never read at all** — the query filters to `finalIds`, which excludes dead games by construction. No recurring cost. Also kills one of the two options the row offered, since "exclude dead games" is already the behaviour. |
| **P2-6** | "the game-page equivalent was narrowed by `09:P-5`" | 09:P-5 narrowed **`profiles`**. `game/[id]/page.tsx:121` is still `teams.select("*")`. |
| **07:OPS-14a** | unmetered: "CI, backtest, preseason" | The probe self-meters already. The real gap was `build-preseason` — daily through August, two invocations per firing. |
| **04:DQ-15** | "local-dev only" | ~25 call sites pass `useCache: true` as a literal, so `build-preseason` carries a poisoned cache between runs on a persistent working dir. |
| **04:DQ-5** | "schema churn during launch isn't worth it" | Zero readers anywhere. One rename, one line of TypeScript, no backfill. |
| **02:M-09/M-10/M-11/M-12** | one row, "dead code" | Three different answers. M-09 already closed by Q4; M-11 genuinely dead; **M-10 kept** — no caller, but two live paths are specified against it and two tests exercise it as that reference. |
| **UX-08** | five sub-44px targets | **Seven.** Plus the toast's Share button at `min-h-9`, which was on no list. |
| **UX-24** | "week page passes raw `line_at_pick`" | Three call sites — `/game` renders it twice as well. |

**Checked and *not* a defect**, recorded so it is not re-raised: `error.tsx`
destructures `retry` where older Next passed `reset`. Both props exist in
16.3.0, `retry` is the recommended one and became stable in exactly this
version. Reading `node_modules/next/dist/docs/` rather than trusting the
remembered API — which `AGENTS.md` asks for — was the difference between a fix
and a regression. Likewise `scripts/db-test.sh`: a suite that aborts mid-way
prints "0 failed", which reads like a silent pass, but `set -euo pipefail` is
set and the run does exit 1. Verified with a deliberately-aborting probe suite.

**A measurement of my own that was wrong, recorded because the method matters
more than the finding.** The error-surfacing row was first justified by "a build
pointed at a non-resolving database still served 200 on every route". That
experiment proved nothing: **Next inlines `NEXT_PUBLIC_*` at build time,
including in server components**, so overriding the URL at `next start` left the
server talking to the live project the whole time — confirmed by finding the
real project ref baked into `.next/server` chunks. The defect was real, but the
evidence for it was not, and it took a rebuild with the bad URL actually baked
in to measure honestly. Anything testing behaviour against a *substituted*
Supabase URL has to rebuild, not restart.

**Left deliberately undone, with the reason in the row:** the three remaining
UX-08 targets (star, pin, bet-chip `X` — they sit in ~30px stacked rows, so a
44px target would overlap its sibling and that needs a layout change seen on a
device), `backtest.ts` metering (needs Supabase secrets in a workflow that runs
on every model PR), the `game/[id]` teams query (two rows, no win), P2-2's
signed-in half (needs an `is_current_user_admin()` RPC and six call sites — now
tracked as `SEC-08b` in §4, which is where it should have been from the start), and
the existing six-character join codes (regenerating invalidates codes already
sent to the crew).
