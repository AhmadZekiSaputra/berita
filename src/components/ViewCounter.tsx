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
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-slate-100">
      <Eye className="h-3.5 w-3.5 text-amber-400" />
      <span>{views.toLocaleString("id-ID")} Views</span>
    </span>
  );
}
