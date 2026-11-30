import { useState } from "react";
import { POWERS, type Power } from "@/lib/content";
import { useCompleteWhenDone, useLogAnswer, useMissionProgress } from "@/lib/hooks";
import type { Player, Session } from "@/lib/types";
import { MissionShell } from "@/components/mission";
import { Btn, Card, H2, H3, Body, Feedback, Pill, Progress, Steps } from "@/components/ui";
import { PacketFace } from "@/components/illustrations";
import { cn } from "@/utils/cn";

type Stage = "intro" | "done" | number;

export default function Mission4({
  session,
  player,
  onExit,
  onNext,
}: {
  session: Session;
  player: Player;
  onExit: () => void;
  onNext?: () => void;
}) {
  const { done, allDone, award } = useMissionProgress(session, player, 4);
  useCompleteWhenDone(session, player, 4, allDone);
  const log = useLogAnswer(session, player);
  const [stage, setStage] = useState<Stage>("intro");
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<"ok" | "no" | "info" | null>(null);

  const activeIndex = typeof stage === "number" ? stage : -1;
  const power: Power | null = typeof stage === "number" ? POWERS[stage] : null;

  /* ---------------- INTRO ---------------- */
  if (stage === "intro") {
    const completedCount = POWERS.filter((p) => done(p.key)).length;
    return (
      <MissionShell session={session} player={player} mission={4} stepLabel="Choose a power" onExit={onExit}>
        <Card>
          <Pill tone="indigo">Learning goal</Pill>
          <h2 className="t-h2 mt-3 font-black text-indigo-900">
            Use Internet tools to solve real tasks
          </h2>
          <Body className="mt-3">
            Detectives use tools. You will use <strong>Google Search</strong>,{" "}
            <strong>Google Translate</strong> and a <strong>currency converter</strong>. Finish all four
            powers to earn 200 points!
          </Body>
          <div className="mt-4">
            <Progress value={completedCount} max={POWERS.length} />
            <p className="mt-2 text-[15px] font-extrabold text-indigo-600">
              Powers finished: {completedCount} of {POWERS.length}
            </p>
          </div>

          <div className="mt-6 space-y-3">
            {POWERS.map((p, i) => {
              const isDone = done(p.key);
              return (
                <button
                  key={p.key}
                  onClick={() => {
                    setStage(i);
                    setAnswer("");
                    setResult(null);
                  }}
                  className={cn(
                    "flex w-full items-center gap-4 rounded-3xl border-2 p-4 text-left transition",
                    isDone
                      ? "border-emerald-300 bg-emerald-50 hover:border-emerald-500"
                      : "border-indigo-200 bg-white hover:border-indigo-500 hover:bg-indigo-50",
                  )}
                >
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-[30px] shadow-lg">
                    {p.emoji}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="t-h4 block font-black text-indigo-900">{p.title}</span>
                    <span className="t-small mt-1 block text-slate-600">{p.task}</span>
                  </span>
                  <span className="shrink-0">
                    {isDone ? <Pill tone="green">✓ {p.points} pts</Pill> : <Pill tone="grey">{p.points} pts</Pill>}
                  </span>
                </button>
              );
            })}
          </div>
          {allDone && (
            <div className="mt-6">
              <Btn full size="xl" variant="success" onClick={() => setStage("done")}>
                Finish Mission 4 →
              </Btn>
            </div>
          )}
        </Card>
      </MissionShell>
    );
  }

  /* ---------------- DONE ---------------- */
  if (stage === "done")
    return (
      <MissionShell session={session} player={player} mission={4} stepLabel="Completed" onExit={onExit}>
        <Card className="border-emerald-200 bg-emerald-50/60 text-center">
          <div className="animate-float mx-auto w-fit">
            <PacketFace color="#f59e0b" size={120} mood="cool" />
          </div>
          <h2 className="t-h1 mt-4 font-black text-indigo-900">MISSION COMPLETED!</h2>
          <p className="t-h3 mt-2 font-extrabold text-emerald-600">+200 points</p>
          <p className="t-body mx-auto mt-3 max-w-xl text-slate-700">
            You can search, translate, calculate and convert money. You are an{" "}
            <strong>Internet Superhero</strong>!
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Pill tone="gold">🏅 Internet Superhero badge</Pill>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Btn onClick={onExit}>🗺️ Mission Map</Btn>
            {onNext && (
              <Btn variant="success" onClick={onNext}>
                Final Mission 5 →
              </Btn>
            )}
          </div>
        </Card>
      </MissionShell>
    );

  /* ---------------- ONE POWER ---------------- */
  const p = power!;
  const isDone = done(p.key);

  function submit() {
    if (!answer.trim()) {
      setResult("no");
      return;
    }
    const ok = p.check(answer);
    setResult(ok ? "ok" : "no");
    log(4, p.key, p.title, ok, answer.trim(), ok ? "correct" : "not correct yet");
    if (ok) award(p.key);
  }

  return (
    <MissionShell
      session={session}
      player={player}
      mission={4}
      stepLabel={`Power ${activeIndex + 1} of 4`}
      onExit={onExit}
    >
      <div className="space-y-5">
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Pill tone="indigo">
              {p.emoji} {p.title}
            </Pill>
            {isDone ? <Pill tone="green">✓ Completed</Pill> : <Pill tone="gold">{p.points} points</Pill>}
          </div>
          <H2 className="t-h3 mt-4">{p.task}</H2>
          <div className="mt-5 rounded-3xl border-2 border-indigo-100 bg-indigo-50/60 p-4">
            <H3>How to do it</H3>
            <div className="mt-3">
              <Steps items={p.steps} />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <Btn
              variant="success"
              size="xl"
              onClick={() => window.open(p.toolUrl, "_blank", "noopener,noreferrer")}
            >
              🔗 {p.toolLabel}
            </Btn>
            <Btn variant="soft" onClick={() => setResult("info")}>
              💡 Show hint
            </Btn>
          </div>
          {result === "info" && (
            <div className="mt-4">
              <Feedback state="info" title="Hint">
                {p.hint}
              </Feedback>
            </div>
          )}

          <div className="mt-6">
            <label className="t-h4 block font-black text-indigo-900" htmlFor="power-answer">
              Write your answer here
            </label>
            <input
              id="power-answer"
              value={answer}
              onChange={(e) => {
                setAnswer(e.target.value);
                setResult(null);
              }}
              placeholder={p.placeholder}
              dir="auto"
              className="t-h3 mt-2 w-full rounded-2xl border-2 border-indigo-200 bg-white px-4 py-3.5 font-bold text-indigo-900 focus:border-indigo-500 focus:outline-none"
            />
            <Btn full size="xl" className="mt-4" onClick={submit} disabled={isDone}>
              {isDone ? "✓ Already correct" : "SUBMIT MY ANSWER"}
            </Btn>
          </div>

          {result === "ok" && (
            <div className="mt-5 space-y-4">
              <Feedback state="correct" title={`Correct! +${p.points} points`}>
                {p.success}
              </Feedback>
            </div>
          )}
          {result === "no" && (
            <div className="mt-5 space-y-4">
              <Feedback state="wrong" title="Not correct yet">
                Check your answer and try again. You can open the tool again — nobody minds!
              </Feedback>
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <Btn variant="soft" onClick={() => setStage("intro")}>
              ← Back to the powers
            </Btn>
            {activeIndex < POWERS.length - 1 && (
              <Btn
                onClick={() => {
                  setStage(activeIndex + 1);
                  setAnswer("");
                  setResult(null);
                }}
              >
                Next power →
              </Btn>
            )}
            {allDone && (
              <Btn variant="success" onClick={() => setStage("done")}>
                Finish Mission 4 →
              </Btn>
            )}
          </div>
        </Card>

        <p className="text-center text-[14px] font-bold text-slate-400">
          Tip: the tool opens in a new tab. Come back to this page to type your answer.
        </p>
      </div>
    </MissionShell>
  );
}
