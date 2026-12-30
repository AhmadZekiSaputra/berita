import { SITE_CONFIG } from "@/lib/site-config";

export const metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-5 text-slate-700 leading-relaxed">
        <h1 className="text-3xl font-extrabold text-slate-900">Privacy Policy</h1>
        <p>
          Kebijakan Privasi ini menjelaskan bagaimana{" "}
          <strong>{SITE_CONFIG.name}</strong> mengumpulkan, menggunakan, dan
          melindungi informasi pengunjung saat mengakses situs kami.
        </p>
        <h2 className="text-xl font-bold text-slate-900 pt-2">
          1. Log File &amp; Cookies
        </h2>
        <p>
          Seperti situs web pada umumnya, kami menggunakan file log standar dan
          cookies untuk menganalisis tren, mengelola situs, dan meningkatkan
          pengalaman pembaca.
        </p>
        <h2 className="text-xl font-bold text-slate-900 pt-2">
          2. Iklan Pihak Ketiga (Google AdSense)
        </h2>
        <p>
          Kami dapat bekerja sama dengan mitra periklanan pihak ketiga seperti
          Google AdSense. Google menggunakan cookie (termasuk cookie DoubleClick
          DART) untuk menayangkan iklan yang relevan berdasarkan kunjungan pengguna
          ke situs ini maupun situs lainnya di internet. Pengguna dapat
          menonaktifkan iklan yang dipersonalisasi melalui Pengaturan Iklan Google.
        </p>
        <h2 className="text-xl font-bold text-slate-900 pt-2">
          3. Tautan Eksternal &amp; Afiliasi
        </h2>
        <p>
          Situs ini memuat tautan menuju sumber berita resmi, platform streaming
          resmi, serta tautan afiliasi produk olahraga. Kami tidak bertanggung
          jawab atas kebijakan privasi situs eksternal tersebut.
        </p>
      </div>
    </div>
  );
}
