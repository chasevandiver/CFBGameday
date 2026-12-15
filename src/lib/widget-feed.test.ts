import { describe, expect, it } from "vitest";
import {
  buildWidgetFeed,
  inWidgetWindow,
  widgetFeedUser,
  WIDGET_MAX_GAMES,
  type FeedBetRow,
  type FeedGameRow,
  type FeedTeamRow,
} from "./widget-feed";

/**
 * WIDGET-1: the keyless feed. It is public, so the tests that matter are the
 * ones about what it leaves out — a field that is not in the payload cannot
 * leak, and a game outside the window is a bet a stranger never learns of.
 */

const NOW = Date.parse("2026-12-19T20:00:00Z");
const H = 3600 * 1000;
const iso = (offsetMs: number) => new Date(NOW + offsetMs).toISOString();

const teams: FeedTeamRow[] = [
  { id: 1, school: "Alabama", abbreviation: "ALA" },
  { id: 2, school: "Georgia", abbreviation: "UGA" },
  { id: 3, school: "Duke", abbreviation: "DUKE" },
  { id: 4, school: "North Carolina", abbreviation: null },
];
const sports = new Map<number, "cfb" | "nfl" | "cbb">([
  [2026, "cfb"],
  [202026, "cbb"],
]);

const game = (over: Partial<FeedGameRow> & { id: number }): FeedGameRow => ({
  season_id: 2026,
  status: "scheduled",
  start_ts: iso(2 * H),
  current_period: null,
  current_clock: null,
  home_points: null,
  away_points: null,
  home_team_id: 2,
  away_team_id: 1,
  ...over,
});
const bet = (over: Partial<FeedBetRow> & { id: number; game_id: number | null }): FeedBetRow => ({
  bet_type: "spread",
  side: "away",
  line_taken: 3.5,
  result: null,
  ...over,
});

describe("widgetFeedUser", () => {
  it("is off without a user id, and off with something that is not one", () => {
    expect(widgetFeedUser({} as NodeJS.ProcessEnv)).toBeNull();
    expect(widgetFeedUser({ WIDGET_FEED_USER_ID: "  " } as never)).toBeNull();
    expect(widgetFeedUser({ WIDGET_FEED_USER_ID: "chase" } as never)).toBeNull();
  });

  it("is on with a profile id", () => {
    const id = "aaaaaaaa-0000-0000-0000-000000000001";
    expect(widgetFeedUser({ WIDGET_FEED_USER_ID: ` ${id} ` } as never)).toBe(id);
  });
});

describe("inWidgetWindow", () => {
  it("keeps what is live, this week's card, and the last day's finals", () => {
    expect(inWidgetWindow({ status: "in_progress", start_ts: null }, NOW)).toBe(true);
    expect(inWidgetWindow({ status: "scheduled", start_ts: iso(6 * 24 * H) }, NOW)).toBe(true);
    expect(inWidgetWindow({ status: "final", start_ts: iso(-20 * H) }, NOW)).toBe(true);
  });

  it("drops the bowl in three weeks, a final from two days ago, and a dead row", () => {
    expect(inWidgetWindow({ status: "scheduled", start_ts: iso(21 * 24 * H) }, NOW)).toBe(false);
    expect(inWidgetWindow({ status: "final", start_ts: iso(-48 * H) }, NOW)).toBe(false);
    // "scheduled" a day after its kickoff never started; "postponed" never will.
    expect(inWidgetWindow({ status: "scheduled", start_ts: iso(-24 * H) }, NOW)).toBe(false);
    expect(inWidgetWindow({ status: "postponed", start_ts: iso(2 * H) }, NOW)).toBe(false);
    expect(inWidgetWindow({ status: "scheduled", start_ts: null }, NOW)).toBe(false);
  });
});

describe("buildWidgetFeed", () => {
  it("says the line held and whether it is covering, in the TV overlay's words", () => {
    const feed = buildWidgetFeed(
      NOW,
      [
        game({
          id: 10,
          status: "in_progress",
          start_ts: iso(-2 * H),
          current_period: 3,
          current_clock: "4:12",
          home_points: 17,
          away_points: 21,
        }),
      ],
      // Lines are stored home-perspective: the visitors laying 3.5 is +3.5.
      [bet({ id: 1, game_id: 10 }), bet({ id: 2, game_id: 10, bet_type: "total", side: "over", line_taken: 54.5 })],
      teams,
      sports,
    );
    expect(feed.at).toBe(new Date(NOW).toISOString());
    expect(feed.games).toEqual([
      {
        id: 10,
        sport: "cfb",
        status: "in_progress",
        startTs: iso(-2 * H),
        clock: "Q3 4:12",
        away: "ALA",
        home: "UGA",
        awayName: "Alabama",
        homeName: "Georgia",
        awayPoints: 21,
        homePoints: 17,
        tickets: [
          { label: "ALA -3.5", state: "covering" },
          { label: "O 54.5", state: "losing" },
        ],
      },
    ]);
  });

  it("carries no stake, price or payout — the type has no room for one", () => {
    const rich = {
      ...bet({ id: 1, game_id: 10, result: "win" }),
      units: 5,
      odds: -110,
      payout_units: 4.55,
      book: "DraftKings",
      user_id: "aaaaaaaa-0000-0000-0000-000000000001",
      description: "Bama to cover, max bet",
    };
    const feed = buildWidgetFeed(
      NOW,
      [game({ id: 10, status: "final", start_ts: iso(-5 * H), current_period: 4, home_points: 20, away_points: 30 })],
      [rich],
      teams,
      sports,
    );
    const text = JSON.stringify(feed);
    for (const leak of ["units", "odds", "payout", "DraftKings", "aaaaaaaa", "max bet", "4.55", "-110"]) {
      expect(text).not.toContain(leak);
    }
    expect(Object.keys(feed.games[0].tickets[0]).sort()).toEqual(["label", "state"]);
    expect(feed.games[0].tickets[0].state).toBe("covering");
  });

  it("lists only games with a bet on them, and only inside the window", () => {
    const feed = buildWidgetFeed(
      NOW,
      [
        game({ id: 10 }),
        game({ id: 11 }), // no bet
        game({ id: 12, start_ts: iso(30 * 24 * H) }), // a bet, but weeks out
      ],
      [bet({ id: 1, game_id: 10 }), bet({ id: 2, game_id: 12 }), bet({ id: 3, game_id: null })],
      teams,
      sports,
    );
    expect(feed.games.map((g) => g.id)).toEqual([10]);
  });

  it("has no score before kickoff, even when the row carries a stale 0-0", () => {
    const feed = buildWidgetFeed(
      NOW,
      [game({ id: 10, home_points: 0, away_points: 0 })],
      [bet({ id: 1, game_id: 10 })],
      teams,
      sports,
    );
    expect(feed.games[0]).toMatchObject({
      clock: "",
      awayPoints: null,
      homePoints: null,
      tickets: [{ label: "ALA -3.5", state: "on" }],
    });
  });

  it("reads basketball in halves, and makes an abbreviation where the feed has none", () => {
    const feed = buildWidgetFeed(
      NOW,
      [
        game({
          id: 20,
          season_id: 202026,
          status: "in_progress",
          start_ts: iso(-H),
          current_period: 2,
          current_clock: "7:31",
          home_points: 60,
          away_points: 58,
          home_team_id: 4,
          away_team_id: 3,
        }),
        game({
          id: 21,
          season_id: 202026,
          status: "final",
          start_ts: iso(-4 * H),
          current_period: 3,
          home_points: 80,
          away_points: 77,
          home_team_id: 4,
          away_team_id: 3,
        }),
      ],
      [
        bet({ id: 1, game_id: 20, bet_type: "moneyline", side: "home", line_taken: null }),
        bet({ id: 2, game_id: 21, bet_type: "moneyline", side: "away", line_taken: null }),
      ],
      teams,
      sports,
    );
    expect(feed.games.map((g) => [g.sport, g.clock, g.home, g.tickets[0]])).toEqual([
      ["cbb", "2H 7:31", "NORT", { label: "NORT ML", state: "covering" }],
      ["cbb", "FINAL/OT", "NORT", { label: "DUKE ML", state: "losing" }],
    ]);
  });

  it("takes the grader's word on a final over the score's", () => {
    // A first-half bet: the full-game score cannot grade it, Sunday's grader has.
    const feed = buildWidgetFeed(
      NOW,
      [game({ id: 10, status: "final", start_ts: iso(-5 * H), current_period: 4, home_points: 20, away_points: 30 })],
      [bet({ id: 1, game_id: 10, bet_type: "first_half", side: "home", line_taken: -3, result: "win" })],
      teams,
      sports,
    );
    expect(feed.games[0].tickets[0].state).toBe("covering");
  });

  it("orders live, then next up, then finals newest first, and stops at the list's limit", () => {
    const many = Array.from({ length: WIDGET_MAX_GAMES + 5 }, (_, i) =>
      game({ id: 100 + i, start_ts: iso((i + 10) * H) }),
    );
    const feed = buildWidgetFeed(
      NOW,
      [
        game({ id: 1, status: "final", start_ts: iso(-20 * H), current_period: 4, home_points: 1, away_points: 0 }),
        game({ id: 2, status: "final", start_ts: iso(-4 * H), current_period: 4, home_points: 1, away_points: 0 }),
        game({ id: 3, start_ts: iso(5 * H) }),
        game({ id: 4, start_ts: iso(1 * H) }),
        game({ id: 5, status: "in_progress", start_ts: iso(-H), current_period: 1, current_clock: "9:00", home_points: 0, away_points: 0 }),
        ...many,
      ],
      [1, 2, 3, 4, 5, ...many.map((g) => g.id)].map((id) => bet({ id, game_id: id })),
      teams,
      sports,
    );
    expect(feed.games).toHaveLength(WIDGET_MAX_GAMES);
    expect(feed.games.slice(0, 3).map((g) => g.id)).toEqual([5, 4, 3]);

    const few = buildWidgetFeed(
      NOW,
      [
        game({ id: 1, status: "final", start_ts: iso(-20 * H), current_period: 4, home_points: 1, away_points: 0 }),
        game({ id: 2, status: "final", start_ts: iso(-4 * H), current_period: 4, home_points: 1, away_points: 0 }),
        game({ id: 4, start_ts: iso(1 * H) }),
      ],
      [1, 2, 4].map((id) => bet({ id, game_id: id })),
      teams,
      sports,
    );
    expect(few.games.map((g) => g.id)).toEqual([4, 2, 1]);
  });
});
