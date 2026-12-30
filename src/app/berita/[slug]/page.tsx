import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, ExternalLink, Newspaper } from "lucide-react";
import { getArticleBySlug, getFootballNews } from "@/lib/news";
import { AdSlot } from "@/components/AdSlot";
import { AffiliateGear } from "@/components/AffiliateGear";

async function ArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, allNews] = await Promise.all([
    getArticleBySlug(slug),
    getFootballNews(),
  ]);

  if (!article) {
    notFound();
  }

  const related = allNews.filter((a) => a.slug !== article.slug).slice(0, 4);

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <article className="lg:col-span-8 space-y-6">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-bold text-emerald-400">
              {article.category}
            </span>
            <span className="text-slate-400">{article.source}</span>
            <span className="text-slate-600">•</span>
            <span className="inline-flex items-center gap-1 text-slate-400">
              <Clock className="h-3.5 w-3.5" /> {article.readingTime}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            {article.title}
          </h1>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
          <img
            src={article.image}
            alt={article.title}
            className="max-h-[420px] w-full object-cover"
          />
        </div>

        <AdSlot slotName="article-top" format="horizontal" />

        <div className="space-y-4 text-base leading-relaxed text-slate-200">
          <p className="font-medium text-slate-100">{article.summary}</p>
          {article.content.split("\n\n").map((paragraph, index) => (
            <p key={index} className="text-slate-300">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Sumber Resmi (Penting untuk etika agregasi & AdSense) */}
        <div className="rounded-xl border border-slate-800 bg-[#131b29] p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Newspaper className="h-4 w-4 text-emerald-400" />
            <span>
              Sumber berita:{" "}
              <strong className="text-white">{article.source}</strong>
            </span>
          </div>
          <a
            href={article.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-emerald-400 hover:bg-slate-700 transition-colors"
          >
            Baca di Sumber Asli <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <AdSlot slotName="article-bottom" format="horizontal" />
      </article>

      <aside className="lg:col-span-4 space-y-6">
        <div className="rounded-2xl border border-slate-800 bg-[#131b29] p-4 space-y-3">
          <h3 className="text-base font-bold text-white">Berita Terkait</h3>
          <div className="space-y-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/berita/${item.slug}`}
                className="block rounded-xl border border-slate-800/80 bg-[#0d131f] p-3 hover:border-emerald-500/40 transition-colors"
              >
                <span className="text-[10px] font-bold uppercase text-emerald-400">
                  {item.category}
                </span>
                <h4 className="mt-1 line-clamp-2 text-xs font-bold text-white">
                  {item.title}
                </h4>
              </Link>
            ))}
          </div>
        </div>

        <AffiliateGear />
        <AdSlot slotName="article-sidebar" format="rectangle" />
      </aside>
    </div>
  );
}

export default function ArticlePage({
  params,
}: PageProps<"/berita/[slug]">) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-emerald-400 transition-colors mb-5"
      >
        <ArrowLeft className="h-4 w-4" /> Kembali ke Beranda
      </Link>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-800 bg-[#131b29] p-10 text-center text-sm text-slate-400">
            Memuat artikel berita...
          </div>
        }
      >
        <ArticleContent params={params} />
      </Suspense>
    </div>
  );
}
