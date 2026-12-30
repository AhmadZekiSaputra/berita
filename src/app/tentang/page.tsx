import { SITE_CONFIG } from "@/lib/site-config";

export const metadata = {
  title: "Tentang Kami",
};

export default function TentangPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 space-y-5">
      <h1 className="text-3xl font-extrabold text-white">
        Tentang {SITE_CONFIG.name}
      </h1>
      <p className="text-slate-300 leading-relaxed">
        <strong>{SITE_CONFIG.name}</strong> adalah portal berita sepak bola digital
        yang menyajikan informasi terkini seputar Liga Inggris, Liga Champions, Liga 1
        Indonesia, Timnas Indonesia, serta bursa transfer pemain.
      </p>
      <p className="text-slate-300 leading-relaxed">
        Selain berita olahraga yang diperbarui secara berkala, kami juga menyediakan
        Live Match Center berisi skor langsung, statistik pertandingan, susunan pemain,
        klasemen liga, serta panduan tautan menuju platform pemegang hak siar resmi
        di Indonesia.
      </p>
    </div>
  );
}
