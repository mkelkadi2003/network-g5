import { useState } from "react";
import {
  M1_IDENTIFY,
  M1_MATCH,
  M1_QUIZ,
  type IdentifyItem,
} from "@/lib/content";
import { useLogAnswer, useMissionProgress, useCompleteWhenDone } from "@/lib/hooks";
import type { Player, Session } from "@/lib/types";
import {
  MatchGame,
  MissionShell,
  QuizRunner,
  TeachCard,
  type QuizItem,
} from "@/components/mission";
import { Btn, Card, H3, Body, Feedback, Pill } from "@/components/ui";
import { DeviceArt, LabScene, WorldScene, PacketFace } from "@/components/illustrations";

type Stage = "intro" | "a1" | "a2" | "a3" | "done";

function SceneFor({ art }: { art: IdentifyItem["art"] }) {
  if (art === "lab") return <LabScene />;
  if (art === "world") return <WorldScene />;
  const emoji = { home: "🏠", city: "🏙️", phone: "🎮", plane: "✈️" }[art] ?? "🌐";
  return (
    <div className="flex h-full w-full items-center justify-center rounded-2xl bg-gradient-to-br from-sky-100 to-indigo-100 text-[86px]">
      {emoji}
    </div>
  );
}

export default function Mission1({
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
  const { award, done, allDone } = useMissionProgress(session, player, 1);
  useCompleteWhenDone(session, player, 1, allDone);
  const log = useLogAnswer(session, player);
  const [stage, setStage] = useState<Stage>("intro");

  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const item = M1_IDENTIFY[idx];

  /* ---------------- INTRO ---------------- */
  if (stage === "intro")
    return (
      <MissionShell session={session} player={player} mission={1} stepLabel="Learn" onExit={onExit}>
        <Card>
          <Pill tone="indigo">Learning goal</Pill>
          <h2 className="t-h2 mt-3 font-black text-indigo-900">
            Can you tell the difference between a LAN and a WAN?
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <TeachCard title="LAN — Local Area Network" emoji="🏫">
              <Body>
                A <strong>LAN</strong> connects devices in a <strong>small area</strong>, such as a
                school or a computer lab.
              </Body>
              <div className="mt-3 h-44 overflow-hidden rounded-2xl border-2 border-indigo-100">
                <LabScene />
              </div>
            </TeachCard>
            <TeachCard title="WAN — Wide Area Network" emoji="🌍">
              <Body>
                A <strong>WAN</strong> connects devices or networks over <strong>large distances</strong>,
                such as between cities or countries.
              </Body>
              <div className="mt-3 h-44 overflow-hidden rounded-2xl border-2 border-indigo-100">
                <WorldScene />
              </div>
            </TeachCard>
          </div>
          <div className="mt-6 rounded-3xl border-2 border-indigo-200 bg-indigo-50 p-5">
            <H3>What will you do next?</H3>
            <div className="mt-3 space-y-2">
              <Body>
                <strong>1.</strong> Look at a picture and say: is it LAN or WAN?
              </Body>
              <Body>
                <strong>2.</strong> Play a matching game.
              </Body>
              <Body>
                <strong>3.</strong> Answer 5 quick quiz questions.
              </Body>
            </div>
          </div>
          <Btn full size="xl" className="mt-6" onClick={() => setStage("a1")}>
            <span>START ACTIVITY 1 →</span>
          </Btn>
        </Card>
      </MissionShell>
    );

  /* ---------------- ACTIVITY 1 ---------------- */
  if (stage === "a1")
    return (
      <MissionShell
        session={session}
        player={player}
        mission={1}
        stepLabel="Activity 1 · Identify the network"
        onExit={onExit}
      >
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Pill tone="cyan">ACTIVITY 1</Pill>
            <Pill tone="indigo">
              Picture {idx + 1} of {M1_IDENTIFY.length}
            </Pill>
          </div>
          <h2 className="t-h2 mt-3 font-black text-indigo-900">Is this a LAN or a WAN?</h2>
          <div className="mt-4 h-52 overflow-hidden rounded-3xl border-2 border-indigo-100 sm:h-64">
            <SceneFor art={item.art} />
          </div>
          <Body className="mt-4 font-extrabold text-slate-900">{item.title}</Body>
          <Body className="mt-1 text-indigo-600">💡 Hint: {item.hint}</Body>

          {picked === null ? (
            <div className="mt-5 grid grid-cols-2 gap-4">
              <Btn
                size="xl"
                variant="primary"
                onClick={() => {
                  setPicked("LAN");
                  if (item.answer === "LAN") setScore((s) => s + 1);
                  log(1, "m1-identify", `LAN/WAN: ${item.title}`, item.answer === "LAN", "LAN", item.answer);
                }}
              >
                🏫 LAN
              </Btn>
              <Btn
                size="xl"
                variant="dark"
                onClick={() => {
                  setPicked("WAN");
                  if (item.answer === "WAN") setScore((s) => s + 1);
                  log(1, "m1-identify", `LAN/WAN: ${item.title}`, item.answer === "WAN", "WAN", item.answer);
                }}
              >
                🌍 WAN
              </Btn>
            </div>
          ) : (
            <div className="mt-5 space-y-4">
              <Feedback
                state={picked === item.answer ? "correct" : "wrong"}
                title={picked === item.answer ? "Correct!" : "Not this one. Look at the distance!"}
              >
                {item.why}
              </Feedback>
              <Btn
                full
                size="xl"
                variant={picked === item.answer ? "success" : "primary"}
                onClick={() => {
                  if (picked !== item.answer) {
                    setPicked(null);
                    return;
                  }
                  if (idx + 1 < M1_IDENTIFY.length) {
                    setIdx(idx + 1);
                    setPicked(null);
                  } else {
                    award("m1-identify");
                    setStage("a2");
                  }
                }}
              >
                {picked !== item.answer
                  ? "Try again ↻"
                  : idx + 1 < M1_IDENTIFY.length
                    ? "Next picture →"
                    : "Go to Activity 2 →"}
              </Btn>
            </div>
          )}
          <p className="mt-4 text-center text-[14px] font-bold text-slate-400">
            Correct answers: {score}/{M1_IDENTIFY.length} · 30 points when you finish
          </p>
        </Card>
      </MissionShell>
    );

  /* ---------------- ACTIVITY 2 ---------------- */
  if (stage === "a2")
    return (
      <MissionShell
        session={session}
        player={player}
        mission={1}
        stepLabel="Activity 2 · Matching game"
        onExit={onExit}
      >
        <Card>
          <Pill tone="cyan">ACTIVITY 2</Pill>
          <h2 className="t-h2 mt-3 font-black text-indigo-900">Match the network</h2>
          <Body className="mt-2">
            Tap a <strong>place</strong> on the left. Then tap the correct <strong>network type</strong> on
            the right.
          </Body>
          <div className="mt-5">
            <MatchGame
              pairs={M1_MATCH}
              leftLabel="Place"
              rightLabel="Network"
              onFinish={() => {
                if (!done("m1-match")) log(1, "m1-match", "Matching game", true, "all matched");
                award("m1-match");
                setStage("a3");
              }}
            />
          </div>
        </Card>
      </MissionShell>
    );

  /* ---------------- ACTIVITY 3 ---------------- */
  if (stage === "a3") {
    const items: QuizItem[] = M1_QUIZ.map((q) => ({
      q: q.q,
      options: q.options,
      answer: q.answer,
      why: q.why,
      art: q.art === "lab" ? (
        <div className="h-40 overflow-hidden rounded-2xl border-2 border-indigo-100">
          <LabScene />
        </div>
      ) : q.art === "world" ? (
        <div className="h-40 overflow-hidden rounded-2xl border-2 border-indigo-100">
          <WorldScene />
        </div>
      ) : undefined,
    }));
    return (
      <MissionShell
        session={session}
        player={player}
        mission={1}
        stepLabel="Activity 3 · Quick quiz"
        onExit={onExit}
      >
        <Card>
          <Pill tone="cyan">ACTIVITY 3</Pill>
          <h2 className="t-h2 mt-3 font-black text-indigo-900">Quick quiz — 5 questions</h2>
          <Body className="mt-2">
            Read the question. Tap your answer. If you are wrong, you can try again. 40 points when you
            finish!
          </Body>
          <div className="mt-5">
            <QuizRunner
              items={items}
              onFinish={({ correct }) => {
                log(1, "m1-quiz", "Quick quiz", true, `${correct}/5 correct`, "5/5");
                award("m1-quiz");
                setStage("done");
              }}
            />
          </div>
        </Card>
      </MissionShell>
    );
  }

  /* ---------------- DONE ---------------- */
  return (
    <MissionShell session={session} player={player} mission={1} stepLabel="Completed" onExit={onExit}>
      <div className="space-y-5">
        <Card className="border-emerald-200 bg-emerald-50/60 text-center">
          <div className="animate-float mx-auto w-fit">
            <PacketFace color="#34d399" size={110} mood="cool" />
          </div>
          <h2 className="t-h1 mt-3 font-black text-emerald-800">MISSION COMPLETED!</h2>
          <p className="t-h3 mt-2 font-extrabold text-emerald-700">+100 points</p>
          <p className="t-body mx-auto mt-3 max-w-xl text-slate-700">
            You can now spot a <strong>LAN</strong> (small area) and a <strong>WAN</strong> (big
            distances). You are a real Network Detective!
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Pill tone="gold">🏅 Network Detective badge</Pill>
            <Pill tone="green">Score: {score}/6 pictures correct</Pill>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Btn onClick={onExit}>🗺️ Mission Map</Btn>
            {onNext && (
              <Btn variant="success" onClick={onNext}>
                Mission 2 →
              </Btn>
            )}
          </div>
        </Card>
        <Card>
          <H3>Remember this</H3>
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <div className="w-24">
              <DeviceArt kind="switch" size={90} />
            </div>
            <Body>
              A <strong>switch</strong> keeps a LAN together. Next mission you will meet a{" "}
              <strong>router</strong> — the device that lets data leave your LAN and travel the world.
            </Body>
          </div>
        </Card>
      </div>
    </MissionShell>
  );
}
