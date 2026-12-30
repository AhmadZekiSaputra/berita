import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { Radio, Flame, Clock, ArrowRight, Trophy } from "lucide-react";
import { getFootballNews } from "@/lib/news";
import { getMatches, getStandings } from "@/lib/matches";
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

async function HomeContent() {
  await connection();

  const [articles, matches, standings] = await Promise.all([
    getFootballNews(),
    getMatches(),
    getStandings(),
  ]);

  const liveMatches = matches.filter((m) => m.status === "LIVE");
  const featuredMatches = matches.slice(0, 4);
  const heroArticle = articles[0];
  const sideHeadlines = articles.slice(1, 4);
  const latestNews = articles.slice(4, 16);
  const primaryStandings = standings[0];

  const todayLabel = new Date().toLocaleDateString("id-ID", {
    timeZone: "Asia/Jakarta",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-8">
      {/* Live Score Ticker Bar */}
      <section className="rounded-2xl border border-slate-800 bg-[#111827] p-3">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 px-1">
          <div className="flex items-center gap-2">
            <Radio className="h-4 w-4 text-rose-500 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider text-white">
              Skor Langsung &amp; Jadwal ({liveMatches.length} Live)
            </span>
            <span className="hidden sm:inline text-[11px] text-slate-400">
              • {todayLabel}
            </span>
          </div>
          <Link
            href="/live"
            className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1"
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
                className="min-w-[230px] shrink-0 rounded-xl border border-slate-800 bg-[#0b0f17] px-3.5 py-2.5 hover:border-emerald-500/50 transition-colors"
              >
                <div className="flex items-center justify-between text-[10px] font-semibold mb-1.5">
                  <span className="text-slate-400">{m.leagueCode}</span>
                  {m.status === "LIVE" ? (
                    <span className="text-rose-400 font-bold">
                      ● LIVE {m.minute}
                    </span>
                  ) : m.status === "FINISHED" ? (
                    <span className="text-slate-500">FT</span>
                  ) : (
                    <span className="text-emerald-400">{m.kickoff}</span>
                  )}
                </div>
                <div className="flex items-center justify-between text-xs font-semibold text-white">
                  <span className="truncate pr-2">{m.homeTeam}</span>
                  <span className="font-mono">{m.homeScore ?? "-"}</span>
                </div>
                <div className="flex items-center justify-between text-xs font-semibold text-white mt-0.5">
                  <span className="truncate pr-2">{m.awayTeam}</span>
                  <span className="font-mono">{m.awayScore ?? "-"}</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="px-1 py-2 text-xs text-slate-400">
            Belum ada jadwal pertandingan aktif saat ini.
          </p>
        )}
      </section>

      {/* Hero Section: Berita Utama */}
      {heroArticle && (
        <section className="grid gap-5 lg:grid-cols-12">
          <Link
            href={`/berita/${heroArticle.slug}`}
            className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-[#131b29] lg:col-span-7 min-h-[320px] flex flex-col justify-end"
          >
            <img
              src={heroArticle.image}
              alt={heroArticle.title}
              className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f17] via-[#0b0f17]/75 to-transparent" />
            <div className="relative p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold mb-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-2.5 py-0.5 text-slate-950 font-bold">
                  <Flame className="h-3.5 w-3.5" /> {heroArticle.category}
                </span>
                <span className="text-slate-300">{heroArticle.source}</span>
                <span className="text-slate-400">•</span>
                <span className="text-emerald-300">
                  {formatDateId(heroArticle.publishedAt)}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white group-hover:text-emerald-300 transition-colors">
                {heroArticle.title}
              </h1>
              <p className="mt-2 line-clamp-2 text-sm text-slate-300">
                {heroArticle.summary}
              </p>
            </div>
          </Link>

          <div className="flex flex-col justify-between gap-3.5 lg:col-span-5">
            {sideHeadlines.map((item) => (
              <Link
                key={item.slug}
                href={`/berita/${item.slug}`}
                className="group flex gap-3.5 rounded-xl border border-slate-800/90 bg-[#131b29] p-3 hover:border-emerald-500/40 transition-colors"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-24 w-28 shrink-0 rounded-lg object-cover bg-slate-800"
                />
                <div className="flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                      {item.category}
                    </span>
                    <h2 className="mt-1 line-clamp-2 text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                      {item.title}
                    </h2>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-400">
                    <span>{item.source}</span>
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
        {/* Left: Latest Auto-Updated News */}
        <div className="lg:col-span-8 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-xl font-extrabold text-white">
              Berita Bola Terkini (Real-Time)
            </h2>
            <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
              Live RSS Sync
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {latestNews.map((article) => (
              <Link
                key={article.slug}
                href={`/berita/${article.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#131b29] hover:border-emerald-500/40 transition-all"
              >
                <div className="relative h-44 w-full overflow-hidden bg-slate-800">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-slate-950/80 px-2.5 py-1 text-[10px] font-bold uppercase text-emerald-400 backdrop-blur-sm">
                    {article.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <h3 className="line-clamp-2 text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
                      {article.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs text-slate-400 leading-relaxed">
                      {article.summary}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3 text-[11px] text-slate-500">
                    <span className="font-medium text-slate-400">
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

        {/* Right Sidebar: Live Matches, Standings, Affiliate, Ads */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-white">
                Match Center Terkini
              </h3>
              <Link
                href="/live"
                className="text-xs font-semibold text-emerald-400 hover:underline"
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
            <div className="rounded-2xl border border-slate-800/90 bg-[#131b29] p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-amber-400" />
                  <h3 className="text-sm font-bold text-white">
                    Klasemen {primaryStandings.name}
                  </h3>
                </div>
                <Link
                  href="/klasemen"
                  className="text-xs font-semibold text-emerald-400 hover:underline"
                >
                  Lengkap
                </Link>
              </div>
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2 text-left">#</th>
                    <th className="py-2 text-left">Klub</th>
                    <th className="py-2 text-center">M</th>
                    <th className="py-2 text-right">Poin</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {primaryStandings.rows.slice(0, 6).map((row) => (
                    <tr key={row.team} className="text-slate-200">
                      <td className="py-2 font-mono text-slate-400">
                        {row.pos}
                      </td>
                      <td className="py-2 font-semibold">{row.team}</td>
                      <td className="py-2 text-center text-slate-400">
                        {row.played}
                      </td>
                      <td className="py-2 text-right font-bold text-emerald-400">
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

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-center text-sm text-slate-400">
          Memuat berita bola &amp; skor real-time...
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
