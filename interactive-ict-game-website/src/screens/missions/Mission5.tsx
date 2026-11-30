import { useMemo, useState } from "react";
import { IMPOSTER_SETS } from "@/lib/content";
import { useCompleteWhenDone, useLogAnswer, useMissionProgress } from "@/lib/hooks";
import type { Player, Session } from "@/lib/types";
import { MissionShell } from "@/components/mission";
import { Btn, Card, H3, Body, Feedback, Pill, Steps } from "@/components/ui";
import { PacketFace } from "@/components/illustrations";
import { cn } from "@/utils/cn";

type Stage = "intro" | "round" | "result" | "done";

const TRANSLATE_URL = "https://translate.google.com/?sl=en&tl=ar&op=translate";

export default function Mission5({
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
  const { award, allDone, done } = useMissionProgress(session, player, 5);
  useCompleteWhenDone(session, player, 5, allDone);
  const log = useLogAnswer(session, player);

  const [stage, setStage] = useState<Stage>("intro");
  const [round, setRound] = useState(0);
  const [setIdx, setSetIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  const order = useMemo(() => IMPOSTER_SETS.map((_, i) => i).sort(() => Math.random() - 0.5), []);
  const current = IMPOSTER_SETS[order[setIdx % order.length]];
  const good = picked === current.imposter;

  function choose(i: number) {
    if (checked) return;
    setPicked(i);
  }

  function submit() {
    if (picked === null) return;
    setChecked(true);
    const ok = picked === current.imposter;
    log(5, "m5-imposter", `Imposter round ${round + 1}`, ok, current.lines[picked].en, current.lines[current.imposter].en);
    if (ok) award("m5-imposter");
  }

  function nextRound() {
    setSetIdx((s) => (s + 1) % order.length);
    setPicked(null);
    setChecked(false);
    setRound((r) => r + 1);
    setStage("round");
  }

  /* ---------------- INTRO ---------------- */
  if (stage === "intro")
    return (
      <MissionShell session={session} player={player} mission={5} stepLabel="The warning" onExit={onExit}>
        <Card>
          <div className="rounded-3xl border-2 border-rose-300 bg-rose-50 p-5 text-center">
            <p className="text-[34px]">⚠️</p>
            <h2 className="t-h2 mt-2 font-black text-rose-800">WARNING!</h2>
            <Body className="mt-2 font-extrabold text-rose-900">
              One of the data packets contains a false translation.
            </Body>
            <Body className="mt-1 text-rose-900">
              Find the imposter before the message is delivered!
            </Body>
          </div>

          <H3 className="mt-6">How to catch the imposter</H3>
          <div className="mt-3">
            <Steps
              items={[
                "Read all three messages on the screen.",
                "Click OPEN GOOGLE TRANSLATE.",
                "Type the English sentence to check the Arabic translation.",
                "Come back to the game.",
                "Tap the message with the WRONG translation.",
                "Press SUBMIT.",
              ]}
            />
          </div>

          <div className="mt-6 rounded-3xl border-2 border-indigo-200 bg-indigo-50 p-5">
            <H3>Example</H3>
            <ul className="mt-3 space-y-3">
              <li className="rounded-2xl bg-white p-3">
                <Body>
                  <strong>1. Good morning</strong> → صباح الخير ✅
                </Body>
              </li>
              <li className="rounded-2xl bg-white p-3">
                <Body>
                  <strong>2. Thank you</strong> → شكراً ✅
                </Body>
              </li>
              <li className="rounded-2xl bg-white p-3">
                <Body>
                  <strong>3. I love reading</strong> → أنا أحب السباحة ❌ (this means “I love swimming”)
                </Body>
              </li>
            </ul>
            <p className="t-small mt-3 font-bold text-indigo-600">
              Message 3 is the imposter in this example.
            </p>
          </div>

          <Btn full size="xl" className="mt-6" onClick={() => setStage("round")}>
            START THE HUNT →
          </Btn>
        </Card>
      </MissionShell>
    );

  /* ---------------- ROUND ---------------- */
  if (stage === "round" || stage === "result")
    return (
      <MissionShell
        session={session}
        player={player}
        mission={5}
        stepLabel={`Round ${round + 1}`}
        onExit={onExit}
      >
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Pill tone="cyan">ROUND {round + 1}</Pill>
            {done("m5-imposter") ? <Pill tone="green">✓ 150 points earned</Pill> : <Pill tone="gold">150 points</Pill>}
          </div>

          <Body className="mt-4 font-extrabold text-indigo-900">
            Tap the message with the <span className="text-rose-600">wrong</span> translation:
          </Body>

          <div className="mt-4 space-y-3">
            {current.lines.map((l, i) => {
              const isPicked = picked === i;
              const reveal = checked;
              const isImposter = i === current.imposter;
              return (
                <button
                  key={i}
                  onClick={() => choose(i)}
                  disabled={reveal}
                  className={cn(
                    "w-full rounded-3xl border-2 p-4 text-left transition",
                    reveal
                      ? isImposter
                        ? "border-rose-400 bg-rose-50"
                        : "border-emerald-300 bg-emerald-50"
                      : isPicked
                        ? "border-indigo-500 bg-indigo-100 ring-4 ring-indigo-200"
                        : "border-slate-200 bg-white hover:border-indigo-400",
                  )}
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[16px] font-black text-white">
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="t-instr font-black text-indigo-900">{l.en}</p>
                      <p className="t-h4 mt-1 font-black text-violet-700" dir="rtl">
                        {l.ar}
                      </p>
                    </div>
                    {reveal && <span className="ml-auto text-[26px]">{isImposter ? "❌" : "✅"}</span>}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <Btn
              variant="success"
              size="xl"
              onClick={() => window.open(TRANSLATE_URL, "_blank", "noopener,noreferrer")}
            >
              🌐 OPEN GOOGLE TRANSLATE
            </Btn>
            <Btn size="xl" onClick={submit} disabled={picked === null || checked}>
              SUBMIT MY ANSWER
            </Btn>
          </div>

          {checked && (
            <div className="mt-5 space-y-4">
              <Feedback
                state={good ? "correct" : "wrong"}
                title={good ? "You caught the imposter!" : "Not that one — look again!"}
              >
                {current.truth}
              </Feedback>
              <div className="flex flex-wrap gap-3">
                {!good && (
                  <Btn
                    onClick={() => {
                      setChecked(false);
                      setPicked(null);
                    }}
                  >
                    Try again ↻
                  </Btn>
                )}
                <Btn variant="soft" onClick={nextRound}>
                  🔁 Play another round
                </Btn>
                {good && (
                  <Btn variant="success" onClick={() => setStage("done")}>
                    Finish the mission →
                  </Btn>
                )}
              </div>
            </div>
          )}
        </Card>
      </MissionShell>
    );

  /* ---------------- DONE ---------------- */
  return (
    <MissionShell session={session} player={player} mission={5} stepLabel="Completed" onExit={onExit}>
      <Card className="border-emerald-200 bg-emerald-50/60 text-center">
        <div className="animate-float mx-auto w-fit">
          <PacketFace color="#ec4899" size={120} mood="cool" />
        </div>
        <h2 className="t-h1 mt-4 font-black text-indigo-900">MISSION COMPLETED!</h2>
        <p className="t-h3 mt-2 font-extrabold text-emerald-600">+150 points</p>
        <p className="t-body mx-auto mt-3 max-w-xl text-slate-700">
          You used translation tools to check information and find the false translation. You are an{" "}
          <strong>Imposter Hunter</strong>!
        </p>
        <p className="t-body mt-3 text-slate-600">
          Rounds played: <strong>{round + 1}</strong>
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <Pill tone="gold">🏅 Imposter Hunter badge</Pill>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Btn onClick={nextRound} variant="soft">
            🔁 Play another round
          </Btn>
          <Btn onClick={onExit}>🗺️ Mission Map</Btn>
          {onNext && (
            <Btn variant="success" onClick={onNext}>
              See my certificate →
            </Btn>
          )}
        </div>
      </Card>
    </MissionShell>
  );
}
