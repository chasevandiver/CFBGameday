import { NextResponse } from "next/server";
import type { Sport } from "../../../lib/league";
import { createServiceClient } from "../../../lib/supabase/service";
import {
  buildWidgetFeed,
  inWidgetWindow,
  widgetFeedUser,
  WIDGET_BET_READ,
  type FeedBetRow,
  type FeedGameRow,
  type FeedTeamRow,
} from "../../../lib/widget-feed";

export const dynamic = "force-dynamic";

/**
 * The owner's bets for his phone's widget (WIDGET-1). No session and no key:
 * see `lib/widget-feed.ts` for why, and for the list of what this therefore
 * never says. Off — a uniform 404 — until `WIDGET_FEED_USER_ID` is set.
 *
 * The service client, because there is no session to read as: the same
 * posture as /api/calendar/[token]. The bets query filters on the configured
 * user id explicitly, and it is the only read here that is not already
 * world-readable under RLS.
 */
export async function GET() {
  const userId = widgetFeedUser();
  if (userId === null) return new NextResponse("Not found", { status: 404 });

  const db = createServiceClient();
  const now = Date.now();

  const { data: betRows, error } = await db
    .from("bets")
    .select("id, game_id, bet_type, side, line_taken, result")
    .eq("user_id", userId)
    .is("voided_at", null)
    .order("placed_at", { ascending: false })
    .range(0, WIDGET_BET_READ - 1);
  // A failed read is an error, not an empty slate: the widget keeps its last
  // good picture on a 5xx, and would wipe it on a 200 with no games.
  if (error) return new NextResponse("Unavailable", { status: 503 });

  // Oldest first within a game, the order the TV overlay lists tickets in.
  const bets = ((betRows ?? []) as FeedBetRow[]).filter((b) => b.game_id !== null).reverse();
  const gameIds = [...new Set(bets.map((b) => b.game_id as number))];

  let games: FeedGameRow[] = [];
  if (gameIds.length > 0) {
    const { data, error: gamesError } = await db
      .from("games")
      .select(
        "id, season_id, status, start_ts, current_period, current_clock, home_points, away_points, home_team_id, away_team_id",
      )
      .in("id", gameIds);
    if (gamesError) return new NextResponse("Unavailable", { status: 503 });
    games = ((data ?? []) as FeedGameRow[]).filter((g) => inWidgetWindow(g, now));
  }

  const teamIds = [...new Set(games.flatMap((g) => [g.home_team_id, g.away_team_id]))];
  const seasonIds = [...new Set(games.map((g) => g.season_id))];
  const [{ data: teams }, { data: seasons }] = await Promise.all([
    teamIds.length > 0
      ? db.from("teams").select("id, school, abbreviation").in("id", teamIds)
      : Promise.resolve({ data: [] }),
    seasonIds.length > 0
      ? db.from("seasons").select("id, sport").in("id", seasonIds)
      : Promise.resolve({ data: [] }),
  ]);
  const sportBySeason = new Map(
    ((seasons ?? []) as Array<{ id: number; sport: Sport }>).map((s) => [s.id, s.sport]),
  );

  const feed = buildWidgetFeed(now, games, bets, (teams ?? []) as FeedTeamRow[], sportBySeason);
  return NextResponse.json(feed, {
    // The answer is the same for every caller, so the edge may hold it: a
    // widget on a 5-minute reload loses nothing to 15 seconds, and a stranger
    // hammering a keyless address reaches the cache, not the database.
    headers: { "cache-control": "public, s-maxage=15, stale-while-revalidate=30" },
  });
}
