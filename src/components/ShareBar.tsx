"use client";

import { useState } from "react";
import { Share2, Check, Copy } from "lucide-react";

export function ShareBar({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const getUrl = () =>
    typeof window !== "undefined" ? window.location.href : "";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const shareWhatsApp = () => {
    const text = encodeURIComponent(`${title} — ${getUrl()}`);
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  };

  const shareX = () => {
    const text = encodeURIComponent(title);
    const url = encodeURIComponent(getUrl());
    window.open(
      `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="flex flex-wrap items-center gap-2 border-y border-slate-200 py-3">
      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 mr-1">
        <Share2 className="h-3.5 w-3.5 text-red-600" /> Bagikan:
      </span>
      <button
        type="button"
        onClick={shareWhatsApp}
        className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 transition-colors cursor-pointer"
      >
        WhatsApp
      </button>
      <button
        type="button"
        onClick={shareX}
        className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800 transition-colors cursor-pointer"
      >
        X / Twitter
      </button>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-600" /> Tersalin!
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" /> Salin Link
          </>
        )}
      </button>
    </div>
  );
}
