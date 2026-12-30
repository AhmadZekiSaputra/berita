import { ShoppingBag, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function AffiliateGear() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <ShoppingBag className="h-4 w-4 text-red-600" />
          <h3 className="text-sm font-extrabold text-slate-900">
            Perlengkapan Olahraga Pilihan
          </h3>
        </div>
        <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800">
          Promo
        </span>
      </div>

      <div className="space-y-2.5">
        {SITE_CONFIG.affiliateGear.map((item) => (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="block rounded-xl border border-slate-200 bg-slate-50 p-3 hover:border-red-400 hover:bg-white transition-colors"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-xs font-bold text-slate-800 leading-snug">
                {item.title}
              </p>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-xs font-extrabold text-red-600">
                {item.price}
              </span>
              <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                {item.tag} · {item.marketplace}
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
