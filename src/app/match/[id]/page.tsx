import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ExternalLink,
  MapPin,
  Radio,
  Tv,
  Users,
  BarChart3,
  MessageSquareText,
} from "lucide-react";
import { getMatchById } from "@/lib/matches";
import { AdSlot } from "@/components/AdSlot";
import { AffiliateGear } from "@/components/AffiliateGear";

async function MatchContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const match = await getMatchById(id);

  if (!match) {
    notFound();
  }

  const isLive = match.status === "LIVE";

  return (
    <>
      {/* Scoreboard Header */}
      <section className="rounded-2xl border border-slate-800 bg-gradient-to-b from-[#162033] to-[#111827] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 mb-6">
          <span className="rounded-full bg-slate-800 px-3 py-1 font-semibold text-slate-200">
            {match.league}
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-emerald-400" /> {match.stadium}
          </span>
        </div>

        <div className="grid grid-cols-3 items-center gap-4 text-center">
          <div>
            <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-800 text-lg font-black text-white">
              {match.homeShort}
            </div>
            <h1 className="text-base sm:text-xl font-extrabold text-white">
              {match.homeTeam}
            </h1>
            <span className="text-[11px] text-slate-400">Tuan Rumah</span>
          </div>

          <div>
            {isLive ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 px-3 py-1 text-xs font-bold text-rose-400 mb-2">
                <Radio className="h-3.5 w-3.5 animate-pulse" /> LIVE {match.minute}
              </span>
            ) : (
              <span className="inline-block rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-emerald-400 mb-2">
                {match.status === "FINISHED" ? "FULL TIME" : match.kickoff}
              </span>
            )}
            <div className="font-mono text-4xl sm:text-5xl font-black tracking-tight text-white">
              {match.homeScore ?? "-"} : {match.awayScore ?? "-"}
            </div>
          </div>

          <div>
            <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-800 text-lg font-black text-white">
              {match.awayShort}
            </div>
            <h2 className="text-base sm:text-xl font-extrabold text-white">
              {match.awayTeam}
            </h2>
            <span className="text-[11px] text-slate-400">Tamu</span>
          </div>
        </div>

        {/* Official Stream CTA */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 border-t border-slate-800/80 pt-5">
          <a
            href={match.officialStreamUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400 transition-colors"
          >
            <Tv className="h-4 w-4" />
            Tonton Live Resmi di {match.officialStreamName}
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-6">
          {/* Official YouTube Embed (Highlight / Live Reaction / Siaran Legal) */}
          {match.youtubeEmbedId && (
            <section className="rounded-2xl border border-slate-800 bg-[#131b29] p-4 sm:p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-white">
                  Video Resmi / Live Match Companion (YouTube)
                </h3>
                <span className="text-[11px] text-emerald-400 font-medium">
                  Embed Legal
                </span>
              </div>
              <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${match.youtubeEmbedId}`}
                  title={`${match.homeTeam} vs ${match.awayTeam}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </section>
          )}

          {/* Live Text Commentary */}
          <section className="rounded-2xl border border-slate-800 bg-[#131b29] p-5">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquareText className="h-4 w-4 text-emerald-400" />
              <h3 className="text-base font-bold text-white">
                Jalannya Pertandingan (Live Commentary)
              </h3>
            </div>
            <div className="space-y-3">
              {match.commentary.map((event, idx) => (
                <div
                  key={idx}
                  className="flex gap-3 rounded-xl border border-slate-800/80 bg-[#0d131f] p-3"
                >
                  <span
                    className={`h-fit shrink-0 rounded-md px-2 py-1 font-mono text-xs font-bold ${
                      event.type === "goal"
                        ? "bg-emerald-500/20 text-emerald-400"
                        : event.type === "card"
                          ? "bg-amber-500/20 text-amber-400"
                          : "bg-slate-800 text-slate-300"
                    }`}
                  >
                    {event.minute}
                  </span>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {event.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Match Statistics */}
          <section className="rounded-2xl border border-slate-800 bg-[#131b29] p-5">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="h-4 w-4 text-emerald-400" />
              <h3 className="text-base font-bold text-white">
                Statistik Pertandingan
              </h3>
            </div>
            <div className="space-y-3">
              {match.stats.map((st) => (
                <div
                  key={st.label}
                  className="flex items-center justify-between rounded-lg bg-[#0d131f] px-4 py-2.5 text-sm"
                >
                  <span className="font-mono font-bold text-emerald-400">
                    {st.home}
                  </span>
                  <span className="text-xs text-slate-400">{st.label}</span>
                  <span className="font-mono font-bold text-sky-400">
                    {st.away}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar: Lineups, Ads, Affiliate */}
        <aside className="lg:col-span-4 space-y-6">
          {match.lineups.home.length > 0 && (
            <section className="rounded-2xl border border-slate-800 bg-[#131b29] p-5">
              <div className="flex items-center gap-2 mb-4">
                <Users className="h-4 w-4 text-emerald-400" />
                <h3 className="text-base font-bold text-white">
                  Susunan Pemain
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <h4 className="font-bold text-emerald-400 mb-2">
                    {match.homeTeam}
                  </h4>
                  <ul className="space-y-1.5 text-slate-300">
                    {match.lineups.home.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-sky-400 mb-2">
                    {match.awayTeam}
                  </h4>
                  <ul className="space-y-1.5 text-slate-300">
                    {match.lineups.away.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          )}

          <AffiliateGear />
          <AdSlot slotName="match-sidebar" format="rectangle" />
        </aside>
      </div>
    </>
  );
}

export default function MatchDetailPage({
  params,
}: PageProps<"/match/[id]">) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6">
      <Link
        href="/live"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-emerald-400 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" /> Kembali ke Live &amp; Jadwal
      </Link>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-800 bg-[#131b29] p-10 text-center text-sm text-slate-400">
            Memuat data pertandingan...
          </div>
        }
      >
        <MatchContent params={params} />
      </Suspense>
    </div>
  );
}
