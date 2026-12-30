import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { Flame, Clock, TrendingUp, Sparkles } from "lucide-react";
import { getFootballNews } from "@/lib/news";
import { getMatches, getStandings } from "@/lib/matches";
import { MatchCard } from "@/components/MatchCard";
import { AdSlot } from "@/components/AdSlot";
import { AffiliateGear } from "@/components/AffiliateGear";
import { LiveScoreTicker } from "@/components/LiveScoreTicker";
import { BreakingTicker } from "@/components/BreakingTicker";
import { StandingsTabs } from "@/components/StandingsTabs";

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

  const featuredMatches = matches.slice(0, 5);
  const heroArticle = articles[0];
  const sideHeadlines = articles.slice(1, 4);
  const editorPicks = articles.slice(4, 7);
  const trending = articles.slice(7, 12);
  const latestGrid = articles.slice(7, 25);
  const moreList = articles.slice(25, 45);

  const todayLabel = new Date().toLocaleDateString("id-ID", {
    timeZone: "Asia/Jakarta",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="mx-auto w-full max-w-7xl px-3 py-4 sm:px-6 sm:py-5 space-y-5 sm:space-y-7 overflow-x-hidden">
      {/* Breaking News Rotating Ticker */}
      <BreakingTicker
        items={articles.slice(0, 10).map((a) => ({
          slug: a.slug,
          title: a.title,
          category: a.category,
        }))}
      />

      {/* World Live Score Ticker Bar (Auto-Refresh) */}
      <LiveScoreTicker initialMatches={matches} todayLabel={todayLabel} />

      {/* Dramatic Editorial Hero Section */}
      {heroArticle && (
        <section className="grid gap-4 sm:gap-5 lg:grid-cols-12">
          <Link
            href={`/berita/${heroArticle.slug}`}
            className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 lg:col-span-7 min-h-[260px] sm:min-h-[380px] flex flex-col justify-end shadow-md min-w-0"
          >
            <img
              src={heroArticle.image}
              alt={heroArticle.title}
              className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
            <div className="relative p-4 sm:p-7">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold mb-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-2.5 py-0.5 text-white font-bold shadow-sm">
                  <Flame className="h-3.5 w-3.5" /> HANGAT • {heroArticle.category}
                </span>
                <span className="text-slate-200">{heroArticle.source}</span>
                <span className="hidden sm:inline text-slate-400">•</span>
                <span className="text-amber-300">
                  {formatDateId(heroArticle.publishedAt)}
                </span>
              </div>
              <h1 className="text-xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight group-hover:text-amber-300 transition-colors">
                {heroArticle.title}
              </h1>
              <p className="mt-2 line-clamp-2 text-xs sm:text-base text-slate-200 leading-relaxed">
                {heroArticle.summary}
              </p>
            </div>
          </Link>

          <div className="flex flex-col justify-between gap-3 sm:gap-3.5 lg:col-span-5 min-w-0">
            {sideHeadlines.map((item) => (
              <Link
                key={item.slug}
                href={`/berita/${item.slug}`}
                className="group flex gap-3 rounded-2xl border border-slate-200 bg-white p-3 sm:p-3.5 shadow-xs hover:border-red-400 hover:shadow-md transition-all min-w-0"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-20 w-24 sm:h-28 sm:w-32 shrink-0 rounded-xl object-cover bg-slate-100"
                />
                <div className="flex flex-col justify-between min-w-0 flex-1">
                  <div className="min-w-0">
                    <span className="inline-block rounded bg-red-50 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-red-600">
                      {item.category}
                    </span>
                    <h2 className="mt-1 line-clamp-2 text-xs sm:text-base font-bold text-slate-900 group-hover:text-red-600 transition-colors leading-snug">
                      {item.title}
                    </h2>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[10px] sm:text-[11px] text-slate-500">
                    <span className="font-semibold text-slate-600 truncate max-w-[110px] sm:max-w-none">{item.source}</span>
                    <span>•</span>
                    <span className="truncate">{formatDateId(item.publishedAt)}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Spotlight: Pilihan Editor (High Curiosity Strip) */}
      {editorPicks.length > 0 && (
        <section className="rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50/70 via-white to-rose-50/70 p-5 shadow-xs">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="h-4 w-4 text-amber-600" />
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">
              Sorotan Hangat Pilihan Redaksi
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {editorPicks.map((item) => (
              <Link
                key={item.slug}
                href={`/berita/${item.slug}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white hover:border-red-400 hover:shadow-md transition-all"
              >
                <div className="relative h-40 w-full overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-md bg-slate-900/85 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-300 backdrop-blur-xs">
                    {item.category}
                  </span>
                </div>
                <div className="p-3.5">
                  <h3 className="line-clamp-2 text-sm font-extrabold text-slate-900 group-hover:text-red-600 transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-slate-600">
                    {item.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Horizontal Ad Banner */}
      <AdSlot slotName="home-top-banner" format="horizontal" />

      {/* Main Content + Sidebar */}
      <section className="grid gap-6 lg:gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-8 min-w-0">
          {/* Unified All-Sports World News Grid */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b-2 border-red-600 pb-2.5">
              <h2 className="text-xl font-extrabold text-slate-900">
                Berita Hangat Olahraga Seluruh Dunia
              </h2>
              <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700">
                {articles.length} Update
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {latestGrid.map((article) => (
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
                    <span className="absolute left-3 top-3 rounded-md bg-red-600 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-white shadow-xs">
                      {article.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="line-clamp-2 text-base font-bold text-slate-900 group-hover:text-red-600 transition-colors leading-snug">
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

          {/* More World Sports Feed */}
          {moreList.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-extrabold text-slate-900 border-b-2 border-slate-900 pb-2">
                Kabar Lainnya yang Wajib Disimak
              </h2>
              <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-4 shadow-xs">
                {moreList.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/berita/${article.slug}`}
                    className="group flex gap-3 sm:gap-4 py-3.5 sm:py-4 min-w-0"
                  >
                    <img
                      src={article.image}
                      alt={article.title}
                      className="h-20 w-24 sm:h-24 sm:w-36 shrink-0 rounded-xl object-cover bg-slate-100"
                    />
                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div>
                        <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase">
                          <span className="text-red-600">{article.category}</span>
                          <span className="text-slate-300">•</span>
                          <span className="text-slate-500">{article.source}</span>
                        </div>
                        <h3 className="mt-1 line-clamp-2 text-sm sm:text-base font-bold text-slate-900 group-hover:text-red-600 transition-colors">
                          {article.title}
                        </h3>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                        <Clock className="h-3 w-3" />{" "}
                        {formatDateId(article.publishedAt)}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <aside className="lg:col-span-4 space-y-6 min-w-0">
          {/* Terpopuler #1-#5 */}
          {trending.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="flex items-center gap-2 border-b-2 border-red-600 pb-2 mb-3">
                <TrendingUp className="h-4 w-4 text-red-600" />
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">
                  Paling Banyak Dibaca
                </h3>
              </div>
              <ol className="divide-y divide-slate-100">
                {trending.map((item, idx) => (
                  <li key={item.slug}>
                    <Link
                      href={`/berita/${item.slug}`}
                      className="group flex items-start gap-3 py-2.5"
                    >
                      <span className="font-mono text-2xl font-black leading-none text-red-600/85 w-6 shrink-0">
                        {idx + 1}
                      </span>
                      <div>
                        <span className="text-[10px] font-bold uppercase text-slate-400">
                          {item.category}
                        </span>
                        <h4 className="line-clamp-2 text-xs font-bold text-slate-900 group-hover:text-red-600 transition-colors leading-snug">
                          {item.title}
                        </h4>
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* World Match Center */}
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2">
              <h3 className="text-base font-extrabold text-slate-900">
                Jadwal &amp; Skor Dunia
              </h3>
              <Link
                href="/live"
                className="text-xs font-bold text-red-600 hover:underline"
              >
                Semua Liga
              </Link>
            </div>
            <div className="space-y-3">
              {featuredMatches.map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          </div>

          <StandingsTabs standings={standings} />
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
        <div className="mx-auto max-w-7xl px-4 py-12 text-center text-sm text-slate-500">
          Memuat berita hangat olahraga dunia &amp; skor real-time...
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}
