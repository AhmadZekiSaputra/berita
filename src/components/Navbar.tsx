import Link from "next/link";
import { Radio, Trophy, Newspaper, Tv } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#0b0f17]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500 font-black text-slate-950 shadow-lg shadow-emerald-500/20 transition-transform group-hover:scale-105">
            GF
          </div>
          <div>
            <span className="text-lg font-extrabold tracking-tight text-white">
              {SITE_CONFIG.name}
            </span>
            <span className="hidden sm:block text-[11px] font-medium text-emerald-400">
              LIVE SCORE & BERITA BOLA
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2 text-sm font-medium">
          <Link
            href="/"
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-slate-300 hover:bg-slate-800/70 hover:text-white transition-colors"
          >
            <Newspaper className="h-4 w-4 text-emerald-400" />
            <span className="hidden md:inline">Berita</span>
          </Link>
          <Link
            href="/live"
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-slate-300 hover:bg-slate-800/70 hover:text-white transition-colors"
          >
            <Radio className="h-4 w-4 text-rose-500 animate-pulse" />
            <span>Live &amp; Jadwal</span>
          </Link>
          <Link
            href="/klasemen"
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-slate-300 hover:bg-slate-800/70 hover:text-white transition-colors"
          >
            <Trophy className="h-4 w-4 text-amber-400" />
            <span className="hidden sm:inline">Klasemen</span>
          </Link>
          <Link
            href="/live#nonton-resmi"
            className="ml-1 flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-2 text-xs sm:text-sm font-bold text-slate-950 hover:bg-emerald-400 transition-colors"
          >
            <Tv className="h-4 w-4" />
            <span>Siaran Resmi</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
