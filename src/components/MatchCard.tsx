import Link from "next/link";
import { FootballMatch } from "@/lib/matches";
import { ChevronRight } from "lucide-react";

export function MatchCard({ match }: { match: FootballMatch }) {
  const isLive = match.status === "LIVE";
  const isFinished = match.status === "FINISHED";

  return (
    <Link
      href={`/match/${match.id}`}
      className="group block rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs hover:border-red-400 hover:shadow-md transition-all"
    >
      <div className="flex items-center justify-between text-[11px] font-semibold mb-2.5">
        <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-700">
          {match.league}
        </span>

        {isLive ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-0.5 text-red-600 font-bold">
            <span className="h-1.5 w-1.5 rounded-full bg-red-600 animate-ping" />
            LIVE {match.minute}
          </span>
        ) : isFinished ? (
          <span className="text-slate-500 font-bold">SELESAI (FT)</span>
        ) : (
          <span className="text-emerald-700 font-bold">{match.kickoff}</span>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            {match.homeLogo ? (
              <img
                src={match.homeLogo}
                alt={match.homeTeam}
                className="h-7 w-7 shrink-0 rounded-md object-contain bg-slate-50 p-0.5"
              />
            ) : (
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-slate-100 text-[10px] font-bold text-slate-700 border border-slate-200">
                {match.homeShort}
              </span>
            )}
            <span className="truncate text-sm font-bold text-slate-900 group-hover:text-red-600 transition-colors">
              {match.homeTeam}
            </span>
          </div>
          <span className="font-mono text-base font-extrabold text-slate-900 shrink-0">
            {match.homeScore ?? "-"}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            {match.awayLogo ? (
              <img
                src={match.awayLogo}
                alt={match.awayTeam}
                className="h-7 w-7 shrink-0 rounded-md object-contain bg-slate-50 p-0.5"
              />
            ) : (
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-slate-100 text-[10px] font-bold text-slate-700 border border-slate-200">
                {match.awayShort}
              </span>
            )}
            <span className="truncate text-sm font-bold text-slate-900 group-hover:text-red-600 transition-colors">
              {match.awayTeam}
            </span>
          </div>
          <span className="font-mono text-base font-extrabold text-slate-900 shrink-0">
            {match.awayScore ?? "-"}
          </span>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2 text-[11px] text-slate-500">
        <span>Siaran: {match.officialStreamName}</span>
        <span className="inline-flex items-center gap-0.5 text-red-600 font-semibold">
          Match Center <ChevronRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
