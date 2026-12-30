import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { Radio, Flame, Clock, ArrowRight, Trophy } from "lucide-react";
import { getFootballNews } from "@/lib/news";
import { getMatches, getStandings } from "@/lib/matches";
import { SPORT_CATEGORIES } from "@/lib/site-config";
import { MatchCard } from "@/components/MatchCard";
import { AdSlot } from "@/components/AdSlot";
import { AffiliateGear } from "@/components/AffiliateGear";

function formatDateId(iso: string): string {
  try {
    return (
      new Date(iso).toLocaleString("id-ID", {
        timeZone: "Asia/Jakarta",
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }) + " WIB"
    );
  } catch {
    return "Baru saja";
  }
}

async function HomeContent({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string }>;
}) {
  await connection();
  const { kategori } = await searchParams;
  const activeCategory =
    kategori && SPORT_CATEGORIES.includes(kategori as (typeof SPORT_CATEGORIES)[number])
      ? kategori
      : "Semua";

  const [articles, matches, standings] = await Promise.all([
    getFootballNews(activeCategory),
    getMatches(),
    getStandings(),
  ]);

  const liveMatches = matches.filter((m) => m.status === "LIVE");
  const featuredMatches = matches.slice(0, 4);
  const heroArticle = articles[0];
  const sideHeadlines = articles.slice(1, 4);
  const latestNews = articles.slice(4, 18);
  const primaryStandings = standings[0];

  const todayLabel = new Date().toLocaleDateString("id-ID", {
    timeZone: "Asia/Jakarta",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-7">
      {/* Live Score Ticker Bar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 px-1">
          <div className="flex items-center gap-2">
            <Radio className="h-4 w-4 text-red-600 animate-pulse" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
              Skor Langsung &amp; Jadwal ({liveMatches.length} Live)
            </span>
            <span className="hidden sm:inline text-[11px] font-medium text-slate-500">
              • {todayLabel}
            </span>
          </div>
          <Link
            href="/live"
            className="text-xs font-bold text-red-600 hover:text-red-700 inline-flex items-center gap-1"
          >
            Semua Jadwal <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {matches.length > 0 ? (
          <div className="flex gap-3 overflow-x-auto pb-1">
            {matches.slice(0, 10).map((m) => (
              <Link
                key={m.id}
                href={`/match/${m.id}`}
                className="min-w-[230px] shrink-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 hover:border-red-400 hover:bg-white transition-colors"
              >
                <div className="flex items-center justify-between text-[10px] font-bold mb-1.5">
                  <span className="text-slate-500">{m.leagueCode}</span>
                  {m.status === "LIVE" ? (
                    <span className="text-red-600">● LIVE {m.minute}</span>
                  ) : m.status === "FINISHED" ? (
                    <span className="text-slate-500">FT</span>
                  ) : (
                    <span className="text-emerald-700">{m.kickoff}</span>
                  )}
                </div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                  <span className="truncate pr-2">{m.homeTeam}</span>
                  <span className="font-mono">{m.homeScore ?? "-"}</span>
                </div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-900 mt-0.5">
                  <span className="truncate pr-2">{m.awayTeam}</span>
                  <span className="font-mono">{m.awayScore ?? "-"}</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="px-1 py-2 text-xs text-slate-500">
            Belum ada jadwal pertandingan aktif saat ini.
          </p>
        )}
      </section>

      {/* Active Category Indicator */}
      {activeCategory !== "Semua" && (
        <div className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-2.5">
          <span className="text-sm font-bold text-red-700">
            Menampilkan Berita: {activeCategory}
          </span>
          <Link
            href="/"
            className="text-xs font-bold text-red-600 hover:underline"
          >
            Lihat Semua Olahraga
          </Link>
        </div>
      )}

      {/* Hero Section: Berita Utama (ala Bola.com) */}
      {heroArticle && (
        <section className="grid gap-5 lg:grid-cols-12">
          <Link
            href={`/berita/${heroArticle.slug}`}
            className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 lg:col-span-7 min-h-[340px] flex flex-col justify-end shadow-sm"
          >
            <img
              src={heroArticle.image}
              alt={heroArticle.title}
              className="absolute inset-0 h-full w-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
            <div className="relative p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold mb-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-2.5 py-0.5 text-white font-bold">
                  <Flame className="h-3.5 w-3.5" /> {heroArticle.category}
                </span>
                <span className="text-slate-200">{heroArticle.source}</span>
                <span className="text-slate-400">•</span>
                <span className="text-amber-300">
                  {formatDateId(heroArticle.publishedAt)}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white group-hover:text-amber-300 transition-colors">
                {heroArticle.title}
              </h1>
              <p className="mt-2 line-clamp-2 text-sm text-slate-200">
                {heroArticle.summary}
              </p>
            </div>
          </Link>

          <div className="flex flex-col justify-between gap-3.5 lg:col-span-5">
            {sideHeadlines.map((item) => (
              <Link
                key={item.slug}
                href={`/berita/${item.slug}`}
                className="group flex gap-3.5 rounded-xl border border-slate-200 bg-white p-3 shadow-xs hover:border-red-400 hover:shadow-md transition-all"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-24 w-28 shrink-0 rounded-lg object-cover bg-slate-100"
                />
                <div className="flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-red-600">
                      {item.category}
                    </span>
                    <h2 className="mt-1 line-clamp-2 text-sm font-bold text-slate-900 group-hover:text-red-600 transition-colors">
                      {item.title}
                    </h2>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500">
                    <span className="font-medium">{item.source}</span>
                    <span>•</span>
                    <span>{formatDateId(item.publishedAt)}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Horizontal Ad Banner */}
      <AdSlot slotName="home-top-banner" format="horizontal" />

      {/* Main Content + Sidebar */}
      <section className="grid gap-8 lg:grid-cols-12">
        {/* Left: Latest Auto-Updated Multi-Sport News */}
        <div className="lg:col-span-8 space-y-5">
          <div className="flex items-center justify-between border-b-2 border-red-600 pb-2.5">
            <h2 className="text-xl font-extrabold text-slate-900">
              {activeCategory === "Semua"
                ? "Berita Olahraga Terkini"
                : `Berita ${activeCategory} Terkini`}
            </h2>
            <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700">
              Update Real-Time
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {latestNews.map((article) => (
              <Link
                key={article.slug}
                href={`/berita/${article.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs hover:border-red-400 hover:shadow-md transition-all"
              >
                <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-red-600 px-2.5 py-1 text-[10px] font-extrabold uppercase text-white shadow-xs">
                    {article.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="line-clamp-2 text-base font-bold text-slate-900 group-hover:text-red-600 transition-colors">
                      {article.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs text-slate-600 leading-relaxed">
                      {article.summary}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-500">
                    <span className="font-semibold text-slate-700">
                      {article.source}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />{" "}
                      {formatDateId(article.publishedAt)}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2">
              <h3 className="text-base font-extrabold text-slate-900">
                Match Center Terkini
              </h3>
              <Link
                href="/live"
                className="text-xs font-bold text-red-600 hover:underline"
              >
                Lihat Semua
              </Link>
            </div>
            <div className="space-y-3">
              {featuredMatches.map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          </div>

          {primaryStandings && (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-amber-500" />
                  <h3 className="text-sm font-extrabold text-slate-900">
                    Klasemen {primaryStandings.name}
                  </h3>
                </div>
                <Link
                  href="/klasemen"
                  className="text-xs font-bold text-red-600 hover:underline"
                >
                  Lengkap
                </Link>
              </div>
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 text-left">#</th>
                    <th className="py-2 text-left">Klub</th>
                    <th className="py-2 text-center">M</th>
                    <th className="py-2 text-right">Poin</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {primaryStandings.rows.slice(0, 6).map((row) => (
                    <tr key={row.team} className="text-slate-800">
                      <td className="py-2 font-mono text-slate-500">
                        {row.pos}
                      </td>
                      <td className="py-2 font-semibold">{row.team}</td>
                      <td className="py-2 text-center text-slate-500">
                        {row.played}
                      </td>
                      <td className="py-2 text-right font-extrabold text-red-600">
                        {row.points}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <AffiliateGear />
          <AdSlot slotName="sidebar-rectangle" format="rectangle" />
        </aside>
      </section>
    </div>
  );
}

export default function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-center text-sm text-slate-500">
          Memuat berita olahraga &amp; skor real-time...
        </div>
      }
    >
      <HomeContent searchParams={searchParams} />
    </Suspense>
  );
}
