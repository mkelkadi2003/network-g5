import type { ReactNode } from "react";

/* ------------------------------------------------------------------ */
/* Cute data-packet characters + avatars                              */
/* ------------------------------------------------------------------ */

export const AVATARS: { id: string; label: string; color: string }[] = [
  { id: "pixel", label: "Pixel", color: "#5b8cff" },
  { id: "nova", label: "Nova", color: "#a855f7" },
  { id: "byte", label: "Byte", color: "#22d3ee" },
  { id: "sparky", label: "Sparky", color: "#f59e0b" },
  { id: "ziggy", label: "Ziggy", color: "#34d399" },
  { id: "cosmo", label: "Cosmo", color: "#ec4899" },
  { id: "luma", label: "Luma", color: "#818cf8" },
  { id: "turbo", label: "Turbo", color: "#ef4444" },
  { id: "rover", label: "Rover", color: "#14b8a6" },
  { id: "echo", label: "Echo", color: "#6366f1" },
];

export function PacketFace({
  color = "#5b8cff",
  mood = "happy",
  size = 96,
}: {
  color?: string;
  mood?: "happy" | "sad" | "wow" | "cool";
  size?: number;
}) {
  const mouth =
    mood === "sad"
      ? "M 26 58 Q 34 50 42 58"
      : mood === "wow"
        ? "M 30 58 Q 34 52 38 58 Q 34 64 30 58"
        : mood === "cool"
          ? "M 26 54 Q 34 64 42 54"
          : "M 26 54 Q 34 64 42 54";
  return (
    <svg width={size} height={size} viewBox="0 0 68 74" aria-hidden="true">
      <defs>
        <linearGradient id={`pg-${color.replace("#", "")}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.75" />
          <stop offset="55%" stopColor={color} />
          <stop offset="100%" stopColor={color} />
        </linearGradient>
      </defs>
      <rect
        x="6"
        y="8"
        width="56"
        height="58"
        rx="14"
        fill={`url(#pg-${color.replace("#", "")})`}
        stroke="#ffffff"
        strokeWidth="3"
      />
      <rect x="6" y="8" width="56" height="12" rx="6" fill="#fff" opacity="0.35" />
      <circle cx="25" cy="38" r="4.6" fill="#0b1a3a" />
      <circle cx="43" cy="38" r="4.6" fill="#0b1a3a" />
      <circle cx="26.5" cy="36.5" r="1.6" fill="#fff" />
      <circle cx="44.5" cy="36.5" r="1.6" fill="#fff" />
      <path d={mouth} stroke="#0b1a3a" strokeWidth="3" fill="none" strokeLinecap="round" />
      <rect x="26" y="20" width="16" height="5" rx="2.5" fill="#0b1a3a" opacity="0.5" />
    </svg>
  );
}

export function Avatar({
  id,
  size = 64,
  ring = true,
}: {
  id: string;
  size?: number;
  ring?: boolean;
}) {
  const found = AVATARS.find((a) => a.id === id) ?? AVATARS[0];
  return (
    <div
      className={ring ? "rounded-2xl bg-white/15 p-1.5 shadow-inner" : ""}
      style={{ width: size + 12, height: size + 12 }}
    >
      <PacketFace color={found.color} size={size} mood="cool" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Animated network background                                         */
/* ------------------------------------------------------------------ */

export function NetworkBackground({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const nodes = [
    [8, 22], [20, 62], [32, 18], [44, 74], [55, 30], [68, 62], [80, 24], [90, 70], [14, 88],
    [62, 10], [75, 46], [96, 40],
  ];
  const stroke = variant === "dark" ? "#ffffff" : "#5b8cff";
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {nodes.slice(0, -1).map((n, i) => {
          const m = nodes[(i * 3 + 2) % nodes.length];
          return (
            <line
              key={i}
              x1={n[0]}
              y1={n[1]}
              x2={m[0]}
              y2={m[1]}
              stroke={stroke}
              strokeWidth="0.15"
              strokeOpacity="0.35"
            >
              <animate
                attributeName="stroke-opacity"
                values="0.08;0.45;0.08"
                dur={`${4 + (i % 5)}s`}
                repeatCount="indefinite"
              />
            </line>
          );
        })}
        {nodes.map((n, i) => (
          <circle key={i} cx={n[0]} cy={n[1]} r="0.5" fill={stroke} opacity="0.7">
            <animate
              attributeName="r"
              values="0.3;0.85;0.3"
              dur={`${3 + (i % 4)}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Scene illustrations                                                 */
/* ------------------------------------------------------------------ */

function Frame({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 240 150" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#eef4ff" />
          <stop offset="100%" stopColor="#dce7ff" />
        </linearGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c7d6f5" />
          <stop offset="100%" stopColor="#e7efff" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="240" height="150" rx="14" fill="url(#sky)" />
      <rect x="0" y="112" width="240" height="38" rx="12" fill="url(#floor)" />
      {children}
    </svg>
  );
}

export function LabScene() {
  return (
    <Frame>
      {/* desks */}
      <rect x="18" y="96" width="66" height="8" rx="3" fill="#8fa8d8" />
      <rect x="104" y="96" width="66" height="8" rx="3" fill="#8fa8d8" />
      <rect x="52" y="76" width="46" height="7" rx="3" fill="#9fb6e2" />
      {/* monitors */}
      {[26, 52, 78, 112, 138, 164].map((x, i) => (
        <g key={i}>
          <rect x={x} y="72" width="20" height="15" rx="2.5" fill="#2b3d68" />
          <rect x={x + 2} y="74" width="16" height="11" rx="1.5" fill="#7dd3fc">
            <animate
              attributeName="opacity"
              values="0.7;1;0.7"
              dur={`${2 + i * 0.4}s`}
              repeatCount="indefinite"
            />
          </rect>
          <rect x={x + 7} y="87" width="6" height="5" fill="#64748b" />
        </g>
      ))}
      {/* teacher desk pc */}
      <rect x="56" y="56" width="16" height="12" rx="2" fill="#2b3d68" />
      <rect x="58" y="58" width="12" height="8" rx="1" fill="#a5b4fc" />
      {/* LAN cables to a switch box */}
      <path d="M36 104 Q 60 132 120 132" stroke="#38bdf8" strokeWidth="2" fill="none" />
      <path d="M88 104 Q 100 128 120 132" stroke="#38bdf8" strokeWidth="2" fill="none" />
      <path d="M150 104 Q 140 126 124 132" stroke="#38bdf8" strokeWidth="2" fill="none" />
      <rect x="108" y="124" width="30" height="16" rx="4" fill="#0ea5e9" stroke="#fff" strokeWidth="2" />
      <text x="123" y="136" textAnchor="middle" fontSize="8" fill="#fff" fontWeight="700">
        LAN
      </text>
      <text x="120" y="24" textAnchor="middle" fontSize="11" fill="#334e8c" fontWeight="800">
        School Computer Lab
      </text>
      <text x="120" y="38" textAnchor="middle" fontSize="8" fill="#5b7ec0">
        One building · one network
      </text>
    </Frame>
  );
}

export function WorldScene() {
  const pins = [
    [70, 60], [150, 52], [108, 78], [58, 96], [180, 92], [126, 40],
  ];
  return (
    <Frame>
      <g>
        <circle cx="120" cy="72" r="52" fill="#3b82f6" opacity="0.15" />
        <circle cx="120" cy="72" r="40" fill="#60a5fa" opacity="0.55" />
        <path
          d="M96 44 Q 110 34 126 44 Q 140 52 132 64 Q 122 74 110 70 Q 96 66 92 56 Z"
          fill="#22c55e"
        />
        <path d="M132 82 Q 146 76 152 88 Q 154 100 142 102 Q 130 100 128 90 Z" fill="#22c55e" />
        <path d="M98 84 Q 110 80 112 92 Q 108 102 98 100 Q 90 94 94 88 Z" fill="#16a34a" />
        {pins.map((p, i) => (
          <g key={i}>
            <path
              d={`M${pins[i][0]} ${pins[i][1]} Q ${(pins[i][0] + pins[(i + 1) % pins.length][0]) / 2} ${Math.min(pins[i][1], pins[(i + 1) % pins.length][1]) - 22} ${pins[(i + 1) % pins.length][0]} ${pins[(i + 1) % pins.length][1]}`}
              stroke="#38bdf8"
              strokeWidth="1.6"
              fill="none"
              strokeDasharray="4 3"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="14"
                to="0"
                dur="1.4s"
                repeatCount="indefinite"
              />
            </path>
            <circle cx={p[0]} cy={p[1]} r="4" fill="#f59e0b" stroke="#fff" strokeWidth="1.5">
              <animate
                attributeName="r"
                values="3.4;5.2;3.4"
                dur={`${2 + i * 0.3}s`}
                repeatCount="indefinite"
              />
            </circle>
          </g>
        ))}
      </g>
      <text x="120" y="20" textAnchor="middle" fontSize="11" fill="#334e8c" fontWeight="800">
        Cities &amp; Countries
      </text>
      <text x="120" y="32" textAnchor="middle" fontSize="8" fill="#5b7ec0">
        Big distances · one big network
      </text>
      <text x="120" y="142" textAnchor="middle" fontSize="9" fill="#2563eb" fontWeight="800">
        WAN — Wide Area Network
      </text>
    </Frame>
  );
}

/* Network devices -------------------------------------------------- */

export function DeviceArt({ kind, size = 110 }: { kind: string; size?: number }) {
  const common = { width: size, height: size, viewBox: "0 0 100 100", "aria-hidden": true as const };
  if (kind === "sender" || kind === "receiver")
    return (
      <svg {...common}>
        <rect x="22" y="34" width="56" height="38" rx="5" fill="#312e81" />
        <rect x="27" y="39" width="46" height="28" rx="3" fill="#93c5fd">
          {kind === "sender" ? (
            <text x="50" y="57" textAnchor="middle" fontSize="9" fill="#1e3a8a" fontWeight="700">
              typing…
            </text>
          ) : (
            <text x="50" y="57" textAnchor="middle" fontSize="9" fill="#1e3a8a" fontWeight="700">
              ✓ got it
            </text>
          )}
        </rect>
        <rect x="44" y="72" width="12" height="8" fill="#475569" />
        <rect x="34" y="80" width="32" height="5" rx="2.5" fill="#64748b" />
        <text x="50" y="26" textAnchor="middle" fontSize="10" fill="#312e81" fontWeight="800">
          {kind === "sender" ? "SENDER" : "RECEIVER"}
        </text>
        <text x="50" y="96" textAnchor="middle" fontSize="7" fill="#64748b">
          {kind === "sender" ? "makes the message" : "puts packets together"}
        </text>
      </svg>
    );
  if (kind === "packet")
    return (
      <svg {...common}>
        <rect x="24" y="26" width="52" height="46" rx="12" fill="#22d3ee" stroke="#fff" strokeWidth="3" />
        <text x="50" y="46" textAnchor="middle" fontSize="11" fill="#0e7490" fontWeight="800">
          DATA
        </text>
        <text x="50" y="60" textAnchor="middle" fontSize="11" fill="#0e7490" fontWeight="800">
          PACKET
        </text>
        <text x="50" y="20" textAnchor="middle" fontSize="9" fill="#0e7490" fontWeight="700">
          small piece of info
        </text>
      </svg>
    );
  if (kind === "switch")
    return (
      <svg {...common}>
        <rect x="14" y="40" width="72" height="30" rx="8" fill="#2563eb" />
        {[24, 38, 52, 66].map((x) => (
          <rect key={x} x={x} y="46" width="8" height="8" rx="2" fill="#bfdbfe">
            <animate
              attributeName="opacity"
              values="0.4;1;0.4"
              dur={`${1.2 + x / 60}s`}
              repeatCount="indefinite"
            />
          </rect>
        ))}
        <text x="50" y="26" textAnchor="middle" fontSize="10" fill="#1d4ed8" fontWeight="800">
          SWITCH
        </text>
        <text x="50" y="86" textAnchor="middle" fontSize="7" fill="#64748b">
          joins devices in one local network
        </text>
      </svg>
    );
  if (kind === "router")
    return (
      <svg {...common}>
        <rect x="24" y="48" width="52" height="22" rx="7" fill="#7c3aed" />
        <rect x="32" y="54" width="36" height="4" rx="2" fill="#ddd6fe" />
        {[38, 62].map((x) => (
          <g key={x}>
            <path d={`M${x} 48 L ${x - 12} 30`} stroke="#a78bfa" strokeWidth="2.5" fill="none" />
            <path d={`M${x} 48 L ${x + 12} 30`} stroke="#a78bfa" strokeWidth="2.5" fill="none" />
          </g>
        ))}
        <circle cx="50" cy="26" r="3" fill="#7c3aed">
          <animate attributeName="opacity" values="1;0.2;1" dur="1.6s" repeatCount="indefinite" />
        </circle>
        <text x="50" y="20" textAnchor="middle" fontSize="10" fill="#6d28d9" fontWeight="800">
          ROUTER
        </text>
        <text x="50" y="86" textAnchor="middle" fontSize="7" fill="#64748b">
          sends data between different networks
        </text>
      </svg>
    );
  return (
    <svg {...common}>
      <path
        d="M26 58 a24 20 0 0 1 48 0 z"
        fill="#38bdf8"
        stroke="#fff"
        strokeWidth="2"
        opacity="0.95"
      />
      <circle cx="38" cy="44" r="3" fill="#fff" />
      <circle cx="52" cy="40" r="3" fill="#fff" />
      <circle cx="64" cy="46" r="3" fill="#fff" />
      <text x="50" y="72" textAnchor="middle" fontSize="10" fill="#0369a1" fontWeight="800">
        INTERNET
      </text>
      <text x="50" y="84" textAnchor="middle" fontSize="7" fill="#64748b">
        joins networks around the world
      </text>
    </svg>
  );
}
