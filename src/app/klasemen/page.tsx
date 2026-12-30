import { Suspense } from "react";
import { connection } from "next/server";
import { Trophy } from "lucide-react";
import { getStandings } from "@/lib/matches";
import { AdSlot } from "@/components/AdSlot";

export const metadata = {
  title: "Klasemen Liga Sepak Bola Terkini",
  description:
    "Update klasemen Liga Inggris (Premier League) dan La Liga terbaru secara real-time.",
};

async function StandingsContent() {
  await connection();
  const standings = await getStandings();

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {standings.map((league) => (
        <section
          key={league.id}
          className="rounded-2xl border border-slate-200 bg-white p-5 overflow-x-auto shadow-xs"
        >
          <h2 className="text-lg font-extrabold text-slate-900 mb-4">
            {league.name}
          </h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500">
                <th className="py-2 text-left">#</th>
                <th className="py-2 text-left">Klub</th>
                <th className="py-2 text-center">M</th>
                <th className="py-2 text-center">W</th>
                <th className="py-2 text-center">D</th>
                <th className="py-2 text-center">L</th>
                <th className="py-2 text-center">GD</th>
                <th className="py-2 text-right">Poin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {league.rows.map((row) => (
                <tr key={row.team} className="text-slate-700">
                  <td className="py-2.5 font-mono text-slate-500">{row.pos}</td>
                  <td className="py-2.5 font-bold text-slate-900">
                    {row.team}
                  </td>
                  <td className="py-2.5 text-center text-slate-500">
                    {row.played}
                  </td>
                  <td className="py-2.5 text-center text-slate-500">
                    {row.won}
                  </td>
                  <td className="py-2.5 text-center text-slate-500">
                    {row.drawn}
                  </td>
                  <td className="py-2.5 text-center text-slate-500">
                    {row.lost}
                  </td>
                  <td className="py-2.5 text-center font-mono text-slate-600">
                    {row.gd}
                  </td>
                  <td className="py-2.5 text-right font-extrabold text-red-600">
                    {row.points}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </div>
  );
}

export default function KlasemenPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
          <Trophy className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            Klasemen Liga Terkini
          </h1>
          <p className="text-sm text-slate-600">
            Data klasemen real-time: posisi klub, jumlah pertandingan, selisih
            gol, dan poin.
          </p>
        </div>
      </div>

      <AdSlot slotName="standings-top" format="horizontal" />

      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            Memuat klasemen liga terbaru...
          </div>
        }
      >
        <StandingsContent />
      </Suspense>
    </div>
  );
}
