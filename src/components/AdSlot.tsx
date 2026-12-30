import { SITE_CONFIG } from "@/lib/site-config";

interface AdSlotProps {
  slotName: string;
  format?: "horizontal" | "rectangle";
}

export function AdSlot({ slotName, format = "horizontal" }: AdSlotProps) {
  const heightClass = format === "rectangle" ? "min-h-[250px]" : "min-h-[96px]";

  if (SITE_CONFIG.adsenseClient) {
    return (
      <div
        className={`w-full overflow-hidden rounded-xl border border-slate-800 bg-[#111827] flex items-center justify-center ${heightClass}`}
      >
        <ins
          className="adsbygoogle block w-full"
          data-ad-client={SITE_CONFIG.adsenseClient}
          data-ad-slot={slotName}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    );
  }

  // Sembunyikan placeholder di production agar tampilan bersih saat belum ada AdSense
  if (process.env.NODE_ENV === "production") {
    return null;
  }

  return (
    <div
      className={`w-full rounded-xl border border-dashed border-slate-700/80 bg-[#111827]/60 px-4 py-4 flex flex-col items-center justify-center text-center ${heightClass}`}
    >
      <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">
        Ruang Iklan / Google AdSense ({slotName})
      </span>
      <p className="mt-1 text-xs text-slate-400">
        Pasang <code className="text-emerald-400">NEXT_PUBLIC_ADSENSE_CLIENT</code> di
        environment variable saat akun AdSense aktif.
      </p>
    </div>
  );
}
