import { useState } from "react";
import { M3_MATCH, M3_QUIZ, SUSPECTS } from "@/lib/content";
import { useCompleteWhenDone, useLogAnswer, useMissionProgress } from "@/lib/hooks";
import type { Player, Session } from "@/lib/types";
import { MatchGame, MissionShell, QuizRunner, type QuizItem } from "@/components/mission";
import { Btn, Card, H3, Body, Feedback, Pill } from "@/components/ui";
import { DeviceArt, PacketFace } from "@/components/illustrations";
import { cn } from "@/utils/cn";

type Stage = "intro" | "who" | "match" | "quiz" | "done";

const M3_MC: QuizItem[] = [
  {
    q: "Which device sends data OUT of your local network?",
    options: ["Switch", "Router", "Monitor"],
    answer: 1,
    why: "The router forwards data between different networks.",
  },
  {
    q: "What does a data packet carry?",
    options: ["A small piece of a message", "Water", "Electricity only", "Paper"],
    answer: 0,
    why: "A packet is a small piece of information travelling through the network.",
  },
  {
    q: "You want to print from 5 computers in one lab. Which device joins them?",
    options: ["Router", "Switch", "Television"],
    answer: 1,
    why: "The switch joins devices inside one local network.",
  },
];

export default function Mission3({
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
  const { award, allDone } = useMissionProgress(session, player, 3);
  useCompleteWhenDone(session, player, 3, allDone);
  const log = useLogAnswer(session, player);
  const [stage, setStage] = useState<Stage>("intro");
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const suspect = SUSPECTS[i];
  const good = picked === suspect.name;

  if (stage === "intro")
    return (
      <MissionShell session={session} player={player} mission={3} stepLabel="Meet the suspects" onExit={onExit}>
        <Card>
          <Pill tone="indigo">Learning goal</Pill>
          <h2 className="t-h2 mt-3 font-black text-indigo-900">
            Can you name every part of the network?
          </h2>
          <Body className="mt-3">
            Five digital suspects are waiting in the line-up. Read the clue and guess who they are!
          </Body>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {SUSPECTS.map((s) => (
              <div
                key={s.key}
                className="flex flex-col items-center rounded-3xl border-2 border-indigo-200 bg-white p-2"
              >
                <DeviceArt kind={s.art} size={68} />
                <p className="mt-1 text-[15px] font-black text-indigo-800">{s.name}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-3xl border-2 border-indigo-200 bg-indigo-50 p-5">
            <H3>What will you do?</H3>
            <div className="mt-3 space-y-2">
              <Body>1. Play “Who Am I?” with 5 clues.</Body>
              <Body>2. Match each job to the correct device.</Body>
              <Body>3. Answer 6 quiz questions.</Body>
            </div>
          </div>
          <Btn full size="xl" className="mt-6" onClick={() => setStage("who")}>
            START THE LINE-UP →
          </Btn>
        </Card>
      </MissionShell>
    );

  if (stage === "who")
    return (
      <MissionShell session={session} player={player} mission={3} stepLabel="Who am I?" onExit={onExit}>
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Pill tone="cyan">ACTIVITY 1 · WHO AM I?</Pill>
            <Pill tone="indigo">
              Clue {i + 1} of {SUSPECTS.length}
            </Pill>
          </div>

          <div className="mt-5 rounded-3xl border-2 border-violet-200 bg-violet-50 p-6 text-center">
            <p className="text-[15px] font-black uppercase tracking-wider text-violet-500">
              Detective clue
            </p>
            <p className="t-h3 mt-3 font-black text-violet-900">“{suspect.riddle}”</p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {SUSPECTS.map((s) => (
              <button
                key={s.key}
                disabled={picked !== null}
                onClick={() => {
                  setPicked(s.name);
                  log(3, "m3-whoami", `Who am I? (${suspect.key})`, s.name === suspect.name, s.name, suspect.name);
                }}
                className={cn(
                  "flex items-center gap-3 rounded-2xl border-2 bg-white px-4 py-3 text-left transition disabled:opacity-60",
                  picked === s.name
                    ? good
                      ? "border-emerald-400 bg-emerald-50"
                      : "border-rose-400 bg-rose-50"
                    : "border-slate-200 hover:border-violet-400",
                )}
              >
                <DeviceArt kind={s.art} size={56} />
                <span className="t-instr font-black text-indigo-900">{s.name}</span>
              </button>
            ))}
          </div>

          {picked && (
            <div className="mt-5 space-y-4">
              <Feedback state={good ? "correct" : "wrong"} title={good ? "Correct!" : `No — it is the ${suspect.name}.`}>
                {suspect.fact}
              </Feedback>
              <Btn
                full
                size="xl"
                variant={good ? "success" : "primary"}
                onClick={() => {
                  if (!good) {
                    setPicked(null);
                    return;
                  }
                  if (i + 1 < SUSPECTS.length) {
                    setI(i + 1);
                    setPicked(null);
                  } else {
                    award("m3-whoami");
                    setStage("match");
                  }
                }}
              >
                {good ? (i + 1 < SUSPECTS.length ? "Next clue →" : "Go to matching →") : "Try again ↻"}
              </Btn>
            </div>
          )}
          <p className="mt-4 text-center text-[14px] font-bold text-slate-400">40 points for this activity</p>
        </Card>
      </MissionShell>
    );

  if (stage === "match")
    return (
      <MissionShell session={session} player={player} mission={3} stepLabel="Match the device" onExit={onExit}>
        <Card>
          <Pill tone="cyan">ACTIVITY 2 · MATCH THE DEVICE</Pill>
          <h2 className="t-h2 mt-3 font-black text-indigo-900">Match the job to the device</h2>
          <Body className="mt-2">
            Tap a <strong>job</strong> on the left, then tap the <strong>device</strong> that does that job.
          </Body>
          <div className="mt-5">
            <MatchGame
              pairs={M3_MATCH}
              leftLabel="Job"
              rightLabel="Device"
              onFinish={() => {
                log(3, "m3-match", "Match the device", true, "all matched");
                award("m3-match");
                setStage("quiz");
              }}
            />
          </div>
        </Card>
      </MissionShell>
    );

  if (stage === "quiz") {
    const items: QuizItem[] = [
      ...M3_QUIZ.map((q) => ({ q: q.q, answer: q.answer, why: q.why })),
      ...M3_MC,
    ];
    return (
      <MissionShell session={session} player={player} mission={3} stepLabel="Quiz" onExit={onExit}>
        <Card>
          <Pill tone="cyan">ACTIVITY 3 · QUIZ</Pill>
          <h2 className="t-h2 mt-3 font-black text-indigo-900">6 questions — true, false or choose</h2>
          <Body className="mt-2">Tap your answer. Wrong answers let you try again.</Body>
          <div className="mt-5">
            <QuizRunner
              items={items}
              onFinish={({ correct }) => {
                log(3, "m3-quiz", "Mission 3 quiz", true, `${correct}/6 correct`, "6/6");
                award("m3-quiz");
                setStage("done");
              }}
            />
          </div>
        </Card>
      </MissionShell>
    );
  }

  return (
    <MissionShell session={session} player={player} mission={3} stepLabel="Completed" onExit={onExit}>
      <Card className="border-emerald-200 bg-emerald-50/60 text-center">
        <div className="animate-float mx-auto w-fit">
          <PacketFace color="#a855f7" size={120} mood="cool" />
        </div>
        <h2 className="t-h1 mt-4 font-black text-indigo-900">MISSION COMPLETED!</h2>
        <p className="t-h3 mt-2 font-extrabold text-emerald-600">+100 points</p>
        <p className="t-body mx-auto mt-3 max-w-xl text-slate-700">
          You know every part of the network: sender, receiver, switch, router and the Internet. You are
          a real <strong>Digital Detective</strong>!
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <Pill tone="gold">🏅 Digital Detective badge</Pill>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Btn onClick={onExit}>🗺️ Mission Map</Btn>
          {onNext && (
            <Btn variant="success" onClick={onNext}>
              Mission 4 →
            </Btn>
          )}
        </div>
      </Card>
    </MissionShell>
  );
}
