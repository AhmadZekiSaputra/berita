import { Suspense } from "react";
import { connection } from "next/server";
import { Trophy } from "lucide-react";
import { getStandings } from "@/lib/matches";
import { AdSlot } from "@/components/AdSlot";
import { StandingsFullView } from "@/components/StandingsFullView";

export const metadata = {
  title: "Klasemen Liga Dunia Terkini",
  description:
    "Pilih dan pantau klasemen liga-liga top dunia secara real-time: Premier League, La Liga, Serie A, Bundesliga, Ligue 1, dan Liga Arab.",
};

async function StandingsContent() {
  await connection();
  const standings = await getStandings();
  return <StandingsFullView standings={standings} />;
}

export default function KlasemenPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
      <div className="flex items-center gap-3.5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0b132b] text-amber-400 shadow-sm">
          <Trophy className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Klasemen Liga Dunia
          </h1>
          <p className="text-sm text-slate-600">
            Pilih liga di bawah untuk melihat klasemen lengkap secara real-time.
          </p>
        </div>
      </div>

      <AdSlot slotName="standings-top" format="horizontal" />

      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            Memuat klasemen liga dunia terbaru...
          </div>
        }
      >
        <StandingsContent />
      </Suspense>
    </div>
  );
}
