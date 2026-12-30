"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Radio, ArrowRight, RefreshCw } from "lucide-react";
import type { FootballMatch } from "@/lib/matches";

type FilterTab = "ALL" | "LIVE" | "UPCOMING" | "FINISHED";

interface LiveScoreTickerProps {
  initialMatches: FootballMatch[];
  todayLabel: string;
}

export function LiveScoreTicker({
  initialMatches,
  todayLabel,
}: LiveScoreTickerProps) {
  const [matches, setMatches] = useState<FootballMatch[]>(initialMatches);
  const [filter, setFilter] = useState<FilterTab>("ALL");
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string>("Baru saja");

  async function refreshLive() {
    setRefreshing(true);
    try {
      const res = await fetch("/api/live", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as {
          matches?: FootballMatch[];
          updatedAt?: string;
        };
        if (data.matches && data.matches.length > 0) {
          setMatches(data.matches);
        }
        if (data.updatedAt) {
          setLastUpdated(
            new Date(data.updatedAt).toLocaleTimeString("id-ID", {
              timeZone: "Asia/Jakarta",
              hour: "2-digit",
              minute: "2-digit",
            }) + " WIB"
          );
        }
      }
    } catch {
      // Ignore silent refresh error
    } finally {
      setRefreshing(false);
    }
  }

  useEffect(() => {
    const timer = setInterval(refreshLive, 30000);
    return () => clearInterval(timer);
  }, []);

  const liveCount = matches.filter((m) => m.status === "LIVE").length;
  const filtered =
    filter === "ALL" ? matches : matches.filter((m) => m.status === filter);

  const tabs: Array<{ key: FilterTab; label: string }> = [
    { key: "ALL", label: "Semua" },
    { key: "LIVE", label: `LIVE (${liveCount})` },
    { key: "UPCOMING", label: "Jadwal" },
    { key: "FINISHED", label: "Selesai" },
  ];

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-1">
        <div className="flex flex-wrap items-center gap-2">
          <Radio className="h-4 w-4 text-red-600 animate-pulse" />
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
            Skor Langsung &amp; Jadwal
          </span>
          <span className="hidden md:inline text-[11px] font-medium text-slate-500">
            • {todayLabel}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
            Update {lastUpdated}
          </span>
        </div>

        <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-1.5 overflow-x-auto pb-0.5 sm:pb-0">
          <div className="flex items-center rounded-lg bg-slate-100 p-0.5 text-[10px] sm:text-[11px] font-bold shrink-0">
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setFilter(t.key)}
                className={`rounded-md px-2 sm:px-2.5 py-1 transition-colors cursor-pointer whitespace-nowrap ${
                  filter === t.key
                    ? "bg-red-600 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={refreshLive}
            disabled={refreshing}
            title="Perbarui skor sekarang"
            className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 hover:border-red-400 hover:text-red-600 transition-colors cursor-pointer disabled:opacity-50"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
            />
          </button>

          <Link
            href="/live"
            className="text-xs font-bold text-red-600 hover:text-red-700 inline-flex items-center gap-1 ml-1"
          >
            Semua <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {filtered.slice(0, 10).map((m) => (
            <Link
              key={m.id}
              href={`/match/${m.id}`}
              className="min-w-[230px] shrink-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 hover:border-red-400 hover:bg-white hover:shadow-xs transition-all"
            >
              <div className="flex items-center justify-between text-[10px] font-bold mb-1.5">
                <span className="text-slate-500">{m.leagueCode}</span>
                {m.status === "LIVE" ? (
                  <span className="text-red-600">● LIVE {m.minute}</span>
                ) : m.status === "FINISHED" ? (
                  <span className="text-slate-500">FT</span>
                ) : (
                  <span className="text-emerald-700">{m.kickoff}</span>
                )}
              </div>
              <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-900">
                <div className="flex items-center gap-1.5 min-w-0">
                  {m.homeLogo && (
                    <img
                      src={m.homeLogo}
                      alt={m.homeTeam}
                      className="h-4 w-4 shrink-0 object-contain"
                    />
                  )}
                  <span className="truncate">{m.homeTeam}</span>
                </div>
                <span className="font-mono shrink-0">{m.homeScore ?? "-"}</span>
              </div>
              <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-900 mt-1">
                <div className="flex items-center gap-1.5 min-w-0">
                  {m.awayLogo && (
                    <img
                      src={m.awayLogo}
                      alt={m.awayTeam}
                      className="h-4 w-4 shrink-0 object-contain"
                    />
                  )}
                  <span className="truncate">{m.awayTeam}</span>
                </div>
                <span className="font-mono shrink-0">{m.awayScore ?? "-"}</span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="px-1 py-2 text-xs text-slate-500">
          Tidak ada pertandingan pada filter ini saat ini.
        </p>
      )}
    </section>
  );
}
