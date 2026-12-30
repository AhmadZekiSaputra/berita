"use client";

import { useState } from "react";

interface ArticleBodyProps {
  summary: string;
  content: string;
}

const SIZES = [
  { label: "Kecil", cls: "text-sm leading-relaxed" },
  { label: "Normal", cls: "text-base leading-relaxed" },
  { label: "Besar", cls: "text-lg leading-loose" },
];

export function ArticleBody({ summary, content }: ArticleBodyProps) {
  const [sizeIdx, setSizeIdx] = useState(1);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-end gap-1.5 text-xs">
        <span className="text-slate-500 font-medium mr-1">Ukuran Teks:</span>
        {SIZES.map((s, idx) => (
          <button
            key={s.label}
            type="button"
            onClick={() => setSizeIdx(idx)}
            className={`rounded-md border px-2 py-0.5 font-bold transition-colors cursor-pointer ${
              sizeIdx === idx
                ? "border-red-600 bg-red-600 text-white"
                : "border-slate-200 bg-slate-50 text-slate-600 hover:border-red-400"
            }`}
          >
            {idx === 0 ? "A-" : idx === 1 ? "A" : "A+"}
          </button>
        ))}
      </div>

      <div className={`space-y-4 text-slate-700 ${SIZES[sizeIdx].cls}`}>
        <p className="font-semibold text-slate-900">{summary}</p>
        {content.split("\n\n").map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
