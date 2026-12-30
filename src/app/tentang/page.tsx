import { SITE_CONFIG } from "@/lib/site-config";

export const metadata = {
  title: "Tentang Kami",
};

export default function TentangPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-5">
        <h1 className="text-3xl font-extrabold text-slate-900">
          Tentang {SITE_CONFIG.name}
        </h1>
        <p className="text-slate-700 leading-relaxed">
          <strong>{SITE_CONFIG.name}</strong> adalah portal berita olahraga digital
          yang menyajikan informasi terkini seputar Sepakbola, Bulutangkis, MotoGP,
          Basket, serta ragam cabang olahraga nasional dan internasional.
        </p>
        <p className="text-slate-700 leading-relaxed">
          Selain berita olahraga yang diperbarui secara real-time, kami juga
          menyediakan Live Match Center berisi skor langsung, statistik
          pertandingan, klasemen liga, serta panduan tautan menuju platform
          pemegang hak siar resmi di Indonesia.
        </p>
      </div>
    </div>
  );
}
