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
          {/* SuduTribun ST Monogram */}
          <rect x="4" y="4" width="28" height="28" rx="7" fill="#991b1b" />
          <path
            d="M17.2 12.6C16.4 11.4 15 10.7 13.3 10.7C10.9 10.7 9.3 11.9 9.3 13.8C9.3 15.8 11 16.7 13.2 17.2C15.1 17.6 15.8 18.1 15.8 19.1C15.8 20.1 14.8 20.8 13.3 20.8C11.9 20.8 10.8 20.2 10.1 19.1L8 20.8C9 22.5 10.9 23.4 13.3 23.4C16.2 23.4 18.3 21.8 18.3 19C18.3 16.8 16.8 15.6 14.2 15C12.5 14.6 11.8 14.2 11.8 13.4C11.8 12.6 12.6 12.1 13.6 12.1C14.7 12.1 15.5 12.6 16 13.4L17.2 12.6Z"
            fill="#ffffff"
          />
          <path
            d="M19.5 10.8H29V13.4H25.7V23.2H22.8V13.4H19.5V10.8Z"
            fill="#fbbf24"
          />
        </svg>
      </div>

      <div className="leading-none">
        <div className="flex items-baseline gap-0.5">
          <span className="text-xl font-black tracking-tight text-slate-900">
            Sudu
          </span>
          <span className="text-xl font-black tracking-tight text-red-600">
            Tribun
          </span>
          <span className="ml-1 rounded bg-red-600 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-white">
            SPORT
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
