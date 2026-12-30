import Parser from "rss-parser";
import { SITE_CONFIG } from "./site-config";

export interface NewsArticle {
  slug: string;
  title: string;
  summary: string;
  content: string;
  image: string;
  source: string;
  sourceUrl: string;
  category: string;
  publishedAt: string;
  readingTime: string;
}

type CustomItem = {
  "media:content"?: { $?: { url?: string } };
  "media:thumbnail"?: { $?: { url?: string } };
  enclosure?: { url?: string };
  content?: string;
  "content:encoded"?: string;
  contentSnippet?: string;
};

const parser = new Parser<Record<string, unknown>, CustomItem>({
  timeout: 6000,
  headers: {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    Accept: "application/rss+xml, application/xml, text/xml, */*",
  },
  customFields: {
    item: ["media:content", "media:thumbnail", "content:encoded"],
  },
});

const DEFAULT_IMAGES = [
  "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1000&q=80",
  "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=1000&q=80",
];

const PEMAIN_ID_KEYWORDS = [
  "timnas indonesia",
  "timnas",
  "garuda",
  "pemain indonesia",
  "pssi",
  "jay idzes",
  "marselino",
  "maarten paes",
  "rizky ridho",
  "verdonk",
  "thom haye",
  "struick",
  "oratmangoen",
  "hubner",
  "walsh",
  "elkan baggott",
  "asnawi",
  "pratama arhan",
  "egy maulana",
  "witan",
  "naturalisasi",
  "abroad",
  "indonesia u-",
];

const LIGA_ID_KEYWORDS = [
  "liga 1",
  "bri liga 1",
  "super league",
  "liga indonesia",
  "persib",
  "persija",
  "persebaya",
  "arema",
  "psm makassar",
  "bali united",
  "borneo fc",
  "madura united",
  "psim",
  "dewa united",
  "malut united",
  "persis solo",
  "pss sleman",
  "liga 2",
];

const LIGA_ARAB_KEYWORDS = [
  "liga arab",
  "saudi pro league",
  "al nassr",
  "al-nassr",
  "al hilal",
  "al-hilal",
  "al ittihad",
  "al-ittihad",
  "al ahli",
  "al-ahli",
  "cristiano ronaldo",
  "ronaldo",
  "neymar",
  "benzema",
  "sadio mane",
  "arab saudi",
  "saudi",
];

function detectCategory(
  title: string,
  summary: string,
  defaultCategory: string
): string {
  const haystack = `${title} ${summary}`.toLowerCase();

  if (PEMAIN_ID_KEYWORDS.some((kw) => haystack.includes(kw))) {
    return "Pemain Indonesia";
  }
  if (LIGA_ARAB_KEYWORDS.some((kw) => haystack.includes(kw))) {
    return "Liga Arab";
  }
  if (LIGA_ID_KEYWORDS.some((kw) => haystack.includes(kw))) {
    return "Liga Indonesia";
  }

  return defaultCategory;
}

function createSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 75);
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractImage(item: CustomItem, index: number): string {
  const mediaUrl =
    item["media:content"]?.$?.url ||
    item["media:thumbnail"]?.$?.url ||
    item.enclosure?.url;
  if (mediaUrl && mediaUrl.startsWith("http")) {
    return mediaUrl;
  }

  const rawHtml = item["content:encoded"] || item.content || "";
  const imgMatch = rawHtml.match(/<img[^>]+src=["']([^"']+)["']/i);
  if (imgMatch?.[1] && imgMatch[1].startsWith("http")) {
    return imgMatch[1];
  }

  return DEFAULT_IMAGES[index % DEFAULT_IMAGES.length];
}

export async function getFootballNews(category?: string): Promise<NewsArticle[]> {
  const isSpecialFilter =
    category === "Pemain Indonesia" ||
    category === "Liga Indonesia" ||
    category === "Liga Arab";

  const feedsToFetch =
    category && category !== "Semua" && !isSpecialFilter
      ? SITE_CONFIG.rssFeeds.filter(
          (f) => f.category.toLowerCase() === category.toLowerCase()
        )
      : SITE_CONFIG.rssFeeds;

  const fetchedArticles: NewsArticle[] = [];

  await Promise.allSettled(
    feedsToFetch.map(async (feedConfig) => {
      try {
        const feed = await parser.parseURL(feedConfig.url);
        const limit = feedConfig.name === "Detik Sepakbola" ? 30 : 12;
        const items = (feed.items || []).slice(0, limit);

        items.forEach((item, idx) => {
          const title = item.title?.trim();
          if (!title) return;

          const rawText = stripHtml(
            item.contentSnippet || item["content:encoded"] || item.content || ""
          );
          const summary =
            rawText.length > 180
              ? `${rawText.slice(0, 177)}...`
              : rawText || title;
          const slug = createSlug(title);
          if (!slug) return;

          const smartCategory = detectCategory(
            title,
            summary,
            feedConfig.category
          );

          fetchedArticles.push({
            slug,
            title,
            summary,
            content:
              rawText ||
              "Baca laporan lengkap mengenai perkembangan terbaru berita olahraga ini melalui sumber resmi di bawah.",
            image: extractImage(item, idx),
            source: feedConfig.name,
            sourceUrl: item.link || feedConfig.url,
            category: smartCategory,
            publishedAt:
              item.isoDate || item.pubDate || new Date().toISOString(),
            readingTime: `${Math.max(2, Math.ceil((rawText.length || 300) / 500))} menit baca`,
          });
        });
      } catch {
        // Skip unreachable RSS feed gracefully
      }
    })
  );

  const uniqueMap = new Map<string, NewsArticle>();
  for (const article of fetchedArticles) {
    if (!uniqueMap.has(article.slug)) {
      uniqueMap.set(article.slug, article);
    }
  }

  let sorted = Array.from(uniqueMap.values()).sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  if (isSpecialFilter && category) {
    sorted = sorted.filter((a) => a.category === category);
  }

  sorted = sorted.slice(0, 90);

  if (sorted.length > 0) {
    return sorted;
  }

  return [
    {
      slug: "sinkronisasi-berita-olahraga-real-time",
      title: "Sinkronisasi Berita Olahraga Real-Time",
      summary:
        "Koneksi ke sumber RSS sedang dimuat ulang. Silakan refresh halaman beberapa saat lagi.",
      content:
        "Sistem tidak dapat menjangkau sumber RSS eksternal saat ini. Pastikan perangkat terhubung ke internet.",
      image: DEFAULT_IMAGES[0],
      source: "Sistem SisiLapangan",
      sourceUrl: SITE_CONFIG.domain,
      category: "Info",
      publishedAt: new Date().toISOString(),
      readingTime: "1 menit baca",
    },
  ];
}

export async function searchNews(query: string): Promise<NewsArticle[]> {
  const all = await getFootballNews();
  const q = query.trim().toLowerCase();
  if (!q) return all;

  return all.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      a.summary.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q) ||
      a.source.toLowerCase().includes(q)
  );
}

export async function getArticleBySlug(
  slug: string
): Promise<NewsArticle | undefined> {
  const articles = await getFootballNews();
  return articles.find((a) => a.slug === slug);
}
