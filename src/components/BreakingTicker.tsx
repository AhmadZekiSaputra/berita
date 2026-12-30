"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Zap } from "lucide-react";

interface BreakingItem {
  slug: string;
  title: string;
  category: string;
}

export function BreakingTicker({ items }: { items: BreakingItem[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (items.length <= 1) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 4500);
    return () => clearInterval(id);
  }, [items.length]);

  if (items.length === 0) return null;
  const current = items[index];

  return (
    <div className="flex items-center gap-3 overflow-hidden rounded-xl border border-slate-200 bg-white px-3.5 py-2 shadow-xs">
      <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-slate-900 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
        <Zap className="h-3 w-3" /> Terhangat
      </span>
      <Link
        href={`/berita/${current.slug}`}
        className="truncate text-xs sm:text-sm font-semibold text-slate-800 hover:text-red-600 transition-colors"
      >
        <span className="mr-1.5 text-red-600 font-bold">[{current.category}]</span>
        {current.title}
      </Link>
      <div className="ml-auto hidden sm:flex items-center gap-1 shrink-0">
        {items.slice(0, 5).map((item, i) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Berita ${i + 1}`}
            className={`h-1.5 rounded-full transition-all cursor-pointer ${
              i === index ? "w-4 bg-red-600" : "w-1.5 bg-slate-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
