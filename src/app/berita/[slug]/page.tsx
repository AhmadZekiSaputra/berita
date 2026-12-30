import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, ExternalLink, Newspaper } from "lucide-react";
import { getArticleBySlug, getFootballNews } from "@/lib/news";
import { AdSlot } from "@/components/AdSlot";
import { AffiliateGear } from "@/components/AffiliateGear";
import { ShareBar } from "@/components/ShareBar";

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
      <article className="lg:col-span-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="rounded-full bg-red-600 px-3 py-1 font-bold text-white">
              {article.category}
            </span>
            <span className="font-semibold text-slate-700">{article.source}</span>
            <span className="text-slate-300">•</span>
            <span className="inline-flex items-center gap-1 text-slate-500">
              <Clock className="h-3.5 w-3.5" /> {article.readingTime}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {article.title}
          </h1>

          <ShareBar title={article.title} />
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
          <img
            src={article.image}
            alt={article.title}
            className="max-h-[420px] w-full object-cover"
          />
        </div>

        <AdSlot slotName="article-top" format="horizontal" />

        <div className="space-y-4 text-base leading-relaxed text-slate-700">
          <p className="font-semibold text-slate-900">{article.summary}</p>
          {article.content.split("\n\n").map((paragraph, index) => (
            <p key={index} className="text-slate-700">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <Newspaper className="h-4 w-4 text-red-600" />
            <span>
              Sumber berita:{" "}
              <strong className="text-slate-900">{article.source}</strong>
            </span>
          </div>
          <a
            href={article.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-red-700 transition-colors"
          >
            Baca di Sumber Asli <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <AdSlot slotName="article-bottom" format="horizontal" />
      </article>

      <aside className="lg:col-span-4 space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3 shadow-xs">
          <h3 className="text-base font-extrabold text-slate-900 border-b border-slate-100 pb-2">
            Berita Terkait
          </h3>
          <div className="space-y-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/berita/${item.slug}`}
                className="block rounded-xl border border-slate-200 bg-slate-50 p-3 hover:border-red-400 hover:bg-white transition-colors"
              >
                <span className="text-[10px] font-extrabold uppercase text-red-600">
                  {item.category}
                </span>
                <h4 className="mt-1 line-clamp-2 text-xs font-bold text-slate-900">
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
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-red-600 transition-colors mb-5"
      >
        <ArrowLeft className="h-4 w-4" /> Kembali ke Beranda
      </Link>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            Memuat artikel berita...
          </div>
        }
      >
        <ArticleContent params={params} />
      </Suspense>
    </div>
  );
}
