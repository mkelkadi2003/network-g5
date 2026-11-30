import { cn } from "@/utils/cn";

/* ------------------------------------------------------------------ */
/* AL-BASSAM SCHOOLS — brand artwork                                  */
/* The emblem is drawn as inline SVG so it stays crisp at every size,  */
/* prints perfectly on the certificate and needs no extra downloads.   */
/* ------------------------------------------------------------------ */

const NAVY = "#1B1B53";
const NAVY_DEEP = "#14143A";
const GOLD = "#E8C583";
const CREAM = "#FDF3D9";
const ORANGE = "#F5A93F";
const RED = "#C62828";

export function BassamMark({
  size = 64,
  className,
  flat = false,
}: {
  size?: number;
  className?: string;
  /** flat = single-colour navy version for small sizes / favicons */
  flat?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label="Al-Bassam Schools logo"
    >
      <defs>
        <linearGradient id="bsm-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={CREAM} />
          <stop offset="55%" stopColor={GOLD} />
          <stop offset="100%" stopColor="#C79A4F" />
        </linearGradient>
        <linearGradient id="bsm-orange" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFD9A0" />
          <stop offset="45%" stopColor={ORANGE} />
          <stop offset="100%" stopColor="#D97F17" />
        </linearGradient>
        <radialGradient id="bsm-ball" cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#5B5BA8" />
          <stop offset="55%" stopColor="#2C2C6E" />
          <stop offset="100%" stopColor={NAVY_DEEP} />
        </radialGradient>
      </defs>

      {/* outer ring */}
      <circle cx="60" cy="60" r="53" fill="none" stroke={flat ? NAVY : NAVY} strokeWidth="6.5" />
      <circle
        cx="60"
        cy="60"
        r="46.5"
        fill="none"
        stroke={NAVY}
        strokeWidth="1.6"
        opacity="0.5"
        strokeDasharray="180 40"
        transform="rotate(-35 60 60)"
      />

      {/* open book */}
      <path
        d="M60 40C49 31 35 29 25 33V73C35 69 49 71 60 81Z"
        fill="url(#bsm-gold)"
        stroke={NAVY}
        strokeWidth="1.4"
      />
      <path
        d="M60 40C71 31 85 29 95 33V73C85 69 71 71 60 81Z"
        fill="url(#bsm-gold)"
        stroke={NAVY}
        strokeWidth="1.4"
      />
      {/* top cream pages */}
      <path d="M60 41C51 33.5 38 31 28.5 34.5C38.5 37.5 50.5 40.5 60 47.5Z" fill={CREAM} />
      <path d="M60 41C69 33.5 82 31 91.5 34.5C82.5 37.5 70 40.5 60 47.5Z" fill={CREAM} />
      <path d="M60 47.5V81" stroke={NAVY} strokeWidth="1.6" strokeLinecap="round" opacity="0.9" />

      {/* pencil (diagonal, bottom-left to top) */}
      <g transform="rotate(-33 58 62)">
        <rect x="53.5" y="28" width="9" height="60" rx="1.5" fill="url(#bsm-orange)" stroke={NAVY} strokeWidth="1.1" />
        <rect x="55.6" y="30" width="2.2" height="54" rx="1" fill="#FFFFFF" opacity="0.55" />
        <rect x="53.5" y="36" width="9" height="3.2" fill="#F4F4F4" stroke={NAVY} strokeWidth="0.9" />
        <rect x="53.5" y="22.5" width="9" height="6.5" rx="2" fill={RED} stroke={NAVY} strokeWidth="0.9" />
        <path d="M53.5 88H62.5L58 99Z" fill={CREAM} stroke={NAVY} strokeWidth="1.1" />
        <path d="M56.2 94.5H59.8L58 99Z" fill={NAVY} />
      </g>

      {/* globe / student head */}
      <circle cx="86" cy="49" r="12.5" fill="url(#bsm-ball)" stroke={NAVY} strokeWidth="1.2" />
      <ellipse cx="86" cy="49" rx="12.5" ry="12.5" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.25" />
      <ellipse
        cx="86"
        cy="49"
        rx="15.5"
        ry="5"
        fill="none"
        stroke={RED}
        strokeWidth="2"
        transform="rotate(-24 86 49)"
      />
      <circle cx="82" cy="44" r="2.6" fill="#FFFFFF" opacity="0.55" />
      <g stroke={RED} strokeWidth="1.6" strokeLinecap="round">
        <path d="M103 45.5l4.5-1.5" />
        <path d="M102.5 50l4.8 1.5" />
      </g>

      {/* calligraphic swoosh */}
      <path
        d="M30 93c18 12 44 10 60-11"
        fill="none"
        stroke={NAVY}
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      <path
        d="M84 84c4-4 8-7 12-8"
        fill="none"
        stroke={NAVY}
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.75"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Full lock-up: emblem + English + Arabic wordmark                    */
/* ------------------------------------------------------------------ */

export function BassamLogo({
  variant = "dark",
  size = 56,
  showArabic = true,
  showTagline = false,
  className,
  stacked = false,
}: {
  /** dark = navy text for light backgrounds · light = white text for dark backgrounds */
  variant?: "dark" | "light";
  size?: number;
  showArabic?: boolean;
  showTagline?: boolean;
  className?: string;
  stacked?: boolean;
}) {
  const nameColor = variant === "dark" ? "text-[#1B1B53]" : "text-white";
  const arabicColor = variant === "dark" ? "text-[#1B1B53]/80" : "text-[#E8C583]";
  const subColor = variant === "dark" ? "text-[#1B1B53]/60" : "text-indigo-200";

  return (
    <div
      className={cn(
        "flex items-center gap-3",
        stacked && "flex-col gap-2 text-center",
        className,
      )}
    >
      <BassamMark size={size} />
      <div className="min-w-0 leading-tight">
        <p
          className={cn(
            "whitespace-nowrap font-black leading-none tracking-tight",
            nameColor,
          )}
          style={{ fontSize: Math.max(16, size * 0.42) }}
        >
          <span className="italic">Al-Bassam</span>{" "}
          <span className="font-semibold italic" style={{ opacity: 0.92 }}>
            schools
          </span>
        </p>
        {showArabic && (
          <p
            className={cn("font-arabic mt-0.5 font-bold", arabicColor)}
            style={{ fontSize: Math.max(14, size * 0.32) }}
            dir="rtl"
          >
            مدارس البسام
          </p>
        )}
        {showTagline && (
          <p
            className={cn("mt-0.5 font-bold uppercase tracking-[0.18em]", subColor)}
            style={{ fontSize: Math.max(11, size * 0.17) }}
          >
            ICT · Internet Rescue HQ
          </p>
        )}
      </div>
    </div>
  );
}

export function BassamCredit({ variant = "light" }: { variant?: "light" | "dark" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-[14px] font-bold",
        variant === "light" ? "text-indigo-200" : "text-slate-500",
      )}
    >
      <BassamMark size={26} />
      <span>
        An educational game by <strong>Al-Bassam Schools</strong>
      </span>
    </span>
  );
}
