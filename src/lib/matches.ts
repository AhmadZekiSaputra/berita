import { cacheLife } from "next/cache";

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
  stadium: string;
  homeTeam: string;
  awayTeam: string;
  homeShort: string;
  awayShort: string;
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

const SAMPLE_MATCHES: FootballMatch[] = [
  {
    id: "arsenal-vs-liverpool",
    league: "Premier League",
    leagueCode: "EPL",
    status: "LIVE",
    minute: "67'",
    kickoff: "Hari Ini, 22:00 WIB",
    stadium: "Emirates Stadium, London",
    homeTeam: "Arsenal",
    awayTeam: "Liverpool",
    homeShort: "ARS",
    awayShort: "LIV",
    homeScore: 2,
    awayScore: 1,
    youtubeEmbedId: "jfKfPfyJRdk",
    officialStreamName: "Vidio (Premier League)",
    officialStreamUrl: "https://www.vidio.com/categories/sports",
    stats: [
      { label: "Penguasaan Bola", home: "54%", away: "46%" },
      { label: "Total Tembakan", home: 13, away: 10 },
      { label: "Tembakan Tepat Sasaran", home: 6, away: 4 },
      { label: "Tendangan Sudut", home: 7, away: 5 },
      { label: "Pelanggaran", home: 8, away: 11 },
    ],
    commentary: [
      {
        minute: "65'",
        type: "info",
        text: "Peluang emas! Tendangan melengkung dari sisi kanan masih mampu ditepis kiper.",
      },
      {
        minute: "58'",
        type: "goal",
        text: "GOL! Arsenal kembali unggul lewat sepakan keras dari dalam kotak penalti.",
      },
      {
        minute: "49'",
        type: "card",
        text: "Kartu kuning diberikan kepada gelandang tim tamu karena tekel terlambat.",
      },
      {
        minute: "34'",
        type: "goal",
        text: "GOL! Liverpool menyamakan kedudukan lewat serangan balik cepat.",
      },
      {
        minute: "19'",
        type: "goal",
        text: "GOL! Sundulan tajam memanfaatkan sepak pojok membuka keunggulan tuan rumah.",
      },
    ],
    lineups: {
      home: [
        "Raya (GK)",
        "White",
        "Saliba",
        "Gabriel",
        "Timber",
        "Rice",
        "Odegaard",
        "Merino",
        "Saka",
        "Havertz",
        "Martinelli",
      ],
      away: [
        "Alisson (GK)",
        "Alexander-Arnold",
        "Konate",
        "Van Dijk",
        "Robertson",
        "Gravenberch",
        "Mac Allister",
        "Szoboszlai",
        "Salah",
        "Nunez",
        "Diaz",
      ],
    },
  },
  {
    id: "indonesia-vs-japan-u23",
    league: "Laga Internasional",
    leagueCode: "INT",
    status: "LIVE",
    minute: "41'",
    kickoff: "Hari Ini, 19:30 WIB",
    stadium: "Stadion Utama Gelora Bung Karno",
    homeTeam: "Indonesia",
    awayTeam: "Australia",
    homeShort: "IDN",
    awayShort: "AUS",
    homeScore: 1,
    awayScore: 1,
    youtubeEmbedId: "dQw4w9WgXcQ",
    officialStreamName: "RCTI+ / Vision+",
    officialStreamUrl: "https://www.visionplus.id/sports",
    stats: [
      { label: "Penguasaan Bola", home: "48%", away: "52%" },
      { label: "Total Tembakan", home: 7, away: 8 },
      { label: "Tembakan Tepat Sasaran", home: 3, away: 3 },
      { label: "Tendangan Sudut", home: 4, away: 3 },
      { label: "Pelanggaran", home: 6, away: 7 },
    ],
    commentary: [
      {
        minute: "39'",
        type: "info",
        text: "Indonesia menekan lewat sisi sayap kiri, umpan silang masih diblok bek lawan.",
      },
      {
        minute: "28'",
        type: "goal",
        text: "GOL! Tim tamu menyamakan skor melalui situasi bola mati.",
      },
      {
        minute: "14'",
        type: "goal",
        text: "GOL! Timnas Indonesia unggul lebih dulu lewat penyelesaian dingin di depan gawang!",
      },
    ],
    lineups: {
      home: [
        "Maarten Paes (GK)",
        "Sandy Walsh",
        "Jay Idzes",
        "Rizky Ridho",
        "Justin Hubner",
        "Calvin Verdonk",
        "Thom Haye",
        "Ivar Jenner",
        "Marselino Ferdinan",
        "Rafael Struick",
        "Ragnar Oratmangoen",
      ],
      away: [
        "Ryan (GK)",
        "Circati",
        "Souttar",
        "Rowles",
        "Behich",
        "Irvine",
        "Baccus",
        "Metcalfe",
        "Boyle",
        "Duke",
        "Goodwin",
      ],
    },
  },
  {
    id: "real-madrid-vs-barcelona",
    league: "La Liga",
    leagueCode: "LAL",
    status: "UPCOMING",
    kickoff: "Besok, 03:00 WIB",
    stadium: "Santiago Bernabeu, Madrid",
    homeTeam: "Real Madrid",
    awayTeam: "Barcelona",
    homeShort: "RMA",
    awayShort: "BAR",
    homeScore: null,
    awayScore: null,
    officialStreamName: "beIN Sports Connect",
    officialStreamUrl: "https://connect-id.beinsports.com/",
    stats: [
      { label: "Head-to-Head (5 Laga)", home: "3 Menang", away: "2 Menang" },
      { label: "Rata-rata Gol", home: "2.4", away: "2.6" },
    ],
    commentary: [
      {
        minute: "PRE",
        type: "info",
        text: "Pertandingan El Clasico siap digelar. Pantau live score dan statistik resmi di halaman ini saat kick-off.",
      },
    ],
    lineups: {
      home: ["Courtois", "Carvajal", "Militao", "Rudiger", "Mendy", "Valverde", "Tchouameni", "Bellingham", "Rodrygo", "Mbappe", "Vinicius Jr"],
      away: ["Pena", "Kounde", "Cubarsi", "Martinez", "Balde", "Casado", "Pedri", "Olmo", "Yamal", "Lewandowski", "Raphinha"],
    },
  },
  {
    id: "persib-vs-persija",
    league: "Liga 1 Indonesia",
    leagueCode: "ID1",
    status: "UPCOMING",
    kickoff: "Besok, 19:00 WIB",
    stadium: "Gelora Bandung Lautan Api",
    homeTeam: "Persib Bandung",
    awayTeam: "Persija Jakarta",
    homeShort: "PSB",
    awayShort: "PSJ",
    homeScore: null,
    awayScore: null,
    officialStreamName: "Vidio / Indosiar",
    officialStreamUrl: "https://www.vidio.com/categories/sports",
    stats: [
      { label: "Posisi Klasemen", home: "#2", away: "#4" },
      { label: "Rekor Kandang/Tandang", home: "Tak Terkalahkan", away: "3 Menang Beruntun" },
    ],
    commentary: [
      {
        minute: "PRE",
        type: "info",
        text: "Big match Liga 1 Indonesia. Saksikan siaran resminya di Indosiar dan Vidio.",
      },
    ],
    lineups: {
      home: ["Kevin Mendoza", "Henhen", "Nick Kuipers", "Gustavo Franca", "Edo Febriansah", "Marc Klok", "Dedi Kusnandar", "Tyronne", "Beckham Putra", "Ciro Alves", "David da Silva"],
      away: ["Andritany", "Rio Fahmi", "Ondrej Kudela", "Rizky Ridho", "Firza Andika", "Maciej Gajos", "Ramon Bueno", "Hanif Sjahbandi", "Ryo Matsumura", "Gustavo Almeida", "Witan Sulaeman"],
    },
  },
  {
    id: "man-city-vs-chelsea",
    league: "Premier League",
    leagueCode: "EPL",
    status: "FINISHED",
    minute: "FT",
    kickoff: "Kemarin, 23:30 WIB",
    stadium: "Etihad Stadium, Manchester",
    homeTeam: "Manchester City",
    awayTeam: "Chelsea",
    homeShort: "MCI",
    awayShort: "CHE",
    homeScore: 3,
    awayScore: 2,
    officialStreamName: "Vidio (Highlight Resmi)",
    officialStreamUrl: "https://www.vidio.com/categories/sports",
    stats: [
      { label: "Penguasaan Bola", home: "61%", away: "39%" },
      { label: "Total Tembakan", home: 16, away: 11 },
      { label: "Tembakan Tepat Sasaran", home: 7, away: 5 },
    ],
    commentary: [
      { minute: "90+4'", type: "info", text: "Peluit panjang dibunyikan! Manchester City mengamankan 3 poin penuh." },
      { minute: "82'", type: "goal", text: "GOL! Gol penentu kemenangan tercipta di menit-menit akhir laga." },
    ],
    lineups: {
      home: ["Ederson", "Walker", "Dias", "Akanji", "Gvardiol", "Kovacic", "De Bruyne", "Foden", "Silva", "Doku", "Haaland"],
      away: ["Sanchez", "Gusto", "Fofana", "Colwill", "Cucurella", "Caicedo", "Enzo", "Palmer", "Madueke", "Neto", "Jackson"],
    },
  },
];

const SAMPLE_STANDINGS: LeagueStandings[] = [
  {
    id: "epl",
    name: "Premier League",
    rows: [
      { pos: 1, team: "Liverpool", played: 19, won: 14, drawn: 4, lost: 1, gd: "+27", points: 46 },
      { pos: 2, team: "Arsenal", played: 19, won: 12, drawn: 5, lost: 2, gd: "+21", points: 41 },
      { pos: 3, team: "Chelsea", played: 19, won: 11, drawn: 4, lost: 4, gd: "+16", points: 37 },
      { pos: 4, team: "Manchester City", played: 19, won: 10, drawn: 4, lost: 5, gd: "+12", points: 34 },
      { pos: 5, team: "Newcastle Utd", played: 19, won: 9, drawn: 5, lost: 5, gd: "+9", points: 32 },
    ],
  },
  {
    id: "liga1",
    name: "Liga 1 Indonesia",
    rows: [
      { pos: 1, team: "Persebaya Surabaya", played: 17, won: 11, drawn: 4, lost: 2, gd: "+13", points: 37 },
      { pos: 2, team: "Persib Bandung", played: 17, won: 10, drawn: 6, lost: 1, gd: "+17", points: 36 },
      { pos: 3, team: "Persija Jakarta", played: 17, won: 9, drawn: 4, lost: 4, gd: "+11", points: 31 },
      { pos: 4, team: "PSM Makassar", played: 17, won: 8, drawn: 6, lost: 3, gd: "+8", points: 30 },
      { pos: 5, team: "Borneo FC", played: 17, won: 8, drawn: 4, lost: 5, gd: "+7", points: 28 },
    ],
  },
];

export async function getMatches(): Promise<FootballMatch[]> {
  "use cache";
  cacheLife("minutes");

  const apiKey = process.env.FOOTBALL_DATA_API_KEY;
  if (apiKey) {
    try {
      const res = await fetch("https://api.football-data.org/v4/matches", {
        headers: { "X-Auth-Token": apiKey },
        signal: AbortSignal.timeout(4000),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          matches?: Array<{
            id: number;
            competition?: { name?: string; code?: string };
            status?: string;
            utcDate?: string;
            homeTeam?: { name?: string; tla?: string };
            awayTeam?: { name?: string; tla?: string };
            score?: { fullTime?: { home?: number | null; away?: number | null } };
          }>;
        };

        if (data.matches && data.matches.length > 0) {
          const liveMatches: FootballMatch[] = data.matches
            .slice(0, 8)
            .map((m) => {
              const status: MatchStatus =
                m.status === "IN_PLAY" || m.status === "PAUSED"
                  ? "LIVE"
                  : m.status === "FINISHED"
                    ? "FINISHED"
                    : "UPCOMING";

              return {
                id: `fd-${m.id}`,
                league: m.competition?.name || "Kompetisi Resmi",
                leagueCode: m.competition?.code || "PRO",
                status,
                minute: status === "LIVE" ? "LIVE" : status === "FINISHED" ? "FT" : undefined,
                kickoff: m.utcDate
                  ? new Date(m.utcDate).toLocaleString("id-ID", {
                      day: "2-digit",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    }) + " WIB"
                  : "Jadwal Resmi",
                stadium: "Stadion Resmi",
                homeTeam: m.homeTeam?.name || "Home",
                awayTeam: m.awayTeam?.name || "Away",
                homeShort: m.homeTeam?.tla || "HOM",
                awayShort: m.awayTeam?.tla || "AWY",
                homeScore: m.score?.fullTime?.home ?? null,
                awayScore: m.score?.fullTime?.away ?? null,
                officialStreamName: "Platform Hak Siar Resmi",
                officialStreamUrl: "https://www.vidio.com/categories/sports",
                stats: [
                  { label: "Status Pertandingan", home: status, away: status },
                ],
                commentary: [
                  {
                    minute: status === "LIVE" ? "LIVE" : "INFO",
                    type: "info",
                    text: "Data skor diperbarui otomatis dari Football-Data API.",
                  },
                ],
                lineups: { home: [], away: [] },
              };
            });

          return [...liveMatches, ...SAMPLE_MATCHES];
        }
      }
    } catch {
      // Fallback gracefully to sample matches
    }
  }

  return SAMPLE_MATCHES;
}

export async function getMatchById(
  id: string
): Promise<FootballMatch | undefined> {
  const matches = await getMatches();
  return matches.find((m) => m.id === id);
}

export async function getStandings(): Promise<LeagueStandings[]> {
  "use cache";
  cacheLife("hours");
  return SAMPLE_STANDINGS;
}
