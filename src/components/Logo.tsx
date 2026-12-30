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
          <circle
            cx="18"
            cy="18"
            r="13"
            stroke="#ffffff"
            strokeWidth="2.2"
            fill="#991b1b"
          />
          <polygon
            points="18,10 24,14.5 21.8,21.5 14.2,21.5 12,14.5"
            fill="#ffffff"
          />
          <path
            d="M18 5V10M24 14.5L29.5 12.5M21.8 21.5L25.5 27.5M14.2 21.5L10.5 27.5M12 14.5L6.5 12.5"
            stroke="#fecaca"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="29" cy="7" r="3.5" fill="#fbbf24" stroke="#ffffff" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="leading-none">
        <div className="flex items-baseline gap-0.5">
          <span className="text-xl font-black tracking-tight text-slate-900">
            Gol
          </span>
          <span className="text-xl font-black tracking-tight text-red-600">
            Feed
          </span>
          <span className="ml-1 rounded bg-red-600 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-white">
            SPORT
          </span>
        </div>
        {showTagline && (
          <span className="hidden sm:block mt-0.5 text-[10px] font-semibold tracking-wider text-slate-500">
            {SITE_CONFIG.name.toUpperCase()} • SEMUA OLAHRAGA &amp; LIVE SCORE
          </span>
        )}
      </div>
    </div>
  );
}
