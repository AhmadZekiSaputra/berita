import { Mail, MessageSquare } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata = {
  title: "Kontak Redaksi",
};

export default function KontakPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-6">
        <h1 className="text-3xl font-extrabold text-slate-900">
          Kontak Redaksi
        </h1>
        <p className="text-slate-700 leading-relaxed">
          Untuk pertanyaan, kerja sama iklan, koreksi berita, atau permintaan
          penghapusan tautan/konten (DMCA), silakan hubungi kami melalui kontak
          resmi berikut:
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <Mail className="h-5 w-5 text-red-600 mb-2" />
            <h2 className="font-bold text-slate-900">Email Redaksi &amp; Bisnis</h2>
            <p className="mt-1 text-sm font-semibold text-red-600">
              {SITE_CONFIG.email}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <MessageSquare className="h-5 w-5 text-red-600 mb-2" />
            <h2 className="font-bold text-slate-900">Jam Operasional</h2>
            <p className="mt-1 text-sm text-slate-600">
              Senin – Minggu, 09:00 – 21:00 WIB
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
