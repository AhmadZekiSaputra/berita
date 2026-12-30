import { ShoppingBag, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function AffiliateGear() {
  return (
    <section className="rounded-2xl border border-slate-800/90 bg-[#131b29] p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <ShoppingBag className="h-4 w-4 text-amber-400" />
          <h3 className="text-sm font-bold text-white">
            Perlengkapan Bola Pilihan
          </h3>
        </div>
        <span className="text-[10px] font-medium uppercase tracking-wider text-slate-500">
          Affiliate
        </span>
      </div>

      <div className="space-y-2.5">
        {SITE_CONFIG.affiliateGear.map((item) => (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="block rounded-xl border border-slate-800 bg-[#0d131f] p-3 hover:border-amber-500/40 transition-colors"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-xs font-semibold text-slate-100 leading-snug">
                {item.title}
              </p>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-500" />
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-400">
                {item.price}
              </span>
              <span className="rounded bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                {item.tag} · {item.marketplace}
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
