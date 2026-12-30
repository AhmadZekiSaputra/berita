import Link from "next/link";
import { FootballMatch } from "@/lib/matches";
import { ChevronRight } from "lucide-react";

export function MatchCard({ match }: { match: FootballMatch }) {
  const isLive = match.status === "LIVE";
  const isFinished = match.status === "FINISHED";

  return (
    <Link
      href={`/match/${match.id}`}
      className="group block rounded-xl border border-slate-800/90 bg-[#131b29] p-3.5 hover:border-emerald-500/50 hover:bg-[#172133] transition-all"
    >
      <div className="flex items-center justify-between text-[11px] font-semibold mb-2.5">
        <span className="rounded bg-slate-800 px-2 py-0.5 text-slate-300">
          {match.league}
        </span>

        {isLive ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/15 px-2.5 py-0.5 text-rose-400">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-ping" />
            LIVE {match.minute}
          </span>
        ) : isFinished ? (
          <span className="text-slate-400">SELESAI (FT)</span>
        ) : (
          <span className="text-emerald-400">{match.kickoff}</span>
        )}
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-800 text-[10px] font-bold text-slate-200">
              {match.homeShort}
            </span>
            <span className="text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors">
              {match.homeTeam}
            </span>
          </div>
          <span className="font-mono text-base font-bold text-white">
            {match.homeScore ?? "-"}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-800 text-[10px] font-bold text-slate-200">
              {match.awayShort}
            </span>
            <span className="text-sm font-semibold text-white group-hover:text-emerald-300 transition-colors">
              {match.awayTeam}
            </span>
          </div>
          <span className="font-mono text-base font-bold text-white">
            {match.awayScore ?? "-"}
          </span>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-slate-800/80 pt-2 text-[11px] text-slate-400">
        <span>Siaran: {match.officialStreamName}</span>
        <span className="inline-flex items-center gap-0.5 text-emerald-400 font-medium">
          Match Center <ChevronRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
