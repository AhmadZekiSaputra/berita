export const SPORT_CATEGORIES = [
  "Semua",
  "Pemain Indonesia",
  "Liga Indonesia",
  "Liga Arab",
  "Sepakbola",
  "Bulutangkis",
  "MotoGP",
  "F1",
  "Basket",
  "Tenis",
  "Ragam",
  "Dunia",
] as const;

export const SITE_CONFIG = {
  name: "SisiLapangan",
  tagline: "Berita Olahraga Dunia, Timnas, Liga Indonesia & Liga Arab",
  description:
    "Portal berita olahraga terlengkap dari seluruh dunia yang terupdate otomatis: Timnas & Pemain Indonesia, Liga Indonesia, Liga Arab, Sepakbola Eropa, Bulutangkis, MotoGP, F1, Basket, Tenis, dan live score real-time.",
  domain: "https://berita-ivory-two.vercel.app",
  email: "redaksi@sisilapangan.example.com",
  adsenseClient:
    process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-9742730268743596",
  rssFeeds: [
    {
      name: "Detik Sepakbola",
      url: "https://sport.detik.com/sepakbola/rss",
      category: "Sepakbola",
    },
    {
      name: "Sky Sports Football",
      url: "https://www.skysports.com/rss/0,20514,11095,00.xml",
      category: "Sepakbola",
    },
    {
      name: "ESPN Soccer",
      url: "https://www.espn.com/espn/rss/soccer/news",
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
      name: "Motorsport MotoGP",
      url: "https://www.motorsport.com/rss/motogp/news/",
      category: "MotoGP",
    },
    {
      name: "Motorsport F1",
      url: "https://www.motorsport.com/rss/f1/news/",
      category: "F1",
    },
    {
      name: "Detik Basket",
      url: "https://sport.detik.com/basket/rss",
      category: "Basket",
    },
    {
      name: "ESPN NBA",
      url: "https://www.espn.com/espn/rss/nba/news",
      category: "Basket",
    },
    {
      name: "ESPN Tennis",
      url: "https://www.espn.com/espn/rss/tennis/news",
      category: "Tenis",
    },
    {
      name: "Detik Sport Lain",
      url: "https://sport.detik.com/sport-lain/rss",
      category: "Ragam",
    },
    {
      name: "Sky Sports World",
      url: "https://www.skysports.com/rss/12040",
      category: "Dunia",
    },
  ],
  officialBroadcasters: [
    {
      name: "Vidio",
      leagues: "Liga 1 Indonesia, Liga Inggris, Liga Champions, NBA, BWF",
      url: "https://www.vidio.com/categories/sports",
      badge: "Resmi ID",
    },
    {
      name: "Vision+",
      leagues: "Timnas Indonesia, AFC Champions League, MotoGP, BWF",
      url: "https://www.visionplus.id/sports",
      badge: "Resmi ID",
    },
    {
      name: "RCTI+",
      leagues: "Timnas Indonesia, Liga Arab / AFC & Turnamen BWF",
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
