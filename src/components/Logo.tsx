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
          {/* Arena Shield + Dynamic Flame/Bolt */}
          <path
            d="M18 3L31 8.5V17.5C31 25.2 25.4 31.6 18 33.5C10.6 31.6 5 25.2 5 17.5V8.5L18 3Z"
            fill="#991b1b"
            stroke="#ffffff"
            strokeWidth="2.2"
          />
          <path
            d="M18 9L24.5 24H20.8L19.5 20.5H16.5L15.2 24H11.5L18 9ZM18 14.2L17.1 17.8H18.9L18 14.2Z"
            fill="#ffffff"
          />
          <circle cx="28" cy="7" r="3.5" fill="#fbbf24" stroke="#ffffff" strokeWidth="1.4" />
        </svg>
      </div>

      <div className="leading-none">
        <div className="flex items-baseline gap-0.5">
          <span className="text-xl font-black tracking-tight text-slate-900">
            Arena
          </span>
          <span className="text-xl font-black tracking-tight text-red-600">
            Skor
          </span>
          <span className="ml-1 rounded bg-red-600 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-white">
            LIVE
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
