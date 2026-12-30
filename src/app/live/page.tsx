import { Suspense } from "react";
import { connection } from "next/server";
import {
  Radio,
  Calendar,
  CheckCircle2,
  Tv,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { getMatches } from "@/lib/matches";
import { SITE_CONFIG } from "@/lib/site-config";
import { MatchCard } from "@/components/MatchCard";
import { AdSlot } from "@/components/AdSlot";

export const metadata = {
  title: "Live Score, Jadwal Bola & Siaran Resmi",
  description:
    "Pantau skor langsung pertandingan sepak bola hari ini, jadwal kick-off, serta tautan resmi pemegang hak siar legal di Indonesia.",
};

async function LiveContent() {
  await connection();
  const matches = await getMatches();
  const live = matches.filter((m) => m.status === "LIVE");
  const upcoming = matches.filter((m) => m.status === "UPCOMING");
  const finished = matches.filter((m) => m.status === "FINISHED");

  return (
    <>
      {/* Live Now */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500 animate-ping" />
          <h2 className="text-lg font-bold text-white">
            Sedang Berlangsung ({live.length})
          </h2>
        </div>
        {live.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {live.map((m) => (
              <MatchCard key={m.id} match={m} />
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-slate-800 bg-[#131b29] p-4 text-sm text-slate-400">
            Saat ini belum ada pertandingan yang sedang berlangsung di liga utama.
          </p>
        )}
      </section>

      <AdSlot slotName="live-page-banner" format="horizontal" />

      {/* Upcoming */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-emerald-400" />
          <h2 className="text-lg font-bold text-white">
            Jadwal Berikutnya ({upcoming.length})
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {upcoming.map((m) => (
            <MatchCard key={m.id} match={m} />
          ))}
        </div>
      </section>

      {/* Finished */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-slate-400" />
          <h2 className="text-lg font-bold text-white">
            Hasil Pertandingan ({finished.length})
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {finished.map((m) => (
            <MatchCard key={m.id} match={m} />
          ))}
        </div>
      </section>
    </>
  );
}

export default function LivePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 space-y-10">
      <div className="rounded-2xl border border-slate-800 bg-gradient-to-r from-[#131b29] to-[#0f172a] p-6 sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/15 px-3 py-1 text-xs font-bold text-rose-400">
          <Radio className="h-3.5 w-3.5 animate-pulse" /> LIVE MATCH HUB
        </span>
        <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold text-white">
          Live Score, Jadwal &amp; Panduan Siaran Resmi
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-300">
          Data skor &amp; jadwal diperbarui secara real-time. Klik pertandingan
          untuk membuka Live Match Center.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-800 bg-[#131b29] p-8 text-center text-sm text-slate-400">
            Memuat skor &amp; jadwal pertandingan real-time...
          </div>
        }
      >
        <LiveContent />
      </Suspense>

      {/* Official Broadcasters */}
      <section
        id="nonton-resmi"
        className="rounded-2xl border border-emerald-500/30 bg-[#111827] p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="h-4 w-4" /> 100% Legal &amp; Aman
            </div>
            <h2 className="mt-1 text-xl font-extrabold text-white">
              Platform Live Streaming Resmi di Indonesia
            </h2>
          </div>
          <Tv className="h-7 w-7 text-emerald-400 hidden sm:block" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SITE_CONFIG.officialBroadcasters.map((b) => (
            <a
              key={b.name}
              href={b.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-slate-800 bg-[#0b0f17] p-4 hover:border-emerald-500/50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-white group-hover:text-emerald-400 transition-colors">
                  {b.name}
                </span>
                <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                  {b.badge}
                </span>
              </div>
              <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                {b.leagues}
              </p>
              <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                Buka Platform <ExternalLink className="h-3.5 w-3.5" />
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
