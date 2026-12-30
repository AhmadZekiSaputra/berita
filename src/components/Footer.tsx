import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-800/80 bg-[#080b11] text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 font-black text-slate-950">
                GF
              </div>
              <span className="text-lg font-bold text-white">
                {SITE_CONFIG.name}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              {SITE_CONFIG.description}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Navigasi
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-emerald-400 transition-colors">
                  Beranda &amp; Berita Terkini
                </Link>
              </li>
              <li>
                <Link href="/live" className="hover:text-emerald-400 transition-colors">
                  Live Score &amp; Jadwal Bola
                </Link>
              </li>
              <li>
                <Link href="/klasemen" className="hover:text-emerald-400 transition-colors">
                  Klasemen Liga
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Informasi &amp; Kebijakan
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/tentang" className="hover:text-emerald-400 transition-colors">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="hover:text-emerald-400 transition-colors">
                  Kontak Redaksi
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-emerald-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-emerald-400 transition-colors">
                  Disclaimer &amp; Hak Siar
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; 2026 {SITE_CONFIG.name}. Seluruh hak cipta dilindungi.
          </p>
          <p>
            Catatan: Kami hanya menautkan siaran resmi pemegang hak siar dan video embed legal.
          </p>
        </div>
      </div>
    </footer>
  );
}
