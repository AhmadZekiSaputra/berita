"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";

export function ViewCounter() {
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/track")
      .then((res) => res.json())
      .then((data: { totalViews?: number }) => {
        if (typeof data.totalViews === "number") {
          setViews(data.totalViews);
        }
      })
      .catch(() => {});
  }, []);

  if (views === null) return null;

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-[#111827] px-3 py-1 text-xs font-medium text-slate-300">
      <Eye className="h-3.5 w-3.5 text-emerald-400" />
      <span>{views.toLocaleString("id-ID")} Views</span>
    </span>
  );
}
