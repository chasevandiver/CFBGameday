/**
 * The widget feed (WIDGET-1): the owner's bets, for a surface that cannot
 * sign in and is not allowed to hold a key.
 *
 * Owner request, 2026-12-15: the games he has bet on, on his iPhone's Lock
 * Screen and Home Screen. A widget there fetches a URL and nothing else — no
 * session, and no secret in the address either, which rules out the calendar
 * key the Fire TV overlay carries (`/api/ticker?k=`). Asked how it should get
 * his bets, he chose a keyless feed here over an hourly copy or a tap-to-load
 * connector.
 *
 * ## So this is public, and it is built to be worth nothing to a stranger
 *
 * Anyone who has the address can read it. What they read is which games one
 * person is on, the line he holds, and whether it is covering — what he would
 * say out loud in the room. Deliberately absent, and the type has no field
 * for any of it: units, odds, payouts, the ledger record, the book, a name,
 * a user id, pick'em picks, and every bet that is not on a game.
 *
 * ## Fails closed
 *
 * One environment variable. Without it the route answers 404, as if it were
 * not there: a deploy that has not been told to publish anyone's bets
 * publishes nobody's.
 *
 *   WIDGET_FEED_USER_ID  the owner's `profiles.id`
 */

import { breakLabel, overtimeSuffix, periodLabel } from "./kick";
import type { Sport } from "./league";
import { isUuid } from "./log-for";
import { tickerTickets, type TickerMine } from "./ticker";

/** A final stays on the widget this long after it kicked off. */
const FINAL_MS = 24 * 3600 * 1000;
/** How far ahead a bet is worth a row: this week's card, not the bowl in three weeks. */
const AHEAD_MS = 7 * 24 * 3600 * 1000;
/** A game still "scheduled" this long after its kickoff is a delay; past it, a dead row. */
const LATE_MS = 6 * 3600 * 1000;
/** What a widget's list can hold. */
export const WIDGET_MAX_GAMES = 40;
/** The newest bets read; a settled bet falls out through the game window, not this. */
export const WIDGET_BET_READ = 200;

/** Whose bets the feed publishes, or null when the feed is off. */
export function widgetFeedUser(env: NodeJS.ProcessEnv = process.env): string | null {
  const id = (env.WIDGET_FEED_USER_ID ?? "").trim();
  return isUuid(id) ? id : null;
}

export interface WidgetTicket {
  /** The line held, as the TV overlay prints it: "ALA -3.5", "O 54.5", "OSU ML". */
  label: string;
  /** "on" until a score can grade it. */
  state: TickerMine;
}

export interface WidgetGame {
  id: number;
  sport: Sport;
  status: "scheduled" | "in_progress" | "final";
  /** Kickoff, ISO. The widget words it in the phone's own zone. */
  startTs: string | null;
  /** "Q3 4:12", "HALFTIME", "2H 7:31", "FINAL/OT". Empty before kickoff. */
  clock: string;
  away: string;
  home: string;
  awayName: string | null;
  homeName: string | null;
  awayPoints: number | null;
  homePoints: number | null;
  tickets: WidgetTicket[];
}

export interface WidgetFeed {
  at: string;
  games: WidgetGame[];
}

export interface FeedGameRow {
  id: number;
  season_id: number;
  status: string;
  start_ts: string | null;
  current_period: number | null;
  current_clock: string | null;
  home_points: number | null;
  away_points: number | null;
  home_team_id: number;
  away_team_id: number;
}

export interface FeedBetRow {
  id: number;
  game_id: number | null;
  bet_type: string;
  side: string | null;
  line_taken: number | null;
  result: "win" | "loss" | "push" | "void" | null;
}

export interface FeedTeamRow {
  id: number;
  school: string;
  abbreviation: string | null;
}

const abbrOf = (t: FeedTeamRow | undefined): string =>
  t === undefined
    ? "?"
    : (t.abbreviation ??
      t.school
        .replace(/[^A-Za-z]/g, "")
        .slice(0, 4)
        .toUpperCase());

/** Live, about to be played, or just finished: the three reasons for a row. */
export function inWidgetWindow(
  g: Pick<FeedGameRow, "status" | "start_ts">,
  now: number,
): g is FeedGameRow & { status: WidgetGame["status"] } {
  if (g.status === "in_progress") return true;
  const kick = g.start_ts ? Date.parse(g.start_ts) : NaN;
  if (Number.isNaN(kick)) return false;
  if (g.status === "final") return now - kick <= FINAL_MS;
  if (g.status === "scheduled") return kick >= now - LATE_MS && kick - now <= AHEAD_MS;
  return false;
}

function clockOf(g: FeedGameRow, sport: Sport): string {
  if (g.status === "in_progress") {
    return (
      breakLabel(g.current_period, g.current_clock, sport) ??
      `${periodLabel(g.current_period, sport)}${g.current_clock ? ` ${g.current_clock}` : ""}`
    );
  }
  if (g.status === "final") {
    return `FINAL${overtimeSuffix(g.current_period, sport).replace(" / ", "/")}`;
  }
  return "";
}

const RANK: Record<WidgetGame["status"], number> = { in_progress: 0, scheduled: 1, final: 2 };

/**
 * The payload, from rows the route has already read. Pure, so the whole of
 * what a stranger can learn is one function a test can hold up to the light.
 *
 * The verdict on each ticket is `tickerTickets`' — the one the TV overlay and
 * the card aura already print — so the phone can never disagree with the
 * television about whether a bet is covering.
 *
 * Order: what is being played, then what is next, then what just ended; the
 * newest final first, since last night's late game is the one still being
 * talked about.
 */
export function buildWidgetFeed(
  now: number,
  games: FeedGameRow[],
  bets: FeedBetRow[],
  teams: FeedTeamRow[],
  sportBySeason: Map<number, Sport>,
): WidgetFeed {
  const teamById = new Map(teams.map((t) => [t.id, t]));
  const betsByGame = new Map<number, FeedBetRow[]>();
  for (const b of bets) {
    if (b.game_id === null) continue;
    betsByGame.set(b.game_id, [...(betsByGame.get(b.game_id) ?? []), b]);
  }

  const out: WidgetGame[] = [];
  for (const g of games) {
    const mine = betsByGame.get(g.id) ?? [];
    if (mine.length === 0 || !inWidgetWindow(g, now)) continue;
    const sport = sportBySeason.get(g.season_id) ?? "cfb";
    const home = teamById.get(g.home_team_id);
    const away = teamById.get(g.away_team_id);
    const tickets = tickerTickets(
      g.status,
      g.home_points,
      g.away_points,
      mine.map((b) => ({
        id: b.id,
        betType: b.bet_type,
        side: b.side,
        line: b.line_taken === null ? null : Number(b.line_taken),
        result: b.result,
      })),
      [],
      abbrOf(home),
      abbrOf(away),
    );
    out.push({
      id: g.id,
      sport,
      status: g.status,
      startTs: g.start_ts,
      clock: clockOf(g, sport),
      away: abbrOf(away),
      home: abbrOf(home),
      awayName: away?.school ?? null,
      homeName: home?.school ?? null,
      // A scheduled row can carry a stale 0-0 from the feed; before kickoff
      // there is no score.
      awayPoints: g.status === "scheduled" ? null : g.away_points,
      homePoints: g.status === "scheduled" ? null : g.home_points,
      // Rebuilt field by field: a ticket carries units, and this feed does not.
      tickets: tickets.map((t) => ({ label: t.label, state: t.state })),
    });
  }

  const kick = (g: WidgetGame) => (g.startTs ? Date.parse(g.startTs) : 0);
  out.sort(
    (a, b) =>
      RANK[a.status] - RANK[b.status] ||
      (a.status === "final" ? kick(b) - kick(a) : kick(a) - kick(b)) ||
      a.id - b.id,
  );
  return { at: new Date(now).toISOString(), games: out.slice(0, WIDGET_MAX_GAMES) };
}
