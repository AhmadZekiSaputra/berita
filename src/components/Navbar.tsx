import Link from "next/link";
import { Radio, Trophy, Tv, Search, Flame } from "lucide-react";

const TRENDING_TOPICS = [
  "Timnas Indonesia",
  "Liga 1",
  "Liga Arab",
  "Premier League",
  "La Liga",
  "Serie A",
  "Champions League",
  "MotoGP",
  "Formula 1",
  "Bulutangkis",
  "NBA",
  "Tenis",
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full shadow-md">
      {/* Main Bold Navy Top Bar (Original SisiLapangan identity) */}
      <div className="w-full bg-gradient-to-r from-[#0b132b] via-[#101c3a] to-[#0b132b] text-white">
        <div className="flex w-full items-center justify-between gap-2 sm:gap-4 px-3 py-3 sm:px-8 sm:py-3.5">
          {/* Clean Editorial Wordmark (No icon box) */}
          <Link href="/" className="shrink-0 group min-w-0">
            <div className="flex items-baseline leading-none">
              <span className="text-lg sm:text-2xl font-black tracking-tight text-white">
                SISI
              </span>
              <span className="text-lg sm:text-2xl font-black tracking-tight text-red-500">
                LAPANGAN
              </span>
              <span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-amber-400" />
            </div>
            <span className="hidden sm:block mt-0.5 text-[10px] font-medium tracking-[0.18em] text-slate-300 uppercase">
              Berita Olahraga Dunia
            </span>
          </Link>

          {/* Wide Pill Search Bar + Separate Button */}
          <form
            action="/cari"
            method="GET"
            className="hidden md:flex flex-1 max-w-2xl items-center gap-2.5"
          >
            <div className="flex flex-1 items-center rounded-full bg-white px-4 py-2 shadow-inner">
              <Search className="h-4 w-4 text-slate-400 shrink-0" />
              <input
                type="search"
                name="q"
                placeholder="Berita olahraga apa yang ingin kamu cari hari ini?"
                className="w-full bg-transparent px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="shrink-0 rounded-full bg-red-600 px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm hover:bg-red-500 transition-colors cursor-pointer"
            >
              Cari
            </button>
          </form>

          {/* Right Quick Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-bold shrink-0">
            <Link
              href="/live"
              className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-white hover:bg-white/20 transition-colors"
            >
              <Radio className="h-3.5 w-3.5 text-rose-400 animate-pulse" />
              <span>LIVE</span>
            </Link>
            <Link
              href="/klasemen"
              aria-label="Klasemen"
              className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-white hover:bg-white/20 transition-colors"
            >
              <Trophy className="h-3.5 w-3.5 text-amber-400" />
              <span className="hidden sm:inline">Klasemen</span>
            </Link>
            <Link
              href="/live#nonton-resmi"
              aria-label="Siaran Resmi"
              className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-slate-950 hover:bg-amber-300 transition-colors"
            >
              <Tv className="h-3.5 w-3.5" />
              <span className="hidden lg:inline">Siaran Resmi</span>
            </Link>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="px-4 pb-3 md:hidden">
          <form
            action="/cari"
            method="GET"
            className="flex items-center gap-2"
          >
            <div className="flex flex-1 items-center rounded-full bg-white px-3.5 py-1.5">
              <Search className="h-4 w-4 text-slate-400 shrink-0" />
              <input
                type="search"
                name="q"
                placeholder="Cari berita olahraga dunia..."
                className="w-full bg-transparent px-2 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="shrink-0 rounded-full bg-red-600 px-4 py-1.5 text-[11px] font-extrabold uppercase text-white"
            >
              Cari
            </button>
          </form>
        </div>
      </div>

      {/* Scrollable Trending Topics Pill Strip (Crisp Light Theme) */}
      <div className="w-full border-b border-slate-200 bg-white">
        <div className="flex w-full items-center gap-2 overflow-x-auto px-4 py-2 sm:px-8">
          <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-red-600 mr-1">
            <Flame className="h-3.5 w-3.5" /> Topik:
          </span>
          {TRENDING_TOPICS.map((topic) => (
            <Link
              key={topic}
              href={`/cari?q=${encodeURIComponent(topic)}`}
              className="shrink-0 rounded-full border border-slate-200 bg-slate-100 px-3.5 py-1 text-xs font-bold text-slate-700 hover:border-slate-900 hover:bg-slate-900 hover:text-white transition-all whitespace-nowrap"
            >
              {topic}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
