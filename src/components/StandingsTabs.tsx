"use client";

import { useState } from "react";
import Link from "next/link";
import { Trophy } from "lucide-react";
import type { LeagueStandings } from "@/lib/matches";

export function StandingsTabs({ standings }: { standings: LeagueStandings[] }) {
  const [activeId, setActiveId] = useState(standings[0]?.id || "");
  const active = standings.find((s) => s.id === activeId) || standings[0];

  if (!active) return null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Trophy className="h-4 w-4 text-amber-500" />
          <h3 className="text-sm font-extrabold text-slate-900">
            Klasemen Liga Dunia
          </h3>
        </div>
        <Link
          href="/klasemen"
          className="text-xs font-bold text-red-600 hover:underline"
        >
          Semua
        </Link>
      </div>

      {standings.length > 1 && (
        <div className="mb-3 flex gap-1.5 overflow-x-auto pb-1 text-[11px] font-bold">
          {standings.map((league) => (
            <button
              key={league.id}
              type="button"
              onClick={() => setActiveId(league.id)}
              className={`shrink-0 rounded-full px-2.5 py-1 transition-colors cursor-pointer whitespace-nowrap ${
                league.id === active.id
                  ? "bg-[#0b132b] text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {league.name}
            </button>
          ))}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-slate-200 text-slate-500">
              <th className="py-2 text-left">#</th>
              <th className="py-2 text-left">Klub</th>
              <th className="py-2 text-center">M</th>
              <th className="py-2 text-center">GD</th>
              <th className="py-2 text-right">Poin</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {active.rows.slice(0, 6).map((row) => (
              <tr key={row.team} className="text-slate-800 hover:bg-slate-50">
                <td className="py-2 font-mono text-slate-500">{row.pos}</td>
                <td className="py-2 font-semibold">
                  <div className="flex items-center gap-2 min-w-0">
                    {row.logo && (
                      <img
                        src={row.logo}
                        alt={row.team}
                        className="h-4 w-4 shrink-0 object-contain"
                      />
                    )}
                    <span className="truncate max-w-[120px]">{row.team}</span>
                  </div>
                </td>
                <td className="py-2 text-center text-slate-500">{row.played}</td>
                <td className="py-2 text-center font-mono text-slate-500">
                  {row.gd}
                </td>
                <td className="py-2 text-right font-extrabold text-red-600">
                  {row.points}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
