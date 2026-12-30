import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import {
  BarChart3,
  Eye,
  Globe,
  Smartphone,
  Monitor,
  DollarSign,
  CheckCircle2,
  ArrowUpRight,
  Users,
} from "lucide-react";
import { getAnalyticsSummary } from "@/lib/analytics";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata = {
  title: "Statistik Pengunjung & Panduan Monetisasi",
  description:
    "Pantau jumlah pengunjung, perangkat, asal negara, sumber traffic, dan panduan menghasilkan uang.",
};

function formatTimeWib(iso: string): string {
  try {
    return (
      new Date(iso).toLocaleString("id-ID", {
        timeZone: "Asia/Jakarta",
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }) + " WIB"
    );
  } catch {
    return iso;
  }
}

async function StatistikContent() {
  await connection();
  const stats = getAnalyticsSummary();
  const gaConfigured = Boolean(process.env.NEXT_PUBLIC_GA_ID);
  const adsenseConfigured = Boolean(SITE_CONFIG.adsenseClient);

  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-800 bg-[#131b29] p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Total Page Views</span>
            <Eye className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="mt-2 font-mono text-3xl font-black text-white">
            {stats.totalViews}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            Sejak server aktif berjalan
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#131b29] p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Views Hari Ini</span>
            <Users className="h-4 w-4 text-sky-400" />
          </div>
          <p className="mt-2 font-mono text-3xl font-black text-emerald-400">
            {stats.todayViews}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            Zona waktu WIB (Asia/Jakarta)
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#131b29] p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Perangkat Pengunjung</span>
            <Smartphone className="h-4 w-4 text-amber-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-4">
            <div>
              <span className="font-mono text-2xl font-bold text-white">
                {stats.deviceCounts.Mobile}
              </span>
              <span className="ml-1 text-xs text-slate-400">HP</span>
            </div>
            <div>
              <span className="font-mono text-2xl font-bold text-white">
                {stats.deviceCounts.Desktop}
              </span>
              <span className="ml-1 text-xs text-slate-400">PC</span>
            </div>
          </div>
          <p className="mt-1 text-[11px] text-slate-400">
            Mayoritas pembaca bola dari HP
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#131b29] p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Status Monetisasi</span>
            <DollarSign className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-2 space-y-1 text-xs">
            <p className="flex items-center gap-1.5 font-semibold text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" /> Affiliate Gear: Aktif
            </p>
            <p
              className={`flex items-center gap-1.5 font-semibold ${
                adsenseConfigured ? "text-emerald-400" : "text-amber-400"
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              AdSense: {adsenseConfigured ? "Aktif" : "Menunggu ID"}
            </p>
          </div>
        </div>
      </div>

      {/* Breakdown: Top Pages, Referrers, Countries */}
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-slate-800 bg-[#131b29] p-5">
          <h2 className="text-sm font-bold text-white mb-3">
            Halaman Paling Ramai
          </h2>
          {stats.topPages.length > 0 ? (
            <ul className="space-y-2 text-xs">
              {stats.topPages.map((p) => (
                <li
                  key={p.path}
                  className="flex items-center justify-between rounded-lg bg-[#0d131f] px-3 py-2"
                >
                  <span className="truncate pr-2 text-slate-200">{p.path}</span>
                  <span className="font-mono font-bold text-emerald-400">
                    {p.views}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-slate-400">
              Belum ada kunjungan tercatat. Buka halaman Beranda atau Berita untuk
              melihat data masuk.
            </p>
          )}
        </section>

        <section className="rounded-2xl border border-slate-800 bg-[#131b29] p-5">
          <h2 className="text-sm font-bold text-white mb-3">
            Asal Pengunjung (Traffic Source)
          </h2>
          {stats.topReferrers.length > 0 ? (
            <ul className="space-y-2 text-xs">
              {stats.topReferrers.map((r) => (
                <li
                  key={r.source}
                  className="flex items-center justify-between rounded-lg bg-[#0d131f] px-3 py-2"
                >
                  <span className="text-slate-200">{r.source}</span>
                  <span className="font-mono font-bold text-sky-400">
                    {r.count}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-slate-400">
              Belum ada data sumber traffic.
            </p>
          )}
        </section>

        <section className="rounded-2xl border border-slate-800 bg-[#131b29] p-5">
          <div className="flex items-center gap-2 mb-3">
            <Globe className="h-4 w-4 text-emerald-400" />
            <h2 className="text-sm font-bold text-white">Lokasi Negara</h2>
          </div>
          {stats.topCountries.length > 0 ? (
            <ul className="space-y-2 text-xs">
              {stats.topCountries.map((c) => (
                <li
                  key={c.country}
                  className="flex items-center justify-between rounded-lg bg-[#0d131f] px-3 py-2"
                >
                  <span className="text-slate-200">{c.country}</span>
                  <span className="font-mono font-bold text-amber-400">
                    {c.count}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-slate-400">
              Lokasi negara otomatis terdeteksi saat sudah online di Vercel.
            </p>
          )}
        </section>
      </div>

      {/* Recent Visitors Log */}
      <section className="rounded-2xl border border-slate-800 bg-[#131b29] p-5 overflow-x-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-white">
            Log Kunjungan Terbaru (Real-Time)
          </h2>
          <Link
            href="/statistik"
            className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-emerald-400 hover:bg-slate-700"
          >
            Refresh Data
          </Link>
        </div>
        {stats.recentVisits.length > 0 ? (
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-2 text-left">Waktu</th>
                <th className="py-2 text-left">Halaman</th>
                <th className="py-2 text-left">Perangkat</th>
                <th className="py-2 text-left">Browser</th>
                <th className="py-2 text-left">Asal</th>
                <th className="py-2 text-left">Lokasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {stats.recentVisits.map((v) => (
                <tr key={v.id} className="text-slate-200">
                  <td className="py-2.5 whitespace-nowrap text-slate-400">
                    {formatTimeWib(v.timestamp)}
                  </td>
                  <td className="py-2.5 font-mono text-emerald-300">
                    {v.path}
                  </td>
                  <td className="py-2.5">
                    <span className="inline-flex items-center gap-1">
                      {v.device === "Mobile" ? (
                        <Smartphone className="h-3.5 w-3.5 text-amber-400" />
                      ) : (
                        <Monitor className="h-3.5 w-3.5 text-sky-400" />
                      )}
                      {v.device}
                    </span>
                  </td>
                  <td className="py-2.5">{v.browser}</td>
                  <td className="py-2.5">{v.referrer}</td>
                  <td className="py-2.5">
                    {v.country}
                    {v.city !== "-" ? ` (${v.city})` : ""}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-xs text-slate-400">
            Belum ada log kunjungan baru. Coba kunjungi halaman Beranda, Live,
            atau Klasemen lalu refresh halaman ini.
          </p>
        )}
      </section>

      {/* Panduan Menghasilkan Uang & Google Analytics */}
      <section className="rounded-2xl border border-emerald-500/30 bg-[#111827] p-6 space-y-5">
        <div className="flex items-center gap-2">
          <DollarSign className="h-5 w-5 text-emerald-400" />
          <h2 className="text-xl font-extrabold text-white">
            Cara Menghasilkan Uang &amp; Melacak Pengunjung Permanen
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-[#0b0f17] p-4 space-y-2">
            <span className="text-xs font-bold text-emerald-400">
              1. AFFILIATE MARKETING (Bisa Langsung Cuan Hari Ini)
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              Daftar gratis di <strong>Shopee Affiliate</strong> atau{" "}
              <strong>Tokopedia Affiliate</strong>. Ambil link produk jersey
              Timnas, sepatu futsal, atau bola, lalu masukkan ke daftar{" "}
              <code className="text-emerald-400">affiliateGear</code> di file{" "}
              <code className="text-slate-200">src/lib/site-config.ts</code>.
              Setiap ada yang beli lewat link Anda, Anda langsung dapat komisi
              5%–10%.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0b0f17] p-4 space-y-2">
            <span className="text-xs font-bold text-emerald-400">
              2. GOOGLE ADSENSE (Penghasilan Iklan Otomatis)
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              Beli domain murah (`.my.id` ~Rp15rb/tahun atau `.com`), sambungkan
              ke Vercel, lalu daftar ke{" "}
              <a
                href="https://adsense.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 underline inline-flex items-center gap-0.5"
              >
                adsense.google.com <ArrowUpRight className="h-3 w-3" />
              </a>
              . Setelah disetujui, pasang Publisher ID di Vercel:{" "}
              <code className="text-emerald-400">NEXT_PUBLIC_ADSENSE_CLIENT</code>.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0b0f17] p-4 space-y-2">
            <span className="text-xs font-bold text-sky-400">
              3. GOOGLE ANALYTICS 4 ({gaConfigured ? "SUDAH AKTIF" : "GRATIS & PERMANEN"})
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              Untuk melihat statistik pengunjung jangka panjang (harian/bulanan,
              kata kunci Google, kota, dll.), buat akun gratis di{" "}
              <a
                href="https://analytics.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-400 underline inline-flex items-center gap-0.5"
              >
                analytics.google.com <ArrowUpRight className="h-3 w-3" />
              </a>
              , lalu pasang Measurement ID (<code className="text-sky-400">G-XXXXXXXXXX</code>)
              ke environment variable{" "}
              <code className="text-sky-400">NEXT_PUBLIC_GA_ID</code> di Vercel.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0b0f17] p-4 space-y-2">
            <span className="text-xs font-bold text-amber-400">
              4. DATANGKAN TRAFFIC RAMAI (KUNCI UTAMA)
            </span>
            <p className="text-xs text-slate-300 leading-relaxed">
              Share link berita dan halaman jadwal pertandingan setiap kali ada{" "}
              <strong>laga Timnas, Liga Inggris, atau Liga 1</strong> ke grup
              Facebook bola, Channel WhatsApp/Telegram, dan TikTok/Reels.
              Semakin banyak pengunjung, semakin besar penghasilan AdSense &amp;
              Affiliate Anda.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function StatistikPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
            <BarChart3 className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white">
              Statistik Pengunjung &amp; Monetisasi
            </h1>
            <p className="text-sm text-slate-400">
              Pantau siapa yang mengunjungi web Anda dan cara menghasilkan uang.
            </p>
          </div>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-800 bg-[#131b29] p-10 text-center text-sm text-slate-400">
            Memuat data statistik pengunjung...
          </div>
        }
      >
        <StatistikContent />
      </Suspense>
    </div>
  );
}
