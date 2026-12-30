import { Mail, MessageSquare } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata = {
  title: "Kontak Redaksi",
};

export default function KontakPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 space-y-6">
      <h1 className="text-3xl font-extrabold text-white">Kontak Redaksi</h1>
      <p className="text-slate-300 leading-relaxed">
        Untuk pertanyaan, kerja sama iklan, koreksi berita, atau permintaan penghapusan
        tautan/konten (DMCA), silakan hubungi kami melalui kontak resmi berikut:
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-[#131b29] p-5">
          <Mail className="h-5 w-5 text-emerald-400 mb-2" />
          <h2 className="font-bold text-white">Email Redaksi &amp; Bisnis</h2>
          <p className="mt-1 text-sm text-emerald-400">{SITE_CONFIG.email}</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-[#131b29] p-5">
          <MessageSquare className="h-5 w-5 text-emerald-400 mb-2" />
          <h2 className="font-bold text-white">Jam Operasional</h2>
          <p className="mt-1 text-sm text-slate-300">
            Senin – Minggu, 09:00 – 21:00 WIB
          </p>
        </div>
      </div>
    </div>
  );
}
