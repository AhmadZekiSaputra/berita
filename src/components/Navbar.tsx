import Link from "next/link";
import { Radio, Trophy, Newspaper, Tv, BarChart3 } from "lucide-react";
import { Logo } from "@/components/Logo";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#0b0f17]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/">
          <Logo showTagline />
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2 text-sm font-medium">
          <Link
            href="/"
            className="flex items-center gap-1.5 rounded-lg px-2.5 sm:px-3 py-2 text-slate-300 hover:bg-slate-800/70 hover:text-white transition-colors"
          >
            <Newspaper className="h-4 w-4 text-emerald-400" />
            <span className="hidden md:inline">Berita</span>
          </Link>
          <Link
            href="/live"
            className="flex items-center gap-1.5 rounded-lg px-2.5 sm:px-3 py-2 text-slate-300 hover:bg-slate-800/70 hover:text-white transition-colors"
          >
            <Radio className="h-4 w-4 text-rose-500 animate-pulse" />
            <span>Live &amp; Jadwal</span>
          </Link>
          <Link
            href="/klasemen"
            className="flex items-center gap-1.5 rounded-lg px-2.5 sm:px-3 py-2 text-slate-300 hover:bg-slate-800/70 hover:text-white transition-colors"
          >
            <Trophy className="h-4 w-4 text-amber-400" />
            <span className="hidden sm:inline">Klasemen</span>
          </Link>
          <Link
            href="/statistik"
            className="flex items-center gap-1.5 rounded-lg px-2.5 sm:px-3 py-2 text-slate-300 hover:bg-slate-800/70 hover:text-white transition-colors"
            title="Statistik Pengunjung & Monetisasi"
          >
            <BarChart3 className="h-4 w-4 text-sky-400" />
            <span className="hidden lg:inline">Statistik</span>
          </Link>
          <Link
            href="/live#nonton-resmi"
            className="ml-1 flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-2 text-xs sm:text-sm font-bold text-slate-950 hover:bg-emerald-400 transition-colors"
          >
            <Tv className="h-4 w-4" />
            <span className="hidden sm:inline">Siaran Resmi</span>
            <span className="sm:hidden">TV</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
