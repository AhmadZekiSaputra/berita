import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { Flame, Clock, ArrowRight, TrendingUp } from "lucide-react";
import { getFootballNews, type NewsArticle } from "@/lib/news";
import { getMatches, getStandings } from "@/lib/matches";
import { SPORT_CATEGORIES } from "@/lib/site-config";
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

function ChannelSection({
  title,
  categoryLink,
  articles,
  accentClass = "border-red-600",
}: {
  title: string;
  categoryLink: string;
  articles: NewsArticle[];
  accentClass?: string;
}) {
  if (articles.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className={`flex items-center justify-between border-b-2 ${accentClass} pb-2`}>
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
          {title}
        </h2>
        <Link
          href={categoryLink}
          className="inline-flex items-center gap-1 text-xs font-bold text-red-600 hover:underline"
        >
          Selengkapnya <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {articles.slice(0, 3).map((article) => (
          <Link
            key={article.slug}
            href={`/berita/${article.slug}`}
            className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs hover:border-red-400 hover:shadow-md transition-all"
          >
            <div className="relative h-36 w-full overflow-hidden bg-slate-100">
              <img
                src={article.image}
                alt={article.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute left-2.5 top-2.5 rounded bg-red-600 px-2 py-0.5 text-[10px] font-extrabold uppercase text-white">
                {article.category}
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-between p-3.5">
              <h3 className="line-clamp-2 text-sm font-bold text-slate-900 group-hover:text-red-600 transition-colors leading-snug">
                {article.title}
              </h3>
              <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
                <span className="truncate font-semibold text-slate-600 pr-2">
                  {article.source}
                </span>
                <span className="shrink-0">{formatDateId(article.publishedAt)}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

async function HomeContent({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string }>;
}) {
  await connection();
  const { kategori } = await searchParams;
  const activeCategory =
    kategori &&
    SPORT_CATEGORIES.includes(kategori as (typeof SPORT_CATEGORIES)[number])
      ? kategori
      : "Semua";

  const [articles, matches, standings] = await Promise.all([
    getFootballNews(activeCategory),
    getMatches(),
    getStandings(),
  ]);

  const featuredMatches = matches.slice(0, 4);
  const heroArticle = articles[0];
  const sideHeadlines = articles.slice(1, 4);
  const trending = articles.slice(4, 9);

  // High-demand Indonesian reader shelves
  const pemainIdNews = articles.filter((a) => a.category === "Pemain Indonesia");
  const ligaIdNews = articles.filter((a) => a.category === "Liga Indonesia");
  const ligaArabNews = articles.filter((a) => a.category === "Liga Arab");

  // Sport-specific shelves (for the "Semua" magazine homepage)
  const soccerNews = articles.filter((a) => a.category === "Sepakbola");
  const racketNews = articles.filter(
    (a) => a.category === "Bulutangkis" || a.category === "Tenis"
  );
  const motorsportNews = articles.filter(
    (a) => a.category === "MotoGP" || a.category === "F1"
  );
  const basketWorldNews = articles.filter(
    (a) =>
      a.category === "Basket" ||
      a.category === "Dunia" ||
      a.category === "Ragam"
  );

  const latestFeed =
    activeCategory === "Semua" ? articles.slice(4, 24) : articles.slice(4, 30);

  const todayLabel = new Date().toLocaleDateString("id-ID", {
    timeZone: "Asia/Jakarta",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 space-y-6">
      {/* Breaking News Rotating Ticker */}
      <BreakingTicker
        items={articles.slice(0, 8).map((a) => ({
          slug: a.slug,
          title: a.title,
          category: a.category,
        }))}
      />

      {/* Auto-Refresh Live Score Ticker Bar */}
      <LiveScoreTicker initialMatches={matches} todayLabel={todayLabel} />

      {/* Active Category Indicator */}
      {activeCategory !== "Semua" && (
        <div className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-2.5">
          <span className="text-sm font-bold text-red-700">
            Menampilkan Berita: {activeCategory} ({articles.length} artikel)
          </span>
          <Link
            href="/"
            className="text-xs font-bold text-red-600 hover:underline"
          >
            Lihat Semua Olahraga
          </Link>
        </div>
      )}

      {/* Hero Bento Section (ala Bola.com) */}
      {heroArticle && (
        <section className="grid gap-5 lg:grid-cols-12">
          <Link
            href={`/berita/${heroArticle.slug}`}
            className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 lg:col-span-7 min-h-[360px] flex flex-col justify-end shadow-sm"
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
        <div className="lg:col-span-8 space-y-10">
          {/* Sport Channel Shelves on "Semua" */}
          {activeCategory === "Semua" && (
            <>
              <ChannelSection
                title="🇮🇩 Sorotan Pemain & Timnas Indonesia"
                categoryLink="/?kategori=Pemain%20Indonesia"
                articles={pemainIdNews}
                accentClass="border-red-600"
              />

              <ChannelSection
                title="Liga Indonesia (Liga 1 & Klub Tanah Air)"
                categoryLink="/?kategori=Liga%20Indonesia"
                articles={ligaIdNews}
                accentClass="border-rose-700"
              />

              <ChannelSection
                title="Liga Arab (Saudi Pro League & Bintang Dunia)"
                categoryLink="/?kategori=Liga%20Arab"
                articles={ligaArabNews}
                accentClass="border-emerald-700"
              />

              <ChannelSection
                title="Sepakbola Dunia & Eropa"
                categoryLink="/?kategori=Sepakbola"
                articles={soccerNews}
                accentClass="border-red-600"
              />

              <ChannelSection
                title="MotoGP & Formula 1"
                categoryLink="/?kategori=MotoGP"
                articles={motorsportNews}
                accentClass="border-slate-900"
              />

              <ChannelSection
                title="Bulutangkis & Tenis"
                categoryLink="/?kategori=Bulutangkis"
                articles={racketNews}
                accentClass="border-emerald-600"
              />

              <ChannelSection
                title="Basket & Olahraga Dunia"
                categoryLink="/?kategori=Basket"
                articles={basketWorldNews}
                accentClass="border-amber-500"
              />
            </>
          )}

          {/* Dense Latest Feed */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b-2 border-red-600 pb-2.5">
              <h2 className="text-xl font-extrabold text-slate-900">
                {activeCategory === "Semua"
                  ? "Berita Olahraga Terbaru Lainnya"
                  : `Semua Berita ${activeCategory}`}
              </h2>
              <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700">
                {articles.length} Berita Aktif
              </span>
            </div>

            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-4 shadow-xs">
              {latestFeed.map((article) => (
                <Link
                  key={article.slug}
                  href={`/berita/${article.slug}`}
                  className="group flex gap-4 py-4 transition-colors"
                >
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-24 w-32 sm:h-28 sm:w-40 shrink-0 rounded-xl object-cover bg-slate-100"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase">
                        <span className="text-red-600">{article.category}</span>
                        <span className="text-slate-300">•</span>
                        <span className="text-slate-500">{article.source}</span>
                      </div>
                      <h3 className="mt-1 line-clamp-2 text-sm sm:text-base font-bold text-slate-900 group-hover:text-red-600 transition-colors">
                        {article.title}
                      </h3>
                      <p className="mt-1 hidden sm:line-clamp-2 text-xs text-slate-600">
                        {article.summary}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center gap-1 text-[11px] text-slate-500">
                      <Clock className="h-3 w-3" />{" "}
                      {formatDateId(article.publishedAt)}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Terpopuler #1-#5 (ala Bola.com) */}
          {trending.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
              <div className="flex items-center gap-2 border-b-2 border-red-600 pb-2 mb-3">
                <TrendingUp className="h-4 w-4 text-red-600" />
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">
                  Terpopuler
                </h3>
              </div>
              <ol className="divide-y divide-slate-100">
                {trending.map((item, idx) => (
                  <li key={item.slug}>
                    <Link
                      href={`/berita/${item.slug}`}
                      className="group flex items-start gap-3 py-2.5"
                    >
                      <span className="font-mono text-2xl font-black leading-none text-red-600/80 w-6 shrink-0">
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

          <StandingsTabs standings={standings} />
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
          Memuat berita olahraga dunia &amp; skor real-time...
        </div>
      }
    >
      <HomeContent searchParams={searchParams} />
    </Suspense>
  );
}
