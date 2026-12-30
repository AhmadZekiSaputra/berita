import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { Search, Clock, ArrowLeft } from "lucide-react";
import { searchNews } from "@/lib/news";
import { getMatches } from "@/lib/matches";
import { MatchCard } from "@/components/MatchCard";

export const metadata = {
  title: "Cari Berita Olahraga & Jadwal Pertandingan",
};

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

async function SearchContent({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  await connection();
  const { q = "" } = await searchParams;
  const query = q.trim();

  const [articles, allMatches] = await Promise.all([
    searchNews(query),
    getMatches(),
  ]);

  const matchedMatches = query
    ? allMatches.filter(
        (m) =>
          m.homeTeam.toLowerCase().includes(query.toLowerCase()) ||
          m.awayTeam.toLowerCase().includes(query.toLowerCase()) ||
          m.league.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2 text-red-600 text-xs font-bold uppercase tracking-wider mb-2">
          <Search className="h-4 w-4" /> Pencarian Berita &amp; Pertandingan
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900">
          {query
            ? `Hasil pencarian untuk "${query}"`
            : "Cari Berita Semua Cabang Olahraga"}
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Ditemukan {articles.length} berita
          {matchedMatches.length > 0
            ? ` dan ${matchedMatches.length} pertandingan`
            : ""}
          .
        </p>

        <form
          action="/cari"
          method="GET"
          className="mt-4 flex max-w-xl items-center rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 focus-within:border-red-600 focus-within:bg-white"
        >
          <Search className="h-4 w-4 text-slate-400 shrink-0" />
          <input
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Ketik nama tim, atlet, MotoGP, bulutangkis, NBA..."
            className="w-full bg-transparent px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-lg bg-red-600 px-4 py-1.5 text-xs font-bold text-white hover:bg-red-700 cursor-pointer"
          >
            Cari
          </button>
        </form>
      </div>

      {matchedMatches.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-extrabold text-slate-900">
            Pertandingan Terkait ({matchedMatches.length})
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {matchedMatches.map((m) => (
              <MatchCard key={m.id} match={m} />
            ))}
          </div>
        </section>
      )}

      <section className="space-y-4">
        <h2 className="text-lg font-extrabold text-slate-900">
          Artikel Berita ({articles.length})
        </h2>

        {articles.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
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
                  <span className="absolute left-3 top-3 rounded-md bg-red-600 px-2.5 py-1 text-[10px] font-extrabold uppercase text-white">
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
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            Tidak ditemukan berita dengan kata kunci tersebut. Coba kata kunci
            lain seperti &ldquo;Timnas&rdquo;, &ldquo;MotoGP&rdquo;, atau
            &ldquo;Ginting&rdquo;.
          </div>
        )}
      </section>
    </div>
  );
}

export default function CariPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-red-600 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" /> Kembali ke Beranda
      </Link>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            Mencari berita olahraga...
          </div>
        }
      >
        <SearchContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
