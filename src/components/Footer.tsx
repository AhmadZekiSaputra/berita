import Link from "next/link";
import { SITE_CONFIG, SPORT_CATEGORIES } from "@/lib/site-config";
import { Logo } from "@/components/Logo";
import { ViewCounter } from "@/components/ViewCounter";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white text-slate-600 w-full">
      <div className="w-full px-4 py-10 sm:px-8 lg:px-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo size="sm" />
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
              {SITE_CONFIG.description}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              Kanal Olahraga
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {SPORT_CATEGORIES.map((cat) => (
                <li key={cat}>
                  <Link
                    href={cat === "Semua" ? "/" : `/?kategori=${encodeURIComponent(cat)}`}
                    className="hover:text-red-600 transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              Informasi &amp; Kebijakan
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/tentang" className="hover:text-red-600 transition-colors">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="hover:text-red-600 transition-colors">
                  Kontak Redaksi
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-red-600 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-red-600 transition-colors">
                  Disclaimer &amp; Hak Siar
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; 2026 {SITE_CONFIG.name}. Seluruh hak cipta dilindungi.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <ViewCounter />
            <p>
              Hanya menautkan siaran resmi pemegang hak siar &amp; embed legal.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
