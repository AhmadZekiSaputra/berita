import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";
import { ViewCounter } from "@/components/ViewCounter";

export function Footer() {
  return (
    <footer className="mt-16 w-full bg-[#0b132b] text-slate-300 border-t-4 border-red-600">
      <div className="w-full px-4 py-10 sm:px-8 lg:px-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <Link href="/" className="inline-block">
              <div className="flex items-baseline leading-none">
                <span className="text-2xl font-black tracking-tight text-white">
                  SISI
                </span>
                <span className="text-2xl font-black tracking-tight text-red-500">
                  LAPANGAN
                </span>
                <span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-amber-400" />
              </div>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
              {SITE_CONFIG.description}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
              Jelajahi
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Berita Olahraga Dunia
                </Link>
              </li>
              <li>
                <Link href="/live" className="hover:text-white transition-colors">
                  Skor Langsung &amp; Jadwal
                </Link>
              </li>
              <li>
                <Link href="/klasemen" className="hover:text-white transition-colors">
                  Klasemen Liga Dunia
                </Link>
              </li>
              <li>
                <Link href="/cari" className="hover:text-white transition-colors">
                  Pencarian Berita
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
              Informasi &amp; Kebijakan
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/tentang" className="hover:text-white transition-colors">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="hover:text-white transition-colors">
                  Kontak Redaksi
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-white transition-colors">
                  Disclaimer &amp; Hak Siar
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; 2026 {SITE_CONFIG.name}. Seluruh hak cipta dilindungi.</p>
          <div className="flex flex-wrap items-center gap-4">
            <ViewCounter />
            <p>Hanya menautkan siaran resmi pemegang hak siar &amp; embed legal.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
