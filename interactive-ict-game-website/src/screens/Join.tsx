import { useState } from "react";
import { AVATARS, NetworkBackground, PacketFace } from "@/components/illustrations";
import { Btn, Card, H3, Body, Feedback, Pill } from "@/components/ui";
import type { GameMode } from "@/lib/types";
import { addPlayer, getSession } from "@/lib/store";
import type { Player } from "@/lib/types";
import { cn } from "@/utils/cn";

/* ------------------------------------------------------------------ */
/* STEP 1 — choose mode                                               */
/* ------------------------------------------------------------------ */

export function ModeSelect({
  onBack,
  onPick,
}: {
  onBack: () => void;
  onPick: (mode: GameMode) => void;
}) {
  const cards: {
    mode: GameMode;
    title: string;
    emoji: string;
    color: string;
    points: string[];
  }[] = [
    {
      mode: "team",
      title: "TEAM BATTLE",
      emoji: "🤝",
      color: "from-indigo-500 to-violet-700",
      points: [
        "Join with a game code from your teacher.",
        "Create or join a team.",
        "Your team chooses a name and avatar.",
        "Teams complete the same missions.",
        "Teams earn points together.",
        "A team leaderboard shows the winner.",
      ],
    },
    {
      mode: "solo",
      title: "SOLO HERO",
      emoji: "🦸",
      color: "from-cyan-500 to-teal-700",
      points: [
        "Join with a game code from your teacher.",
        "Choose your own nickname and avatar.",
        "Complete all missions independently.",
        "Earn your own personal points.",
        "An individual leaderboard shows the ranking.",
      ],
    },
  ];

  return (
    <div className="relative min-h-screen bg-[radial-gradient(circle_at_top,#1e3a8a,#0b1a3a_70%)] pb-14">
      <NetworkBackground />
      <div className="relative mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <Btn variant="ghost" size="md" onClick={onBack}>
            ← Home
          </Btn>
          <Pill tone="cyan">STEP 1 · CHOOSE YOUR GAME MODE</Pill>
        </div>
        <h1 className="t-h1 mt-5 font-black text-white">How do you want to play?</h1>
        <p className="t-body mt-2 font-bold text-indigo-200">
          Both modes have the same 5 missions and the same learning activities.
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {cards.map((c) => (
            <button
              key={c.mode}
              onClick={() => onPick(c.mode)}
              className="group rounded-[2rem] border-2 border-white/25 bg-white/10 p-6 text-left backdrop-blur transition hover:border-cyan-300 hover:bg-white/20"
            >
              <div
                className={cn(
                  "flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br text-[38px] shadow-xl",
                  c.color,
                )}
              >
                {c.emoji}
              </div>
              <h2 className="t-h2 mt-4 font-black text-white">MODE: {c.title}</h2>
              <ul className="mt-4 space-y-2">
                {c.points.map((p) => (
                  <li key={p} className="t-body flex gap-2 font-semibold text-indigo-100">
                    <span className="text-cyan-300">▸</span>
                    {p}
                  </li>
                ))}
              </ul>
              <span className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-[19px] font-black text-indigo-800 shadow-lg transition group-hover:bg-cyan-200">
                Choose this mode →
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* STEP 2 — game code                                                 */
/* ------------------------------------------------------------------ */

export function JoinCode({
  mode,
  onBack,
  onOk,
  onTeacher,
}: {
  mode: GameMode;
  onBack: () => void;
  onOk: (code: string) => void;
  onTeacher: () => void;
}) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  function check() {
    const c = code.trim().toUpperCase();
    if (c.length < 4) {
      setError("Please write the full game code (5 letters or numbers).");
      return;
    }
    const s = getSession(c);
    if (!s) {
      setError("Game code not found. Check the code on the board and try again.");
      return;
    }
    if (s.mode !== mode) {
      setError(
        `This code is for a ${s.mode === "team" ? "TEAM BATTLE" : "SOLO HERO"} game. Go back and choose that mode.`,
      );
      return;
    }
    if (s.status === "ended") {
      setError("This game has already ended. Ask your teacher to start a new game.");
      return;
    }
    onOk(c);
  }

  return (
    <div className="relative min-h-screen bg-[radial-gradient(circle_at_top,#1e3a8a,#0b1a3a_70%)] pb-14">
      <NetworkBackground />
      <div className="relative mx-auto w-full max-w-xl px-4 py-8 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <Btn variant="ghost" size="md" onClick={onBack}>
            ← Back
          </Btn>
          <Pill tone="cyan">STEP 2 · ENTER YOUR GAME CODE</Pill>
        </div>

        <Card tone="dark" className="mt-6 text-center">
          <div className="animate-float mx-auto w-fit">
            <PacketFace color="#22d3ee" size={92} mood="wow" />
          </div>
          <H3 className="mt-4 text-white">Write the game code</H3>
          <Body className="mt-2 font-semibold text-indigo-100">
            Your teacher shows the code on the board. It has 5 letters or numbers.
          </Body>
          <input
            value={code}
            onChange={(e) => {
              setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 5));
              setError(null);
            }}
            onKeyDown={(e) => e.key === "Enter" && check()}
            placeholder="A1B2C"
            aria-label="Game code"
            className="t-h1 mt-5 w-full rounded-3xl border-4 border-cyan-300/50 bg-white/95 px-4 py-4 text-center font-black tracking-[0.5em] text-indigo-900 focus:border-cyan-300 focus:outline-none"
          />
          {error && (
            <div className="mt-4 text-left">
              <Feedback state="wrong" title="Cannot join yet">
                {error}
              </Feedback>
            </div>
          )}
          <Btn full size="xl" className="mt-5" onClick={check}>
            JOIN THE GAME →
          </Btn>
          <button
            onClick={onTeacher}
            className="mt-4 text-[15px] font-bold text-cyan-300 underline decoration-dotted"
          >
            I am the teacher — open the dashboard
          </button>
        </Card>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* STEP 3 — name + avatar (+ team members)                            */
/* ------------------------------------------------------------------ */

export function Profile({
  mode,
  code,
  onBack,
  onJoined,
}: {
  mode: GameMode;
  code: string;
  onBack: () => void;
  onJoined: (playerId: string) => void;
}) {
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState(AVATARS[0].id);
  const [members, setMembers] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [existing, setExisting] = useState<Player | null>(null);

  function join() {
    if (name.trim().length < 2) {
      setError("Please write a name with at least 2 letters.");
      return;
    }
    const list = members
      .split(/[,\n]/)
      .map((m) => m.trim())
      .filter(Boolean)
      .slice(0, 5);
    const res = addPlayer(code, { name: name.trim(), avatar: avatar as never, members: list });
    if (!res.ok) {
      setExisting(
        getSession(code)?.players.find(
          (p) => p.name.toLowerCase() === name.trim().toLowerCase(),
        ) ?? null,
      );
      setError(res.error);
      return;
    }
    onJoined(res.player.id);
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#eef2ff,#f8faff_60%)] pb-14">
      <div className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <Btn variant="soft" size="md" onClick={onBack}>
            ← Back
          </Btn>
          <Pill tone="indigo">STEP 3 · NAME AND AVATAR</Pill>
        </div>

        <Card className="mt-6">
          <H3>{mode === "team" ? "Choose your team name" : "Choose your nickname"}</H3>
          <Body className="mt-2">
            {mode === "team"
              ? "Write the name of your team. Use a friendly name, not your family name."
              : "Write a nickname. Use a fun name, not your family name."}
          </Body>
          <input
            value={name}
            onChange={(e) => {
              setName(e.target.value.slice(0, 22));
              setError(null);
            }}
            placeholder={mode === "team" ? "The Cyber Detectives" : "PixelHero"}
            aria-label="Name"
            className="t-h3 mt-4 w-full rounded-2xl border-2 border-indigo-200 px-4 py-3.5 font-black text-indigo-900 focus:border-indigo-500 focus:outline-none"
          />
          <p className="mt-2 text-[14px] font-bold text-slate-500">{name.length}/22 letters</p>

          {mode === "team" && (
            <div className="mt-5 rounded-3xl border-2 border-indigo-200 bg-indigo-50 p-4">
              <Body className="font-extrabold text-indigo-900">
                Team members (optional) — write their nicknames
              </Body>
              <Body className="mt-1">Separate the names with a comma.</Body>
              <textarea
                value={members}
                onChange={(e) => setMembers(e.target.value.slice(0, 160))}
                rows={2}
                placeholder="Sara, Omar, Lina"
                aria-label="Team members"
                className="t-body mt-3 w-full rounded-2xl border-2 border-indigo-200 bg-white px-4 py-3 font-semibold text-slate-800 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          )}

          <H3 className="mt-6">Choose your avatar</H3>
          <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-5">
            {AVATARS.map((a) => (
              <button
                key={a.id}
                onClick={() => setAvatar(a.id)}
                className={cn(
                  "flex flex-col items-center rounded-3xl border-2 bg-white p-2 transition",
                  avatar === a.id
                    ? "border-indigo-500 ring-4 ring-indigo-200"
                    : "border-slate-200 hover:border-indigo-400",
                )}
              >
                <PacketFace color={a.color} size={64} mood="cool" />
                <span className="mt-1 text-[15px] font-black text-indigo-800">{a.label}</span>
              </button>
            ))}
          </div>

          {error && (
            <div className="mt-5 space-y-4">
              <Feedback state="wrong" title="Please try again">
                {error}
              </Feedback>
              {existing && (
                <Btn full size="xl" variant="success" onClick={() => onJoined(existing.id)}>
                  ↩ CONTINUE AS “{existing.name}” →
                </Btn>
              )}
            </div>
          )}

          <Btn full size="xl" className="mt-6" onClick={join}>
            JOIN THE MISSION →
          </Btn>
          <p className="mt-3 text-center text-[14px] font-bold text-slate-400">
            Game code: {code} · No email needed
          </p>
        </Card>
      </div>
    </div>
  );
}
