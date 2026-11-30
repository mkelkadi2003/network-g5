import { useMemo, useState, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Avatar } from "./illustrations";
import { Btn, Card, H2, H3, Body, Pill, Progress, Feedback } from "./ui";
import { MISSION_POINTS, MISSION_TITLES } from "./ui";
import type { Player, Session } from "@/lib/types";

/* ------------------------------------------------------------------ */
/* Mission shell                                                       */
/* ------------------------------------------------------------------ */

export function MissionShell({
  session,
  player,
  mission,
  stepLabel,
  onExit,
  children,
}: {
  session: Session;
  player: Player;
  mission: number;
  stepLabel?: string;
  onExit: () => void;
  children: ReactNode;
}) {
  const mp = player.missions[mission];
  const rewards = MISSION_POINTS[mission];
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#eef2ff,#f8faff_60%)] pb-14">
      <header className="sticky top-0 z-20 border-b-2 border-indigo-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
          <Btn variant="soft" size="md" onClick={onExit}>
            ← Mission Map
          </Btn>
          <div className="min-w-0 flex-1">
            <p className="text-[14px] font-extrabold uppercase tracking-wider text-indigo-500">
              {stepLabel ? `Mission ${mission} · ${stepLabel}` : `Mission ${mission}`}
            </p>
            <p className="t-h4 truncate font-black text-indigo-900">{MISSION_TITLES[mission]}</p>
          </div>
          <div className="flex items-center gap-2">
            <Avatar id={player.avatar} size={40} ring={false} />
            <div className="rounded-2xl bg-indigo-600 px-3 py-1.5 text-center">
              <p className="text-[14px] font-extrabold text-white">{player.points}</p>
              <p className="text-[14px] font-bold text-indigo-200">POINTS</p>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-4xl px-4 pb-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Progress value={mp?.points ?? 0} max={rewards} />
            <span className="text-[14px] font-extrabold text-indigo-700">
              {mp?.points ?? 0}/{rewards}
            </span>
          </div>
        </div>
      </header>
      <div className="mx-auto w-full max-w-4xl px-4 pt-6 sm:px-6">{children}</div>
      <p className="mx-auto mt-8 max-w-4xl px-4 text-center text-[14px] font-bold text-slate-400 sm:px-6">
        Game code {session.code} · {session.mode === "team" ? "Team Battle" : "Solo Hero"} ·
        Al-Bassam Schools
      </p>
    </div>
  );
}

export function MissionDone({
  points,
  badge,
  onExit,
  onNext,
}: {
  points: number;
  badge: { label: string; emoji: string };
  onExit: () => void;
  onNext?: () => void;
}) {
  return (
    <Card className="animate-pop text-center">
      <div className="animate-float mx-auto w-fit">
        <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-b from-amber-300 to-amber-500 text-[56px] shadow-xl shadow-amber-200">
          {badge.emoji}
        </div>
      </div>
      <h2 className="t-h1 mt-4 font-black text-indigo-900">MISSION COMPLETED!</h2>
      <p className="t-h3 mt-2 font-extrabold text-emerald-600">+{points} points earned</p>
      <p className="t-body mx-auto mt-3 max-w-xl text-slate-700">
        You earned the <strong>{badge.label}</strong> badge. Great detective work!
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Btn onClick={onExit}>🗺️ Back to Mission Map</Btn>
        {onNext && <Btn variant="success" onClick={onNext}>Next Mission →</Btn>}
      </div>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Learn / teach block                                                 */
/* ------------------------------------------------------------------ */

export function TeachCard({
  title,
  children,
  emoji,
}: {
  title: string;
  children: ReactNode;
  emoji?: string;
}) {
  return (
    <div className="rounded-3xl border-2 border-indigo-200 bg-white p-5 shadow-lg shadow-indigo-100">
      <H3>
        {emoji ? `${emoji} ` : ""}
        {title}
      </H3>
      <div className="mt-2">{children}</div>
    </div>
  );
}

export function BigAnswer({
  options,
  onPick,
  disabled,
  columns = 2,
}: {
  options: string[];
  onPick: (opt: string, index: number) => void;
  disabled?: boolean;
  columns?: 1 | 2 | 3;
}) {
  const cols = { 1: "grid-cols-1", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3" }[columns];
  return (
    <div className={cn("grid grid-cols-1 gap-3", cols)}>
      {options.map((o, i) => (
        <button
          key={o}
          disabled={disabled}
          onClick={() => onPick(o, i)}
          className="t-instr rounded-2xl border-2 border-indigo-200 bg-white px-5 py-4 text-left font-extrabold text-indigo-800 shadow-md transition hover:border-indigo-400 hover:bg-indigo-50 active:translate-y-[2px] disabled:opacity-50"
        >
          <span className="mr-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-[16px] text-indigo-700">
            {String.fromCharCode(65 + i)}
          </span>
          {o}
        </button>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Reusable matching game                                              */
/* ------------------------------------------------------------------ */

export function MatchGame({
  pairs,
  leftLabel,
  rightLabel,
  onFinish,
}: {
  pairs: { left: string; right: string }[];
  leftLabel: string;
  rightLabel: string;
  onFinish: () => void;
}) {
  const shuffledRight = useMemo(
    () => [...pairs].map((p, i) => ({ ...p, idx: i })).sort(() => Math.random() - 0.5),
    [pairs],
  );
  const [pickedLeft, setPickedLeft] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string | null>(null);
  const [tries, setTries] = useState(0);

  const leftDone = (l: string) => matched.includes(l);

  function clickLeft(l: string) {
    if (leftDone(l)) return;
    setPickedLeft(l);
    setWrong(null);
  }
  function clickRight(r: string) {
    if (!pickedLeft) {
      setWrong(r);
      return;
    }
    const pair = pairs.find((p) => p.left === pickedLeft);
    setTries((t) => t + 1);
    if (pair && pair.right === r) {
      const next = [...matched, pickedLeft];
      setMatched(next);
      setPickedLeft(null);
      setWrong(null);
      if (next.length === pairs.length) setTimeout(onFinish, 450);
    } else {
      setWrong(r);
      setTimeout(() => setWrong(null), 700);
    }
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <Pill tone="cyan">Tap a {leftLabel.toLowerCase()}, then tap its {rightLabel.toLowerCase()}</Pill>
        <Pill tone="indigo">
          Matched {matched.length}/{pairs.length}
        </Pill>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-3">
          <p className="text-[15px] font-black uppercase tracking-wider text-indigo-500">{leftLabel}</p>
          {pairs.map((p) => (
            <button
              key={p.left}
              onClick={() => clickLeft(p.left)}
              className={cn(
                "t-body w-full rounded-2xl border-2 px-4 py-3.5 text-left font-extrabold transition",
                leftDone(p.left)
                  ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                  : pickedLeft === p.left
                    ? "border-indigo-500 bg-indigo-100 text-indigo-900 ring-4 ring-indigo-200"
                    : "border-slate-200 bg-white text-slate-800 hover:border-indigo-300",
              )}
            >
              {leftDone(p.left) ? "✅ " : pickedLeft === p.left ? "👉 " : ""}
              {p.left}
            </button>
          ))}
        </div>
        <div className="space-y-3">
          <p className="text-[15px] font-black uppercase tracking-wider text-violet-500">{rightLabel}</p>
          {shuffledRight.map((p) => {
            const used = matched.some((m) => pairs.find((x) => x.left === m)?.right === p.right);
            return (
              <button
                key={p.right + p.idx}
                onClick={() => clickRight(p.right)}
                className={cn(
                  "t-body w-full rounded-2xl border-2 px-4 py-3.5 text-left font-extrabold transition",
                  used
                    ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                    : wrong === p.right
                      ? "animate-shake border-rose-400 bg-rose-50 text-rose-800"
                      : "border-slate-200 bg-white text-slate-800 hover:border-violet-300",
                )}
              >
                {used ? "✅ " : ""}
                {p.right}
              </button>
            );
          })}
        </div>
      </div>
      {wrong && !pickedLeft && (
        <div className="mt-4">
          <Feedback state="info" title="Start on the left!">
            First tap a {leftLabel.toLowerCase()} on the left side.
          </Feedback>
        </div>
      )}
      <p className="mt-4 text-center text-[14px] font-bold text-slate-400">Tries: {tries}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Reusable quiz engine                                                */
/* ------------------------------------------------------------------ */

export type QuizItem = {
  q: string;
  options?: string[];
  answer: number | boolean;
  why: string;
  art?: ReactNode;
};

export function QuizRunner({
  items,
  onFinish,
  finishLabel = "Finish the quiz",
}: {
  items: QuizItem[];
  onFinish: (score: { correct: number; total: number }) => void;
  finishLabel?: string;
}) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const item = items[i];
  const isTF = item.options === undefined;
  const tfOptions = ["True", "False"];

  function pick(idx: number) {
    if (picked !== null) return;
    setPicked(idx);
    const good = isTF
      ? (idx === 0) === (item.answer as boolean)
      : idx === (item.answer as number);
    if (good) setCorrect((c) => c + 1);
  }

  function next() {
    if (i + 1 < items.length) {
      setI(i + 1);
      setPicked(null);
    } else {
      onFinish({ correct, total: items.length });
    }
  }

  const chosenGood =
    picked === null
      ? false
      : isTF
        ? (picked === 0) === (item.answer as boolean)
        : picked === (item.answer as number);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <Pill tone="indigo">
          Question {i + 1} of {items.length}
        </Pill>
        <Pill tone="green">Correct so far: {correct}</Pill>
      </div>
      <Progress value={i + (picked !== null ? 1 : 0)} max={items.length} />

      <Card className="mt-5">
        <H2 className="t-h3">{item.q}</H2>
        {item.art && <div className="mx-auto mt-4 max-w-md">{item.art}</div>}
        <div className="mt-5">
          <BigAnswer
            options={isTF ? tfOptions : item.options!}
            onPick={(_o, idx) => pick(idx)}
            disabled={picked !== null}
            columns={isTF ? 2 : 1}
          />
        </div>
        {picked !== null && (
          <div className="mt-5 space-y-4">
            <Feedback state={chosenGood ? "correct" : "wrong"} title={chosenGood ? "Correct!" : "Not quite — the answer is shown in green."}>
              {item.why}
            </Feedback>
            <Btn
              full
              variant={chosenGood ? "success" : "primary"}
              onClick={() => {
                if (chosenGood) next();
                else {
                  setPicked(null);
                }
              }}
            >
              {chosenGood
                ? i + 1 < items.length
                  ? "Next question →"
                  : finishLabel
                : "Try again ↻"}
            </Btn>
          </div>
        )}
      </Card>
    </div>
  );
}

export function PointsRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-indigo-50 px-4 py-3">
      <Body className="font-extrabold text-indigo-900">{label}</Body>
      <Pill tone="gold">{value} pts</Pill>
    </div>
  );
}
