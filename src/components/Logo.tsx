import { SITE_CONFIG } from "@/lib/site-config";

interface LogoProps {
  showTagline?: boolean;
  size?: "sm" | "md";
}

export function Logo({ showTagline = false, size = "md" }: LogoProps) {
  const iconSize = size === "sm" ? "h-8 w-8" : "h-10 w-10";

  return (
    <div className="flex items-center gap-2.5 group">
      <div
        className={`relative flex ${iconSize} shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 via-rose-600 to-red-700 p-1.5 shadow-md shadow-red-600/20 transition-transform group-hover:scale-105`}
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          {/* Sporty diagonal LK monogram */}
          <rect x="4" y="4" width="28" height="28" rx="7" fill="#991b1b" />
          <path
            d="M9 10H13V22H18.5V25.5H9V10Z"
            fill="#ffffff"
          />
          <path
            d="M20.5 10H24.2V16.2L29 10H33.2L27.5 17.2L33.5 25.5H29L24.2 18.8V25.5H20.5V10Z"
            fill="#fbbf24"
          />
        </svg>
      </div>

      <div className="leading-none">
        <div className="flex items-baseline gap-0.5">
          <span className="text-xl font-black tracking-tight text-slate-900">
            Laga
          </span>
          <span className="text-xl font-black tracking-tight text-red-600">
            Kini
          </span>
          <span className="ml-1 rounded bg-red-600 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-white">
            WORLD
          </span>
        </div>
        {showTagline && (
          <span className="hidden sm:block mt-0.5 text-[10px] font-semibold tracking-wider text-slate-500">
            {SITE_CONFIG.name.toUpperCase()} • DUNIA OLAHRAGA &amp; LIVE SCORE
          </span>
        )}
      </div>
    </div>
  );
}
