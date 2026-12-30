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
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 mb-6">
          <span className="rounded-full bg-slate-100 px-3 py-1 font-bold text-slate-800">
            {match.league}
          </span>
          <span className="inline-flex items-center gap-1 font-medium">
            <MapPin className="h-3.5 w-3.5 text-red-600" /> {match.stadium}
          </span>
        </div>

        <div className="grid grid-cols-3 items-center gap-2 sm:gap-4 text-center">
          <div className="min-w-0">
            {match.homeLogo ? (
              <img
                src={match.homeLogo}
                alt={match.homeTeam}
                className="mx-auto mb-2 h-12 w-12 sm:h-16 sm:w-16 object-contain"
              />
            ) : (
              <div className="mx-auto mb-2 flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-2xl border border-slate-200 bg-slate-100 text-sm sm:text-lg font-black text-slate-900">
                {match.homeShort}
              </div>
            )}
            <h1 className="truncate text-xs sm:text-xl font-extrabold text-slate-900">
              {match.homeTeam}
            </h1>
            <span className="text-[10px] sm:text-[11px] text-slate-500">Tuan Rumah</span>
          </div>

          <div>
            {isLive ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-red-50 border border-red-200 px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-bold text-red-600 mb-1.5 sm:mb-2">
                <Radio className="h-3 w-3 animate-pulse" /> LIVE {match.minute}
              </span>
            ) : (
              <span className="inline-block rounded-full bg-slate-100 px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-bold text-slate-700 mb-1.5 sm:mb-2">
                {match.status === "FINISHED" ? "FULL TIME" : match.kickoff}
              </span>
            )}
            <div className="font-mono text-2xl sm:text-5xl font-black tracking-tight text-slate-900">
              {match.homeScore ?? "-"} : {match.awayScore ?? "-"}
            </div>
          </div>

          <div className="min-w-0">
            {match.awayLogo ? (
              <img
                src={match.awayLogo}
                alt={match.awayTeam}
                className="mx-auto mb-2 h-12 w-12 sm:h-16 sm:w-16 object-contain"
              />
            ) : (
              <div className="mx-auto mb-2 flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-2xl border border-slate-200 bg-slate-100 text-sm sm:text-lg font-black text-slate-900">
                {match.awayShort}
              </div>
            )}
            <h2 className="truncate text-xs sm:text-xl font-extrabold text-slate-900">
              {match.awayTeam}
            </h2>
            <span className="text-[10px] sm:text-[11px] text-slate-500">Tamu</span>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 border-t border-slate-100 pt-5">
          <a
            href={match.officialStreamUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-700 transition-colors"
          >
            <Tv className="h-4 w-4" />
            Tonton Live Resmi di {match.officialStreamName}
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-6">
          {match.youtubeEmbedId && (
            <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-slate-900">
                  Video Resmi / Live Match Companion (YouTube)
                </h3>
                <span className="text-[11px] text-emerald-700 font-bold">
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

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquareText className="h-4 w-4 text-red-600" />
              <h3 className="text-base font-extrabold text-slate-900">
                Jalannya Pertandingan (Live Commentary)
              </h3>
            </div>
            <div className="space-y-3">
              {match.commentary.map((event, idx) => (
                <div
                  key={idx}
                  className="flex gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3"
                >
                  <span
                    className={`h-fit shrink-0 rounded-md px-2 py-1 font-mono text-xs font-bold ${
                      event.type === "goal"
                        ? "bg-emerald-100 text-emerald-800"
                        : event.type === "card"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-slate-200 text-slate-700"
                    }`}
                  >
                    {event.minute}
                  </span>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {event.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="h-4 w-4 text-red-600" />
              <h3 className="text-base font-extrabold text-slate-900">
                Statistik Pertandingan
              </h3>
            </div>
            <div className="space-y-3">
              {match.stats.map((st) => (
                <div
                  key={st.label}
                  className="flex items-center justify-between rounded-lg bg-slate-50 border border-slate-100 px-4 py-2.5 text-sm"
                >
                  <span className="font-mono font-bold text-red-600">
                    {st.home}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    {st.label}
                  </span>
                  <span className="font-mono font-bold text-slate-900">
                    {st.away}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          {match.lineups.home.length > 0 && (
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-center gap-2 mb-4">
                <Users className="h-4 w-4 text-red-600" />
                <h3 className="text-base font-extrabold text-slate-900">
                  Susunan Pemain
                </h3>
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <h4 className="font-bold text-red-600 mb-2">
                    {match.homeTeam}
                  </h4>
                  <ul className="space-y-1.5 text-slate-700">
                    {match.lineups.home.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-2">
                    {match.awayTeam}
                  </h4>
                  <ul className="space-y-1.5 text-slate-700">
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
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-red-600 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" /> Kembali ke Live &amp; Jadwal
      </Link>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            Memuat data pertandingan...
          </div>
        }
      >
        <MatchContent params={params} />
      </Suspense>
    </div>
  );
}
