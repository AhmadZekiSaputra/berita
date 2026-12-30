import Parser from "rss-parser";
import { cacheLife } from "next/cache";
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
  timeout: 4500,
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

const FALLBACK_NEWS: NewsArticle[] = [
  {
    slug: "persiapan-timnas-indonesia-menatap-laga-kualifikasi-mendatang",
    title: "Persiapan Timnas Indonesia Menatap Laga Kualifikasi Mendatang",
    summary:
      "Skuad Garuda menjalani pemusatan latihan intensif dengan fokus pada transisi cepat dan efektivitas penyelesaian akhir menjelang laga krusial.",
    content:
      "Timnas Indonesia terus mematangkan taktik permainan menjelang pertandingan kualifikasi mendatang. Pelatih menekankan pentingnya kedisiplinan lini pertahanan serta transisi cepat dari bertahan ke menyerang.\n\nBeberapa pemain yang berkarier di luar negeri dijadwalkan bergabung tepat waktu untuk memperkuat kedalaman skuad. Dukungan penuh suporter di stadion diharapkan menjadi tambahan motivasi bagi para pemain untuk mengamankan poin penuh.",
    image: DEFAULT_IMAGES[0],
    source: "Redaksi GolFeed",
    sourceUrl: "https://golfeed.vercel.app",
    category: "Timnas",
    publishedAt: "2026-12-30T08:30:00Z",
    readingTime: "3 menit baca",
  },
  {
    slug: "persaingan-puncak-klasemen-liga-inggris-semakin-ketat",
    title: "Persaingan Puncak Klasemen Liga Inggris Semakin Ketat di Akhir Tahun",
    summary:
      "Tiga klub papan atas hanya terpaut selisih poin tipis menjelang jadwal padat pergantian tahun.",
    content:
      "Persaingan memperebutkan posisi puncak klasemen Liga Inggris memasuki fase paling menegangkan. Jadwal pertandingan yang padat menuntut rotasi pemain yang cerdas dari setiap manajer.\n\nKedalaman bangku cadangan serta kebugaran pemain kunci menjadi faktor penentu siapa yang mampu menjaga konsistensi hingga paruh kedua musim.",
    image: DEFAULT_IMAGES[1],
    source: "Redaksi GolFeed",
    sourceUrl: "https://golfeed.vercel.app",
    category: "Liga Inggris",
    publishedAt: "2026-12-30T07:15:00Z",
    readingTime: "4 menit baca",
  },
  {
    slug: "bursa-transfer-januari-klub-eropa-incar-striker-muda",
    title: "Bursa Transfer Januari: Sejumlah Klub Eropa Mulai Incar Striker Muda",
    summary:
      "Menjelang dibukanya jendela transfer musim dingin, beberapa klub besar dikabarkan menyiapkan tawaran untuk memperkuat lini depan.",
    content:
      "Bursa transfer Januari selalu menjadi momen penting bagi klub-klub Eropa untuk menambal kekurangan skuad akibat cedera atau jadwal kompetisi yang padat.\n\nPenyerang muda dengan catatan gol impresif di liga domestik menjadi incaran utama, meski negosiasi diprediksi berjalan alot karena klub pemilik enggan melepas pemain andalan di tengah musim.",
    image: DEFAULT_IMAGES[2],
    source: "Redaksi GolFeed",
    sourceUrl: "https://golfeed.vercel.app",
    category: "Transfer",
    publishedAt: "2026-12-30T06:00:00Z",
    readingTime: "3 menit baca",
  },
  {
    slug: "liga-1-indonesia-evaluasi-paruh-musim-dan-target-putaran-kedua",
    title: "Liga 1 Indonesia: Evaluasi Paruh Musim dan Target Putaran Kedua",
    summary:
      "Klub-klub Liga 1 mulai melakukan evaluasi performa tim serta menyiapkan strategi baru menghadapi putaran kedua kompetisi.",
    content:
      "Kompetisi Liga 1 Indonesia menunjukkan persaingan yang merata di papan atas maupun papan tengah. Sejumlah pelatih memanfaatkan jeda pertandingan untuk memperbaiki organisasi pertahanan dan efektivitas bola mati.\n\nKehadiran pemain muda berbakat yang mendapat menit bermain reguler juga menjadi sorotan positif sepanjang musim ini.",
    image: DEFAULT_IMAGES[3],
    source: "Redaksi GolFeed",
    sourceUrl: "https://golfeed.vercel.app",
    category: "Liga 1",
    publishedAt: "2026-12-30T05:10:00Z",
    readingTime: "3 menit baca",
  },
];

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

export async function getFootballNews(): Promise<NewsArticle[]> {
  "use cache";
  cacheLife("minutes");

  const fetchedArticles: NewsArticle[] = [];

  await Promise.allSettled(
    SITE_CONFIG.rssFeeds.map(async (feedConfig) => {
      try {
        const feed = await parser.parseURL(feedConfig.url);
        const items = (feed.items || []).slice(0, 6);

        items.forEach((item, idx) => {
          const title = item.title?.trim();
          if (!title) return;

          const rawText = stripHtml(
            item.contentSnippet || item["content:encoded"] || item.content || ""
          );
          const summary =
            rawText.length > 180 ? `${rawText.slice(0, 177)}...` : rawText || title;
          const slug = createSlug(title);
          if (!slug) return;

          fetchedArticles.push({
            slug,
            title,
            summary,
            content:
              rawText ||
              "Baca laporan lengkap mengenai perkembangan terbaru pertandingan dan berita sepak bola ini melalui sumber resmi di bawah.",
            image: extractImage(item, idx),
            source: feedConfig.name,
            sourceUrl: item.link || feedConfig.url,
            category: feedConfig.category,
            publishedAt: item.isoDate || item.pubDate || new Date().toISOString(),
            readingTime: `${Math.max(2, Math.ceil((rawText.length || 300) / 500))} menit baca`,
          });
        });
      } catch {
        // Skip unreachable RSS feed gracefully so the page never breaks
      }
    })
  );

  const combined = [...fetchedArticles, ...FALLBACK_NEWS];
  const uniqueMap = new Map<string, NewsArticle>();
  for (const article of combined) {
    if (!uniqueMap.has(article.slug)) {
      uniqueMap.set(article.slug, article);
    }
  }

  return Array.from(uniqueMap.values())
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
    .slice(0, 18);
}

export async function getArticleBySlug(
  slug: string
): Promise<NewsArticle | undefined> {
  const articles = await getFootballNews();
  return articles.find((a) => a.slug === slug);
}
