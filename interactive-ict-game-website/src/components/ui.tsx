import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

/* ---------------- Buttons ---------------- */

type BtnProps = {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "success" | "danger" | "soft" | "dark";
  size?: "md" | "lg" | "xl";
  disabled?: boolean;
  full?: boolean;
  className?: string;
  type?: "button" | "submit";
};

export function Btn({
  children,
  onClick,
  variant = "primary",
  size = "lg",
  disabled,
  full,
  className,
  type = "button",
}: BtnProps) {
  const variants: Record<string, string> = {
    primary:
      "bg-gradient-to-b from-indigo-500 to-indigo-700 text-white shadow-lg shadow-indigo-300/60 border-white/40",
    success:
      "bg-gradient-to-b from-emerald-400 to-emerald-600 text-white shadow-lg shadow-emerald-300/60 border-white/40",
    danger:
      "bg-gradient-to-b from-rose-400 to-rose-600 text-white shadow-lg shadow-rose-300/60 border-white/40",
    soft: "bg-white text-indigo-700 border-indigo-200 shadow-md shadow-indigo-100",
    dark: "bg-[#0f2557] text-white border-white/30 shadow-lg shadow-black/20",
    ghost: "bg-white/10 text-white border-white/40 backdrop-blur",
  };
  const sizes: Record<string, string> = {
    md: "px-5 py-2.5 text-[16px] rounded-xl",
    lg: "px-7 py-3.5 text-[19px] rounded-2xl",
    xl: "px-9 py-5 text-[22px] rounded-3xl",
  };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "border-2 font-extrabold tracking-wide transition-all duration-150 active:translate-y-[2px]",
        "hover:brightness-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300",
        "disabled:cursor-not-allowed disabled:opacity-45 disabled:active:translate-y-0",
        variants[variant],
        sizes[size],
        full && "w-full",
        className,
      )}
    >
      {children}
    </button>
  );
}

/* ---------------- Layout ---------------- */

export function Card({
  children,
  className,
  tone = "white",
}: {
  children: ReactNode;
  className?: string;
  tone?: "white" | "tint" | "dark";
}) {
  const tones = {
    white: "bg-white border-indigo-100",
    tint: "bg-indigo-50/70 border-indigo-200",
    dark: "bg-white/10 border-white/25 backdrop-blur-md",
  };
  return (
    <div
      className={cn(
        "rounded-3xl border-2 p-5 shadow-xl shadow-indigo-100/70 sm:p-7",
        tones[tone],
        className,
      )}
    >
      {children}
    </div>
  );
}

export function H1({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h1 className={cn("t-h1 font-black tracking-tight text-white drop-shadow", className)}>
      {children}
    </h1>
  );
}

export function H2({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        "t-h2 font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-700 via-violet-600 to-cyan-600",
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function H3({ children, className }: { children: ReactNode; className?: string }) {
  return <h3 className={cn("t-h3 font-extrabold text-indigo-900", className)}>{children}</h3>;
}

export function Body({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("t-body text-slate-700", className)}>{children}</p>;
}

/* ---------------- Numbered instructions ---------------- */

export function Steps({ items }: { items: string[] }) {
  return (
    <ol className="space-y-3">
      {items.map((s, i) => (
        <li key={i} className="flex items-start gap-3 rounded-2xl bg-indigo-50 p-3.5">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[16px] font-black text-white">
            {i + 1}
          </span>
          <span className="t-body text-slate-800">{s}</span>
        </li>
      ))}
    </ol>
  );
}

/* ---------------- Feedback ---------------- */

export function Feedback({
  state,
  title,
  children,
}: {
  state: "correct" | "wrong" | "info";
  title?: string;
  children?: ReactNode;
}) {
  const map = {
    correct: {
      wrap: "bg-emerald-50 border-emerald-400",
      icon: "✅",
      head: "text-emerald-800",
    },
    wrong: { wrap: "bg-rose-50 border-rose-400", icon: "❌", head: "text-rose-800" },
    info: { wrap: "bg-sky-50 border-sky-400", icon: "💡", head: "text-sky-800" },
  }[state];
  return (
    <div
      className={cn("animate-pop flex items-start gap-3 rounded-2xl border-2 p-4", map.wrap)}
      role="status"
    >
      <span className="text-[26px] leading-none">{map.icon}</span>
      <div className="min-w-0">
        {title && <p className={cn("t-h3", map.head)}>{title}</p>}
        {children && <div className="t-body mt-1 text-slate-700">{children}</div>}
      </div>
    </div>
  );
}

/* ---------------- Progress ---------------- */

export function Progress({ value, max }: { value: number; max: number }) {
  const pct = Math.max(0, Math.min(100, (value / Math.max(1, max)) * 100));
  return (
    <div className="h-4 w-full overflow-hidden rounded-full bg-indigo-100">
      <div
        className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-violet-500 transition-all duration-500"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function Pill({
  children,
  tone = "indigo",
  className,
}: {
  children: ReactNode;
  tone?: "indigo" | "green" | "grey" | "gold" | "cyan";
  className?: string;
}) {
  const tones = {
    indigo: "bg-indigo-600 text-white",
    green: "bg-emerald-500 text-white",
    grey: "bg-slate-300 text-slate-700",
    gold: "bg-amber-400 text-amber-950",
    cyan: "bg-cyan-500 text-white",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[14px] font-extrabold",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/* ---------------- Screen scaffold ---------------- */

export function Screen({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 sm:py-8", className)}>
      {children}
    </div>
  );
}

/* ---------------- Badges ---------------- */

export function BadgeMedal({
  label,
  earned,
  emoji,
}: {
  label: string;
  earned: boolean;
  emoji: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-2 rounded-3xl border-2 p-4 text-center transition",
        earned
          ? "border-amber-300 bg-gradient-to-b from-amber-50 to-amber-100 shadow-lg shadow-amber-200/70"
          : "border-slate-200 bg-slate-100 opacity-70",
      )}
    >
      <div
        className={cn(
          "flex h-16 w-16 items-center justify-center rounded-full text-[30px]",
          earned
            ? "bg-gradient-to-b from-amber-300 to-amber-500 shadow-inner"
            : "bg-slate-300 grayscale",
        )}
      >
        {emoji}
      </div>
      <p className="text-[15px] font-extrabold leading-tight text-slate-800">{label}</p>
      <p className="text-[14px] font-bold text-slate-500">{earned ? "EARNED" : "LOCKED"}</p>
    </div>
  );
}

export const MISSION_BADGES: { mission: number; label: string; emoji: string }[] = [
  { mission: 1, label: "Network Detective", emoji: "🕵️" },
  { mission: 2, label: "Packet Rescuer", emoji: "📦" },
  { mission: 3, label: "Digital Detective", emoji: "🔎" },
  { mission: 4, label: "Internet Superhero", emoji: "🦸" },
  { mission: 5, label: "Imposter Hunter", emoji: "🎯" },
];

export const MISSION_POINTS: Record<number, number> = {
  1: 100,
  2: 150,
  3: 100,
  4: 200,
  5: 150,
};

export const MISSION_TITLES: Record<number, string> = {
  1: "The Network Detective",
  2: "Rescue the Lost Data Packet",
  3: "Identify the Digital Suspects",
  4: "Activate the Internet Superpowers",
  5: "Catch the Data Imposter",
};
