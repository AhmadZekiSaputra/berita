export type MatchStatus = "LIVE" | "UPCOMING" | "FINISHED";

export interface MatchStat {
  label: string;
  home: number | string;
  away: number | string;
}

export interface CommentaryEvent {
  minute: string;
  type: "goal" | "card" | "sub" | "info";
  text: string;
}

export interface FootballMatch {
  id: string;
  league: string;
  leagueCode: string;
  status: MatchStatus;
  minute?: string;
  kickoff: string;
  kickoffTimestamp: number;
  stadium: string;
  homeTeam: string;
  awayTeam: string;
  homeShort: string;
  awayShort: string;
  homeLogo?: string;
  awayLogo?: string;
  homeScore: number | null;
  awayScore: number | null;
  youtubeEmbedId?: string;
  officialStreamName: string;
  officialStreamUrl: string;
  stats: MatchStat[];
  commentary: CommentaryEvent[];
  lineups: {
    home: string[];
    away: string[];
  };
}

export interface StandingRow {
  pos: number;
  team: string;
  logo?: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gd: string;
  points: number;
}

export interface LeagueStandings {
  id: string;
  name: string;
  rows: StandingRow[];
}

const LEAGUES = [
  {
    slug: "ksa.1",
    name: "Liga Arab (Saudi Pro League)",
    code: "KSA",
    stream: "Vision+ / SPOTV",
    streamUrl: "https://www.visionplus.id/sports",
  },
  {
    slug: "eng.1",
    name: "Premier League",
    code: "EPL",
    stream: "Vidio (Premier League)",
    streamUrl: "https://www.vidio.com/categories/sports",
  },
  {
    slug: "esp.1",
    name: "La Liga",
    code: "LAL",
    stream: "beIN Sports Connect",
    streamUrl: "https://connect-id.beinsports.com/",
  },
  {
    slug: "ita.1",
    name: "Serie A",
    code: "SER",
    stream: "Vidio / beIN Sports",
    streamUrl: "https://www.vidio.com/categories/sports",
  },
  {
    slug: "ger.1",
    name: "Bundesliga",
    code: "BUN",
    stream: "Vision+ / RCTI+",
    streamUrl: "https://www.visionplus.id/sports",
  },
  {
    slug: "fra.1",
    name: "Ligue 1",
    code: "L1F",
    stream: "beIN Sports Connect",
    streamUrl: "https://connect-id.beinsports.com/",
  },
  {
    slug: "ned.1",
    name: "Eredivisie",
    code: "ERE",
    stream: "Vidio / MNC Vision",
    streamUrl: "https://www.vidio.com/categories/sports",
  },
  {
    slug: "uefa.champions",
    name: "UEFA Champions League",
    code: "UCL",
    stream: "Vidio / SCTV",
    streamUrl: "https://www.vidio.com/categories/sports",
  },
  {
    slug: "uefa.europa",
    name: "UEFA Europa League",
    code: "UEL",
    stream: "Vidio / SCTV",
    streamUrl: "https://www.vidio.com/categories/sports",
  },
  {
    slug: "afc.champions",
    name: "AFC Champions League",
    code: "ACL",
    stream: "RCTI+ / Vision+",
    streamUrl: "https://www.rctiplus.com/",
  },
  {
    slug: "usa.1",
    name: "MLS Amerika",
    code: "MLS",
    stream: "Apple TV / MLS Season Pass",
    streamUrl: "https://tv.apple.com/",
  },
];

function formatKickoffWib(isoDate?: string): string {
  if (!isoDate) return "Jadwal Resmi";
  try {
    return (
      new Date(isoDate).toLocaleString("id-ID", {
        timeZone: "Asia/Jakarta",
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      }) + " WIB"
    );
  } catch {
    return "Jadwal Resmi";
  }
}

interface EspnCompetitor {
  homeAway?: string;
  score?: string;
  team?: {
    displayName?: string;
    abbreviation?: string;
    logo?: string;
  };
  statistics?: Array<{
    name?: string;
    displayValue?: string;
  }>;
}

interface EspnEvent {
  id?: string;
  date?: string;
  competitions?: Array<{
    venue?: { fullName?: string };
    status?: {
      displayClock?: string;
      type?: { state?: string; shortDetail?: string };
    };
    competitors?: EspnCompetitor[];
  }>;
}

export async function getMatches(): Promise<FootballMatch[]> {
  const results: FootballMatch[] = [];

  await Promise.allSettled(
    LEAGUES.map(async (league) => {
      try {
        const res = await fetch(
          `https://site.api.espn.com/apis/site/v2/sports/soccer/${league.slug}/scoreboard`,
          { cache: "no-store", signal: AbortSignal.timeout(5000) }
        );
        if (!res.ok) return;
        const data = (await res.json()) as { events?: EspnEvent[] };

        const MAX_PAST_AGE_MS = 14 * 24 * 60 * 60 * 1000; // 14 days
        const nowMs = Date.now();

        (data.events || []).slice(0, 6).forEach((ev) => {
          const comp = ev.competitions?.[0];
          const home = comp?.competitors?.find((c) => c.homeAway === "home");
          const away = comp?.competitors?.find((c) => c.homeAway === "away");
          if (!home || !away || !ev.id) return;

          const kickoffTimestamp = ev.date ? Date.parse(ev.date) || 0 : 0;
          // Skip stale/outdated matches older than 14 days
          if (kickoffTimestamp > 0 && nowMs - kickoffTimestamp > MAX_PAST_AGE_MS) {
            return;
          }

          const state = comp?.status?.type?.state;
          const status: MatchStatus =
            state === "in"
              ? "LIVE"
              : state === "post"
                ? "FINISHED"
                : "UPCOMING";

          const homeScore =
            status === "UPCOMING" ? null : Number(home.score ?? 0);
          const awayScore =
            status === "UPCOMING" ? null : Number(away.score ?? 0);

          const getStat = (compObj: EspnCompetitor, statName: string) =>
            compObj.statistics?.find((s) => s.name === statName)
              ?.displayValue ?? "-";

          results.push({
            id: `${league.code.toLowerCase()}-${ev.id}`,
            league: league.name,
            leagueCode: league.code,
            status,
            minute:
              status === "LIVE"
                ? comp?.status?.displayClock || "LIVE"
                : status === "FINISHED"
                  ? "FT"
                  : undefined,
            kickoff: formatKickoffWib(ev.date),
            kickoffTimestamp,
            stadium: comp?.venue?.fullName || "Stadion Resmi",
            homeTeam: home.team?.displayName || "Home",
            awayTeam: away.team?.displayName || "Away",
            homeShort: home.team?.abbreviation || "HOM",
            awayShort: away.team?.abbreviation || "AWY",
            homeLogo: home.team?.logo,
            awayLogo: away.team?.logo,
            homeScore,
            awayScore,
            officialStreamName: league.stream,
            officialStreamUrl: league.streamUrl,
            stats: [
              {
                label: "Penguasaan Bola",
                home: getStat(home, "possessionPct"),
                away: getStat(away, "possessionPct"),
              },
              {
                label: "Total Tembakan",
                home: getStat(home, "totalShots"),
                away: getStat(away, "totalShots"),
              },
              {
                label: "Tembakan Tepat Sasaran",
                home: getStat(home, "shotsOnTarget"),
                away: getStat(away, "shotsOnTarget"),
              },
            ],
            commentary: [
              {
                minute:
                  status === "LIVE"
                    ? comp?.status?.displayClock || "LIVE"
                    : status === "FINISHED"
                      ? "FT"
                      : "PRE",
                type: "info",
                text:
                  status === "LIVE"
                    ? "Pertandingan sedang berlangsung secara real-time."
                    : status === "FINISHED"
                      ? `Pertandingan telah selesai (${comp?.status?.type?.shortDetail || "Full Time"}).`
                      : `Jadwal kick-off: ${formatKickoffWib(ev.date)}.`,
              },
            ],
            lineups: { home: [], away: [] },
          });
        });
      } catch {
        // Skip unreachable league gracefully
      }
    })
  );

  // Sort LIVE first (earliest kickoff), then UPCOMING chronologically (soonest -> later),
  // then FINISHED (most recent first)
  const order: Record<MatchStatus, number> = {
    LIVE: 0,
    UPCOMING: 1,
    FINISHED: 2,
  };
  return results.sort((a, b) => {
    const statusDiff = order[a.status] - order[b.status];
    if (statusDiff !== 0) return statusDiff;
    if (a.status === "FINISHED") {
      return b.kickoffTimestamp - a.kickoffTimestamp;
    }
    return a.kickoffTimestamp - b.kickoffTimestamp;
  });
}

export async function getMatchById(
  id: string
): Promise<FootballMatch | undefined> {
  const matches = await getMatches();
  return matches.find((m) => m.id === id);
}

interface EspnStandingEntry {
  team?: {
    displayName?: string;
    logos?: Array<{ href?: string }>;
  };
  stats?: Array<{ name?: string; value?: number; displayValue?: string }>;
}

export async function getStandings(): Promise<LeagueStandings[]> {
  const targets = [
    { slug: "eng.1", id: "epl", name: "Premier League" },
    { slug: "esp.1", id: "laliga", name: "La Liga" },
    { slug: "ita.1", id: "seriea", name: "Serie A" },
    { slug: "ger.1", id: "bundesliga", name: "Bundesliga" },
    { slug: "fra.1", id: "ligue1", name: "Ligue 1" },
    { slug: "ksa.1", id: "ksa", name: "Liga Arab" },
  ];

  const standingsList: LeagueStandings[] = [];

  await Promise.allSettled(
    targets.map(async (t) => {
      try {
        const res = await fetch(
          `https://site.api.espn.com/apis/v2/sports/soccer/${t.slug}/standings`,
          { cache: "no-store", signal: AbortSignal.timeout(5000) }
        );
        if (!res.ok) return;
        const data = (await res.json()) as {
          children?: Array<{ standings?: { entries?: EspnStandingEntry[] } }>;
        };
        const entries = data.children?.[0]?.standings?.entries || [];
        if (entries.length === 0) return;

        const rows: StandingRow[] = entries.slice(0, 20).map((entry, idx) => {
          const val = (name: string) =>
            Number(entry.stats?.find((s) => s.name === name)?.value ?? 0);
          const disp = (name: string) =>
            entry.stats?.find((s) => s.name === name)?.displayValue ?? "0";

          return {
            pos: val("rank") || idx + 1,
            team: entry.team?.displayName || "Club",
            logo: entry.team?.logos?.[0]?.href,
            played: val("gamesPlayed"),
            won: val("wins"),
            drawn: val("ties"),
            lost: val("losses"),
            gd: disp("pointDifferential"),
            points: val("points"),
          };
        });

        standingsList.push({ id: t.id, name: t.name, rows });
      } catch {
        // Skip unreachable standings
      }
    })
  );

  return standingsList;
}
