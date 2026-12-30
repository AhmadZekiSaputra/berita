export interface VisitEntry {
  id: string;
  path: string;
  referrer: string;
  device: "Mobile" | "Desktop";
  browser: string;
  country: string;
  city: string;
  timestamp: string;
}

interface AnalyticsStore {
  totalViews: number;
  dailyViews: Record<string, number>;
  pageCounts: Record<string, number>;
  deviceCounts: { Mobile: number; Desktop: number };
  referrerCounts: Record<string, number>;
  countryCounts: Record<string, number>;
  recentVisits: VisitEntry[];
}

const globalForAnalytics = globalThis as unknown as {
  __sisilapanganAnalytics?: AnalyticsStore;
};

function getStore(): AnalyticsStore {
  if (!globalForAnalytics.__sisilapanganAnalytics) {
    globalForAnalytics.__sisilapanganAnalytics = {
      totalViews: 0,
      dailyViews: {},
      pageCounts: {},
      deviceCounts: { Mobile: 0, Desktop: 0 },
      referrerCounts: {},
      countryCounts: {},
      recentVisits: [],
    };
  }
  return globalForAnalytics.__sisilapanganAnalytics;
}

function getTodayKey(): string {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });
}

function parseDevice(ua: string): "Mobile" | "Desktop" {
  return /mobile|android|iphone|ipad|ipod/i.test(ua) ? "Mobile" : "Desktop";
}

function parseBrowser(ua: string): string {
  if (/edg/i.test(ua)) return "Edge";
  if (/chrome|crios/i.test(ua)) return "Chrome";
  if (/firefox|fxios/i.test(ua)) return "Firefox";
  if (/safari/i.test(ua)) return "Safari";
  return "Lainnya";
}

function normalizeReferrer(ref: string): string {
  if (!ref) return "Langsung (Direct)";
  try {
    const host = new URL(ref).hostname.replace(/^www\./, "");
    if (host.includes("google")) return "Google Search";
    if (host.includes("facebook") || host.includes("fb.")) return "Facebook";
    if (host.includes("instagram")) return "Instagram";
    if (host.includes("t.co") || host.includes("twitter") || host.includes("x.com"))
      return "X / Twitter";
    if (host.includes("tiktok")) return "TikTok";
    return host;
  } catch {
    return "Langsung (Direct)";
  }
}

export function recordVisit(input: {
  path: string;
  userAgent: string;
  referrer: string;
  country?: string;
  city?: string;
}) {
  const store = getStore();
  const today = getTodayKey();
  const device = parseDevice(input.userAgent);
  const browser = parseBrowser(input.userAgent);
  const refSource = normalizeReferrer(input.referrer);
  const country = input.country || "Indonesia / Lokal";
  const city = input.city || "-";

  store.totalViews += 1;
  store.dailyViews[today] = (store.dailyViews[today] || 0) + 1;
  store.pageCounts[input.path] = (store.pageCounts[input.path] || 0) + 1;
  store.deviceCounts[device] += 1;
  store.referrerCounts[refSource] = (store.referrerCounts[refSource] || 0) + 1;
  store.countryCounts[country] = (store.countryCounts[country] || 0) + 1;

  store.recentVisits.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    path: input.path,
    referrer: refSource,
    device,
    browser,
    country,
    city,
    timestamp: new Date().toISOString(),
  });

  if (store.recentVisits.length > 30) {
    store.recentVisits.length = 30;
  }
}

export function getAnalyticsSummary() {
  const store = getStore();
  const today = getTodayKey();

  const topPages = Object.entries(store.pageCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([path, views]) => ({ path, views }));

  const topReferrers = Object.entries(store.referrerCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([source, count]) => ({ source, count }));

  const topCountries = Object.entries(store.countryCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([country, count]) => ({ country, count }));

  return {
    totalViews: store.totalViews,
    todayViews: store.dailyViews[today] || 0,
    deviceCounts: store.deviceCounts,
    topPages,
    topReferrers,
    topCountries,
    recentVisits: store.recentVisits,
  };
}
