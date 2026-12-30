import { SITE_CONFIG } from "@/lib/site-config";

export const metadata = {
  title: "Disclaimer & Hak Siar",
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-5 text-slate-700 leading-relaxed">
        <h1 className="text-3xl font-extrabold text-slate-900">
          Disclaimer &amp; Kebijakan Hak Siar
        </h1>
        <p>
          Seluruh informasi berita, jadwal pertandingan, skor langsung, dan
          statistik di <strong>{SITE_CONFIG.name}</strong> disajikan untuk tujuan
          informasi dan hiburan olahraga semata.
        </p>
        <h2 className="text-xl font-bold text-slate-900 pt-2">
          Kebijakan Streaming &amp; Hak Cipta
        </h2>
        <p>
          {SITE_CONFIG.name}{" "}
          <strong>tidak menghosting, menyimpan, atau menyiarkan ulang</strong>{" "}
          aliran video pertandingan olahraga secara ilegal. Seluruh video yang
          disematkan berasal dari pemutar resmi pihak ketiga (seperti YouTube
          resmi yang mengizinkan embed), dan tombol siaran langsung mengarahkan
          pengguna ke platform pemegang hak siar resmi yang berlisensi di
          Indonesia.
        </p>
        <h2 className="text-xl font-bold text-slate-900 pt-2">
          Agregasi Berita
        </h2>
        <p>
          Ringkasan berita dari sumber eksternal selalu menyertakan atribusi dan
          tautan menuju situs penerbit aslinya. Jika Anda adalah pemilik hak cipta
          dan ingin mengajukan koreksi atau penghapusan konten, silakan hubungi
          kami melalui halaman Kontak.
        </p>
      </div>
    </div>
  );
}
