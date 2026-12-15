import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FakeSupabase } from "../../../../scripts/lib/fake-supabase";

/**
 * WIDGET-1: the route around `buildWidgetFeed`. What the payload says is
 * `lib/widget-feed.test.ts`; what is asserted here is whose rows reach it —
 * one configured person's, unvoided, and nobody's at all until the feed is
 * switched on.
 */

const owner = "aaaaaaaa-0000-0000-0000-000000000001";
const hayden = "bbbbbbbb-0000-0000-0000-000000000002";

let db: FakeSupabase;
vi.mock("../../../lib/supabase/service", () => ({
  createServiceClient: () => ({ from: (t: string) => db.from(t) }),
}));

const soon = () => new Date(Date.now() + 2 * 3600 * 1000).toISOString();

beforeEach(() => {
  db = new FakeSupabase({
    seasons: [{ id: 2026, sport: "cfb" }],
    teams: [
      { id: 1, school: "Texas", abbreviation: "TEX" },
      { id: 2, school: "Oklahoma", abbreviation: "OU" },
      { id: 3, school: "Michigan", abbreviation: "MICH" },
      { id: 4, school: "Ohio State", abbreviation: "OSU" },
    ],
    games: [
      { id: 401, season_id: 2026, status: "scheduled", start_ts: soon(), current_period: null, current_clock: null, home_points: null, away_points: null, home_team_id: 2, away_team_id: 1 },
      { id: 402, season_id: 2026, status: "scheduled", start_ts: soon(), current_period: null, current_clock: null, home_points: null, away_points: null, home_team_id: 4, away_team_id: 3 },
    ],
    bets: [
      { id: 1, user_id: owner, game_id: 401, bet_type: "spread", side: "away", line_taken: -4, result: null, voided_at: null, placed_at: "2026-12-14T15:00:00Z", units: 2, odds: -110 },
      { id: 2, user_id: owner, game_id: 402, bet_type: "moneyline", side: "home", line_taken: null, result: null, voided_at: "2026-12-14T16:00:00Z", placed_at: "2026-12-14T15:30:00Z", units: 1, odds: -150 },
      { id: 3, user_id: hayden, game_id: 402, bet_type: "total", side: "over", line_taken: 44.5, result: null, voided_at: null, placed_at: "2026-12-14T15:45:00Z", units: 3, odds: -110 },
      { id: 4, user_id: owner, game_id: null, bet_type: "future", side: null, line_taken: null, result: null, voided_at: null, placed_at: "2026-12-01T15:00:00Z", units: 1, odds: 900 },
    ],
  });
});

afterEach(() => {
  vi.unstubAllEnvs();
});

const get = async () => (await import("./route")).GET();

describe("GET /api/widget", () => {
  it("is not there until it is told whose bets to publish, and reads nothing", async () => {
    vi.stubEnv("WIDGET_FEED_USER_ID", "");
    const res = await get();
    expect(res.status).toBe(404);
    expect(db.readCount("bets")).toBe(0);
  });

  it("publishes the configured person's live bets and nobody else's", async () => {
    vi.stubEnv("WIDGET_FEED_USER_ID", owner);
    const res = await get();
    expect(res.status).toBe(200);
    expect(res.headers.get("cache-control")).toContain("s-maxage=15");
    const feed = (await res.json()) as { games: Array<{ id: number; tickets: unknown[] }> };
    // 401 is the owner's. 402 holds the owner's voided bet and Hayden's
    // total: neither puts it on the owner's widget.
    expect(feed.games.map((g) => g.id)).toEqual([401]);
    expect(feed.games[0].tickets).toEqual([{ label: "TEX +4", state: "on" }]);
    const text = JSON.stringify(feed);
    expect(text).not.toContain("units");
    expect(text).not.toContain(owner);
  });

  it("answers an empty card, not an error, on a week with nothing down", async () => {
    vi.stubEnv("WIDGET_FEED_USER_ID", "cccccccc-0000-0000-0000-000000000003");
    const res = await get();
    expect(res.status).toBe(200);
    expect(((await res.json()) as { games: unknown[] }).games).toEqual([]);
    expect(db.readCount("games")).toBe(0);
  });

  it("is a 503 when the bets cannot be read, so the widget keeps its last picture", async () => {
    vi.stubEnv("WIDGET_FEED_USER_ID", owner);
    db.failures.set("bets:select", "connection reset");
    expect((await get()).status).toBe(503);
  });
});
