import Link from "next/link";
import { Radio, Trophy, Tv, Search } from "lucide-react";
import { Logo } from "@/components/Logo";
import { SPORT_CATEGORIES } from "@/lib/site-config";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top Bar: Logo + Search + Action Buttons (Full Width) */}
      <div className="border-b border-slate-200 w-full">
        <div className="flex w-full items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link href="/" className="shrink-0">
            <Logo showIcon={false} showTagline />
          </Link>

          {/* Search Bar (Desktop & Tablet) */}
          <form
            action="/cari"
            method="GET"
            className="hidden md:flex flex-1 max-w-md items-center rounded-full border border-slate-300 bg-slate-50 px-3.5 py-1.5 focus-within:border-red-600 focus-within:bg-white transition-colors"
          >
            <Search className="h-4 w-4 text-slate-400 shrink-0" />
            <input
              type="search"
              name="q"
              placeholder="Cari Timnas, Liga 1, Liga Arab, MotoGP, bulutangkis..."
              className="w-full bg-transparent px-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-red-600 px-3.5 py-1 text-xs font-bold text-white hover:bg-red-700 transition-colors cursor-pointer"
            >
              Cari
            </button>
          </form>

          {/* Right Quick Links */}
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold">
            <Link
              href="/live"
              className="flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-2.5 sm:px-3 py-2 text-rose-700 hover:bg-rose-100 transition-colors"
            >
              <Radio className="h-4 w-4 text-red-600 animate-pulse" />
              <span>Live Score</span>
            </Link>
            <Link
              href="/klasemen"
              className="hidden sm:flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <Trophy className="h-4 w-4 text-amber-500" />
              <span>Klasemen</span>
            </Link>
            <Link
              href="/live#nonton-resmi"
              className="flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 font-bold text-white hover:bg-slate-800 transition-colors"
            >
              <Tv className="h-4 w-4 text-amber-400" />
              <span className="hidden sm:inline">Siaran Resmi</span>
            </Link>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="px-4 pb-2.5 md:hidden">
          <form
            action="/cari"
            method="GET"
            className="flex items-center rounded-full border border-slate-300 bg-slate-50 px-3 py-1.5 focus-within:border-red-600 focus-within:bg-white"
          >
            <Search className="h-4 w-4 text-slate-400 shrink-0" />
            <input
              type="search"
              name="q"
              placeholder="Cari berita olahraga, tim, atau atlet..."
              className="w-full bg-transparent px-2 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-red-600 px-3 py-1 text-[11px] font-bold text-white"
            >
              Cari
            </button>
          </form>
        </div>
      </div>

      {/* Red Channel Navigation Bar (Full Width, ala Bola.com) */}
      <nav className="bg-red-600 text-white w-full">
        <div className="flex w-full items-center gap-1 overflow-x-auto px-4 py-1.5 sm:px-6 text-xs sm:text-sm font-bold">
          {SPORT_CATEGORIES.map((cat) => {
            const href =
              cat === "Semua" ? "/" : `/?kategori=${encodeURIComponent(cat)}`;
            return (
              <Link
                key={cat}
                href={href}
                className="shrink-0 rounded-md px-3 py-1.5 hover:bg-red-700 transition-colors whitespace-nowrap"
              >
                {cat}
              </Link>
            );
          })}
          <Link
            href="/live"
            className="shrink-0 rounded-md px-3 py-1.5 hover:bg-red-700 transition-colors whitespace-nowrap"
          >
            Jadwal &amp; Skor
          </Link>
          <Link
            href="/klasemen"
            className="shrink-0 rounded-md px-3 py-1.5 hover:bg-red-700 transition-colors whitespace-nowrap sm:hidden"
          >
            Klasemen
          </Link>
        </div>
      </nav>
    </header>
  );
}
