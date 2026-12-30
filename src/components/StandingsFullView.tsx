"use client";

import { useState } from "react";
import type { LeagueStandings } from "@/lib/matches";

export function StandingsFullView({
  standings,
}: {
  standings: LeagueStandings[];
}) {
  const [selectedId, setSelectedId] = useState<string>(
    standings[0]?.id || ""
  );

  const activeLeague =
    standings.find((l) => l.id === selectedId) || standings[0];

  if (!activeLeague) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
        Data klasemen sedang disinkronkan. Silakan refresh beberapa saat lagi.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* League Selector Tabs (Scrollable on Mobile) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {standings.map((league) => {
          const isActive = league.id === activeLeague.id;
          return (
            <button
              key={league.id}
              type="button"
              onClick={() => setSelectedId(league.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                isActive
                  ? "bg-[#0b132b] text-white shadow-sm ring-2 ring-amber-400/60"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-red-400 hover:text-red-600"
              }`}
            >
              {league.name}
            </button>
          );
        })}
      </div>

      {/* Selected League Standings Table */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 bg-gradient-to-r from-[#0b132b] to-[#16254a] px-5 py-4 text-white">
          <h2 className="text-lg font-extrabold tracking-tight">
            Klasemen {activeLeague.name}
          </h2>
          <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-amber-300">
            Update Real-Time • {activeLeague.rows.length} Klub
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <th className="py-3 pl-5 pr-2 text-left w-12">#</th>
                <th className="py-3 px-2 text-left">Klub</th>
                <th className="py-3 px-2 text-center">Main</th>
                <th className="py-3 px-2 text-center">M</th>
                <th className="py-3 px-2 text-center">S</th>
                <th className="py-3 px-2 text-center">K</th>
                <th className="py-3 px-2 text-center">Selisih Gol</th>
                <th className="py-3 pl-2 pr-5 text-right">Poin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {activeLeague.rows.map((row) => {
                const isTop4 = row.pos <= 4;
                return (
                  <tr
                    key={row.team}
                    className="hover:bg-slate-50 transition-colors text-slate-700"
                  >
                    <td className="py-3 pl-5 pr-2 font-mono font-bold">
                      <span
                        className={`inline-flex h-6 w-6 items-center justify-center rounded-md text-xs ${
                          isTop4
                            ? "bg-emerald-100 text-emerald-800"
                            : "text-slate-500"
                        }`}
                      >
                        {row.pos}
                      </span>
                    </td>
                    <td className="py-3 px-2 font-bold text-slate-900">
                      <div className="flex items-center gap-2.5">
                        {row.logo && (
                          <img
                            src={row.logo}
                            alt={row.team}
                            className="h-6 w-6 shrink-0 object-contain"
                          />
                        )}
                        <span>{row.team}</span>
                      </div>
                    </td>
                    <td className="py-3 px-2 text-center text-slate-500">
                      {row.played}
                    </td>
                    <td className="py-3 px-2 text-center text-slate-600">
                      {row.won}
                    </td>
                    <td className="py-3 px-2 text-center text-slate-600">
                      {row.drawn}
                    </td>
                    <td className="py-3 px-2 text-center text-slate-600">
                      {row.lost}
                    </td>
                    <td className="py-3 px-2 text-center font-mono text-slate-600">
                      {row.gd}
                    </td>
                    <td className="py-3 pl-2 pr-5 text-right font-mono text-base font-extrabold text-red-600">
                      {row.points}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="border-t border-slate-100 bg-slate-50 px-5 py-2.5 text-[11px] text-slate-500">
          Keterangan: Hijau menandakan posisi 4 besar (zona kompetisi kontinental).
        </div>
      </section>
    </div>
  );
}
