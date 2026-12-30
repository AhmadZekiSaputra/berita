export const SITE_CONFIG = {
  name: "GolFeed",
  tagline: "Berita Bola Terkini, Live Score & Jadwal Siaran Resmi",
  description:
    "Portal berita sepak bola terkini yang terupdate otomatis, lengkap dengan live score, statistik pertandingan, klasemen liga, dan panduan siaran resmi.",
  domain: "https://golfeed.vercel.app",
  email: "redaksi@golfeed.example.com",
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "",
  rssFeeds: [
    {
      name: "BBC Sport Football",
      url: "https://feeds.bbci.co.uk/sport/football/rss.xml",
      category: "Internasional",
    },
    {
      name: "ESPN FC",
      url: "https://www.espn.com/espn/rss/soccer/news",
      category: "Liga Eropa",
    },
    {
      name: "Antara Olahraga",
      url: "https://www.antaranews.com/rss/olahraga.xml",
      category: "Nasional & Dunia",
    },
  ],
  officialBroadcasters: [
    {
      name: "Vidio",
      leagues: "Liga Inggris, Liga Champions, Liga 1 Indonesia",
      url: "https://www.vidio.com/categories/sports",
      badge: "Resmi ID",
    },
    {
      name: "Vision+",
      leagues: "Timnas Indonesia, AFC, Bundesliga, Euro",
      url: "https://www.visionplus.id/sports",
      badge: "Resmi ID",
    },
    {
      name: "RCTI+",
      leagues: "Timnas Indonesia & Turnamen AFC",
      url: "https://www.rctiplus.com/tv/rcti",
      badge: "Gratis TV",
    },
    {
      name: "beIN Sports Connect",
      leagues: "La Liga, Serie A, Ligue 1, FA Cup",
      url: "https://connect-id.beinsports.com/",
      badge: "Resmi ID",
    },
  ],
  affiliateGear: [
    {
      id: "gear-1",
      title: "Jersey Timnas Indonesia Home Player Issue",
      price: "Rp 599.000",
      tag: "Terlaris",
      marketplace: "Shopee Official",
      url: "https://shopee.co.id/search?keyword=jersey+timnas+indonesia+original",
    },
    {
      id: "gear-2",
      title: "Sepatu Futsal & Bola Specs Accelerator",
      price: "Rp 449.000",
      tag: "Diskon 20%",
      marketplace: "Tokopedia",
      url: "https://www.tokopedia.com/search?q=sepatu+futsal+specs+original",
    },
    {
      id: "gear-3",
      title: "Bola Sepak Size 5 Standar FIFA Quality",
      price: "Rp 285.000",
      tag: "Rekomendasi",
      marketplace: "Shopee",
      url: "https://shopee.co.id/search?keyword=bola+sepak+size+5+original",
    },
  ],
};
