export const SPORT_CATEGORIES = [
  "Semua",
  "Sepakbola",
  "Bulutangkis",
  "MotoGP",
  "Basket",
  "Ragam",
  "Internasional",
] as const;

export const SITE_CONFIG = {
  name: "ArenaSkor",
  tagline: "Portal Berita Olahraga Terkini, Live Score & Jadwal Resmi",
  description:
    "Portal berita olahraga terlengkap yang terupdate otomatis: Sepakbola, Bulutangkis, MotoGP, Basket, serta live score real-time, klasemen liga, dan panduan siaran resmi.",
  domain: "https://arenaskor.vercel.app",
  email: "redaksi@arenaskor.example.com",
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "",
  rssFeeds: [
    {
      name: "Detik Sepakbola",
      url: "https://sport.detik.com/sepakbola/rss",
      category: "Sepakbola",
    },
    {
      name: "Detik Raket",
      url: "https://sport.detik.com/raket/rss",
      category: "Bulutangkis",
    },
    {
      name: "Detik MotoGP",
      url: "https://sport.detik.com/moto-gp/rss",
      category: "MotoGP",
    },
    {
      name: "Detik Basket",
      url: "https://sport.detik.com/basket/rss",
      category: "Basket",
    },
    {
      name: "Detik Sport",
      url: "https://sport.detik.com/rss",
      category: "Ragam",
    },
    {
      name: "ESPN Sports",
      url: "https://www.espn.com/espn/rss/news",
      category: "Internasional",
    },
  ],
  officialBroadcasters: [
    {
      name: "Vidio",
      leagues: "Liga Inggris, Liga Champions, Liga 1, NBA, BWF",
      url: "https://www.vidio.com/categories/sports",
      badge: "Resmi ID",
    },
    {
      name: "Vision+",
      leagues: "Timnas Indonesia, AFC, MotoGP, BWF",
      url: "https://www.visionplus.id/sports",
      badge: "Resmi ID",
    },
    {
      name: "RCTI+",
      leagues: "Timnas Indonesia & Turnamen AFC / BWF",
      url: "https://www.rctiplus.com/tv/rcti",
      badge: "Gratis TV",
    },
    {
      name: "beIN Sports Connect",
      leagues: "La Liga, Serie A, Ligue 1, F1, Tenis ATP",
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
      title: "Raket Bulutangkis Yonex Astrox Original",
      price: "Rp 680.000",
      tag: "Diskon 15%",
      marketplace: "Tokopedia",
      url: "https://www.tokopedia.com/search?q=raket+yonex+astrox+original",
    },
    {
      id: "gear-3",
      title: "Sepatu Futsal & Bola Specs Accelerator",
      price: "Rp 449.000",
      tag: "Rekomendasi",
      marketplace: "Shopee",
      url: "https://shopee.co.id/search?keyword=sepatu+futsal+specs+original",
    },
  ],
};
