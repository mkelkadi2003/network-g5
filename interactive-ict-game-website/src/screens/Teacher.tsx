import { useState } from "react";
import {
  createSession,
  deleteSession,
  exportResultsCSV,
  getSession,
  addPlayer,
  giveBonus,
  removePlayer,
  resetPlayerProgress,
  updateSession,
  useSharedDB,
} from "@/lib/store";
import type { GameMode, Player, Session } from "@/lib/types";
import { Btn, Card, H3, Body, Feedback, Pill, Progress } from "@/components/ui";
import { MISSION_POINTS, MISSION_TITLES } from "@/components/ui";
import { Avatar, NetworkBackground } from "@/components/illustrations";
import { BassamLogo, BassamMark } from "@/components/BrandLogo";
import { Leaderboard, Certificate } from "./Leaderboard";
import { cn } from "@/utils/cn";

type Tab = "game" | "players" | "answers" | "board" | "certs";

const AUTH_KEY = "irhq_teacher_auth";

export default function Teacher({ onHome }: { onHome: () => void }) {
  useSharedDB();
  const [authCode, setAuthCode] = useState<string | null>(() => {
    try {
      return sessionStorage.getItem(AUTH_KEY);
    } catch {
      return null;
    }
  });
  const session = authCode ? getSession(authCode) : undefined;

  if (session) {
    return <TeacherPanel key={session.code} session={session} onHome={onHome} onLogout={() => {
      try {
        sessionStorage.removeItem(AUTH_KEY);
      } catch { /* ignore */ }
      setAuthCode(null);
    }} />;
  }
  return <TeacherLogin onHome={onHome} onAuth={(code) => {
    try {
      sessionStorage.setItem(AUTH_KEY, code);
    } catch { /* ignore */ }
    setAuthCode(code);
  }} />;
}

/* ------------------------------------------------------------------ */
/* Login / create session                                             */
/* ------------------------------------------------------------------ */

function TeacherLogin({
  onHome,
  onAuth,
}: {
  onHome: () => void;
  onAuth: (code: string) => void;
}) {
  const [mode, setMode] = useState<"create" | "login">("create");
  const [newMode, setNewMode] = useState<GameMode>("team");
  const [teacherName, setTeacherName] = useState("");
  const [pin, setPin] = useState("");
  const [code, setCode] = useState("");
  const [pinLogin, setPinLogin] = useState("");
  const [error, setError] = useState<string | null>(null);

  function create() {
    if (teacherName.trim().length < 2) return setError("Please write your name.");
    if (!/^\d{4}$/.test(pin)) return setError("Your PIN must be 4 numbers, for example 1234.");
    setError(null);
    const s = createSession({ mode: newMode, teacherName: teacherName.trim(), teacherPin: pin });
    onAuth(s.code);
  }

  function login() {
    const s = getSession(code);
    if (!s) return setError("No session with that game code.");
    if (s.teacherPin !== pinLogin) return setError("Wrong PIN. Try again.");
    setError(null);
    onAuth(s.code);
  }

  return (
    <div className="relative min-h-screen bg-[radial-gradient(circle_at_top,#0f2557,#0b1a3a_70%)] pb-14">
      <NetworkBackground />
      <div className="relative mx-auto w-full max-w-2xl px-4 py-8 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <Btn variant="ghost" size="md" onClick={onHome}>
            ← Home
          </Btn>
          <Pill tone="cyan">TEACHER ONLY</Pill>
        </div>

        <div className="mt-5 text-center">
          <div className="mx-auto w-fit">
            <BassamMark size={78} />
          </div>
          <div className="mt-2 flex justify-center">
            <BassamLogo variant="light" size={38} showArabic />
          </div>
          <h1 className="t-h1 mt-3 font-black text-white">Teacher Dashboard</h1>
          <p className="t-body mt-2 font-bold text-indigo-200">
            Create a game, share the code, and watch your students learn.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <Btn variant={mode === "create" ? "primary" : "ghost"} onClick={() => setMode("create")}>
            ➕ New game
          </Btn>
          <Btn variant={mode === "login" ? "primary" : "ghost"} onClick={() => setMode("login")}>
            🔑 Open my game
          </Btn>
        </div>

        {mode === "create" ? (
          <Card tone="dark" className="mt-5">
            <H3 className="text-white">1. Choose the game mode</H3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {(["team", "solo"] as GameMode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => setNewMode(m)}
                  className={cn(
                    "rounded-3xl border-2 p-4 text-left transition",
                    newMode === m
                      ? "border-cyan-300 bg-cyan-400/20"
                      : "border-white/25 bg-white/5 hover:border-white/50",
                  )}
                >
                  <p className="t-h4 font-black text-white">
                    {m === "team" ? "🤝 TEAM BATTLE" : "🦸 SOLO HERO"}
                  </p>
                  <p className="t-small mt-1 font-bold text-indigo-200">
                    {m === "team"
                      ? "Teams play together and share points."
                      : "Every student plays alone."}
                  </p>
                </button>
              ))}
            </div>

            <H3 className="mt-6 text-white">2. Your name and PIN</H3>
            <Body className="mt-2 font-semibold text-indigo-100">
              The PIN protects your dashboard. Keep it private — students only need the game code.
            </Body>
            <input
              value={teacherName}
              onChange={(e) => setTeacherName(e.target.value.slice(0, 30))}
              placeholder="Mr. Ahmed"
              aria-label="Teacher name"
              className="t-h3 mt-3 w-full rounded-2xl border-2 border-white/30 bg-white/95 px-4 py-3 font-black text-indigo-900 focus:outline-none"
            />
            <input
              value={pin}
              inputMode="numeric"
              onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 4))}
              placeholder="4-digit PIN"
              aria-label="Teacher PIN"
              className="t-h3 mt-3 w-full rounded-2xl border-2 border-white/30 bg-white/95 px-4 py-3 font-black tracking-[0.4em] text-indigo-900 focus:outline-none"
            />

            {error && (
              <div className="mt-4">
                <Feedback state="wrong" title="Please check">
                  {error}
                </Feedback>
              </div>
            )}
            <Btn full size="xl" className="mt-5" onClick={create}>
              CREATE GAME SESSION →
            </Btn>
          </Card>
        ) : (
          <Card tone="dark" className="mt-5">
            <H3 className="text-white">Open an existing game</H3>
            <Body className="mt-2 font-semibold text-indigo-100">
              Write the game code and your teacher PIN.
            </Body>
            <input
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 5))}
              placeholder="GAME CODE"
              aria-label="Game code"
              className="t-h3 mt-3 w-full rounded-2xl border-2 border-white/30 bg-white/95 px-4 py-3 text-center font-black tracking-[0.4em] text-indigo-900 focus:outline-none"
            />
            <input
              value={pinLogin}
              inputMode="numeric"
              onChange={(e) => setPinLogin(e.target.value.replace(/\D/g, "").slice(0, 4))}
              placeholder="PIN"
              aria-label="Teacher PIN login"
              className="t-h3 mt-3 w-full rounded-2xl border-2 border-white/30 bg-white/95 px-4 py-3 text-center font-black tracking-[0.4em] text-indigo-900 focus:outline-none"
            />
            {error && (
              <div className="mt-4">
                <Feedback state="wrong" title="Cannot open">
                  {error}
                </Feedback>
              </div>
            )}
            <Btn full size="xl" className="mt-5" onClick={login}>
              OPEN DASHBOARD →
            </Btn>
          </Card>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Teacher panel                                                      */
/* ------------------------------------------------------------------ */

function TeacherPanel({
  session,
  onHome,
  onLogout,
}: {
  session: Session;
  onHome: () => void;
  onLogout: () => void;
}) {
  const [tab, setTab] = useState<Tab>("game");
  const [certFor, setCertFor] = useState<Player | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  if (certFor)
    return (
      <Certificate
        session={session}
        player={certFor}
        onBack={() => setCertFor(null)}
      />
    );

  const tabs: { id: Tab; label: string }[] = [
    { id: "game", label: "🎮 Game" },
    { id: "players", label: "👥 Players" },
    { id: "answers", label: "📝 Answers" },
    { id: "board", label: "🏆 Leaderboard" },
    { id: "certs", label: "🎓 Certificates" },
  ];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#eef2ff,#f8faff_60%)] pb-14">
      <div className="bg-gradient-to-r from-[#0b1a3a] via-[#1e3a8a] to-[#3b1d8a] pb-5">
        <div className="mx-auto w-full max-w-5xl px-4 pt-5 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="mb-1 flex items-center gap-2">
                <BassamMark size={30} />
                <p className="text-[14px] font-black uppercase tracking-wider text-[#E8C583]">
                  Al-Bassam Schools ICT
                </p>
              </div>
              <p className="text-[15px] font-black uppercase tracking-wider text-cyan-300">
                Teacher dashboard · {session.teacherName}
              </p>
              <p className="t-h3 font-black text-white">
                {session.mode === "team" ? "TEAM BATTLE" : "SOLO HERO"} · {session.players.length}{" "}
                {session.mode === "team" ? "teams" : "players"}
              </p>
            </div>
            <div className="flex gap-2">
              <Btn variant="ghost" size="md" onClick={onHome}>
                Home
              </Btn>
              <Btn variant="ghost" size="md" onClick={onLogout}>
                Log out
              </Btn>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4 rounded-3xl border-2 border-white/25 bg-white/10 p-4 backdrop-blur">
            <div>
              <p className="text-[15px] font-black uppercase tracking-wider text-cyan-300">
                Joining code
              </p>
              <p className="text-[42px] font-black leading-none tracking-[0.25em] text-white">
                {session.code}
              </p>
            </div>
            <p className="t-small max-w-xs font-bold text-indigo-100">
              Students choose their mode, type this code, then pick a name and avatar.
            </p>
            <Pill tone={session.status === "running" ? "green" : session.status === "paused" ? "gold" : "grey"}>
              {session.status === "running"
                ? "▶ GAME RUNNING"
                : session.status === "paused"
                  ? "⏸ PAUSED"
                  : "■ GAME ENDED"}
            </Pill>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-5xl px-4 pt-6 sm:px-6">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {tabs.map((t) => (
            <Btn
              key={t.id}
              size="md"
              variant={tab === t.id ? "primary" : "soft"}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </Btn>
          ))}
        </div>

        {notice && (
          <div className="mt-4">
            <Feedback state="info" title="Done">
              {notice}
            </Feedback>
          </div>
        )}

        <div className="mt-5 space-y-5">
          {tab === "game" && <GameTab session={session} setNotice={setNotice} />}
          {tab === "players" && <PlayersTab session={session} setNotice={setNotice} onCert={setCertFor} />}
          {tab === "answers" && <AnswersTab session={session} />}
          {tab === "board" && (
            <>
              <Leaderboard session={session} />
              <Card>
                <H3>Leaderboard tools</H3>
                <div className="mt-3 flex flex-wrap gap-3">
                  <Btn
                    variant="soft"
                    onClick={() => exportResultsCSV(session.code)}
                  >
                    ⬇ Export results (CSV)
                  </Btn>
                  <Btn
                    variant="soft"
                    onClick={() => setNotice("Tip: open a certificate and press Print certificate to print it.")}
                  >
                    ℹ️ Printing help
                  </Btn>
                </div>
              </Card>
            </>
          )}
          {tab === "certs" && <CertsTab session={session} onCert={setCertFor} />}
        </div>
      </div>
    </div>
  );
}

/* ---------------- GAME TAB ---------------- */

function GameTab({ session, setNotice }: { session: Session; setNotice: (s: string) => void }) {
  const [confirmEnd, setConfirmEnd] = useState(false);

  function toggleMission(m: number) {
    const next = session.locked.includes(m)
      ? session.locked.filter((x) => x !== m)
      : [...session.locked, m];
    updateSession(session.code, { locked: next });
  }

  return (
    <>
      <Card>
        <H3>Game control</H3>
        <div className="mt-4 flex flex-wrap gap-3">
          <Btn
            variant={session.status === "running" ? "soft" : "success"}
            onClick={() => {
              updateSession(session.code, { status: "running" });
              setNotice("The game is running. Students can play.");
            }}
          >
            ▶ Start game
          </Btn>
          <Btn
            variant="soft"
            onClick={() => {
              updateSession(session.code, { status: "paused" });
              setNotice("Game paused. Students see a waiting screen.");
            }}
          >
            ⏸ Pause game
          </Btn>
          <Btn
            variant={session.freeOrder ? "primary" : "soft"}
            onClick={() => {
              updateSession(session.code, { freeOrder: !session.freeOrder });
              setNotice(
                session.freeOrder
                  ? "Missions must now be completed in order."
                  : "Free order is ON: students can open any mission.",
              );
            }}
          >
            {session.freeOrder ? "🔓 Free order: ON" : "🔒 Free order: OFF"}
          </Btn>
          <Btn
            variant={session.revealAnswers ? "primary" : "soft"}
            onClick={() => {
              updateSession(session.code, { revealAnswers: !session.revealAnswers });
              setNotice(
                session.revealAnswers
                  ? "Correct answers are hidden again."
                  : "Correct answers are now revealed in the answers list.",
              );
            }}
          >
            {session.revealAnswers ? "👁 Answers revealed" : "🙈 Answers hidden"}
          </Btn>
          <Btn
            variant="soft"
            onClick={() => {
              exportResultsCSV(session.code);
              setNotice("Results exported as a CSV file.");
            }}
          >
            ⬇ Export results
          </Btn>
        </div>

        <div className="mt-6 rounded-3xl border-2 border-rose-200 bg-rose-50 p-4">
          <H3 className="text-rose-800">End the game</H3>
          <Body className="mt-1 font-semibold text-rose-900">
            Students will not be able to join or earn more points.
          </Body>
          {!confirmEnd ? (
            <Btn variant="danger" className="mt-3" onClick={() => setConfirmEnd(true)}>
              ■ End game
            </Btn>
          ) : (
            <div className="mt-3 flex flex-wrap gap-3">
              <Btn
                variant="danger"
                onClick={() => {
                  updateSession(session.code, { status: "ended" });
                  setConfirmEnd(false);
                  setNotice("Game ended.");
                }}
              >
                Yes, end the game
              </Btn>
              <Btn variant="soft" onClick={() => setConfirmEnd(false)}>
                Cancel
              </Btn>
            </div>
          )}
        </div>
      </Card>

      <Card>
        <H3>How the data is saved</H3>
        <div className="mt-3 space-y-2">
          <Body className="font-semibold text-slate-700">
            ✔ Scores save automatically — nothing is lost when a page refreshes.
          </Body>
          <Body className="font-semibold text-slate-700">
            ✔ Every open tab or device on this browser shares the same live game data (leaderboards and
            progress update by themselves).
          </Body>
          <Body className="font-semibold text-slate-700">
            ✔ Students only ever send answers to the game — they can never type points for themselves.
          </Body>
          <Body className="font-semibold text-slate-700">
            ✔ No student emails or personal data are collected, and no secret keys are shown in the
            student screens.
          </Body>
        </div>
      </Card>

      <Card>
        <H3>Mission locks</H3>
        <Body className="mt-1 font-semibold text-slate-600">
          Lock a mission to hide it from students. Unlock it to let them play. By default a mission opens
          when the previous one is finished.
        </Body>
        <div className="mt-4 space-y-3">
          {[1, 2, 3, 4, 5].map((m) => {
            const locked = session.locked.includes(m);
            return (
              <div
                key={m}
                className={cn(
                  "flex flex-wrap items-center gap-3 rounded-2xl border-2 p-3",
                  locked ? "border-slate-300 bg-slate-100" : "border-emerald-200 bg-emerald-50",
                )}
              >
                <span className="t-h4 w-10 text-center font-black text-indigo-500">{m}</span>
                <span className="t-body flex-1 font-extrabold text-indigo-900">
                  {MISSION_TITLES[m]}
                </span>
                <Pill tone="gold">{MISSION_POINTS[m]} pts</Pill>
                <Btn
                  size="md"
                  variant={locked ? "success" : "soft"}
                  onClick={() => toggleMission(m)}
                >
                  {locked ? "🔓 Unlock" : "🔒 Lock"}
                </Btn>
              </div>
            );
          })}
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <Btn
            variant="soft"
            onClick={() => updateSession(session.code, { locked: [], freeOrder: false })}
          >
            Reset to normal order
          </Btn>
          <Btn variant="soft" onClick={() => updateSession(session.code, { unlocked: [1, 2, 3, 4, 5] })}>
            Unlock all missions
          </Btn>
        </div>
      </Card>

      <Card>
        <H3>Class progress overview</H3>
        <div className="mt-4 space-y-3">
          {session.players.length === 0 && (
            <Body className="font-semibold text-slate-500">
              No students have joined yet. Share the code {session.code}.
            </Body>
          )}
          {session.players.map((p) => (
            <div key={p.id} className="flex flex-wrap items-center gap-3">
              <Avatar id={p.avatar} size={40} ring={false} />
              <span className="t-body w-40 shrink-0 truncate font-extrabold text-indigo-900">
                {p.name}
              </span>
              <span className="flex-1">
                <Progress value={p.points} max={700} />
              </span>
              <span className="t-small w-20 text-right font-black text-indigo-700">
                {p.points}/700
              </span>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}

/* ---------------- PLAYERS TAB ---------------- */

function PlayersTab({
  session,
  setNotice,
  onCert,
}: {
  session: Session;
  setNotice: (s: string) => void;
  onCert: (p: Player) => void;
}) {
  const [bonusFor, setBonusFor] = useState<string | null>(null);
  const [bonusAmount, setBonusAmount] = useState("10");

  function addDemo() {
    // handy for testing the leaderboard before class starts
    const demo = [
      { name: "Cyber Owls", avatar: "pixel", members: ["Sara", "Omar"] },
      { name: "Byte Tigers", avatar: "sparky", members: ["Lina", "Yusuf"] },
      { name: "Net Ninjas", avatar: "byte", members: ["Adam", "Noor"] },
    ];
    demo.forEach((d) => {
      addDemoPlayer(session.code, d.name, d.avatar, d.members);
    });
    setNotice("3 demo teams added. You can remove them any time.");
  }

  return (
    <>
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <H3>
            {session.mode === "team" ? "Teams and members" : "Students"} ({session.players.length})
          </H3>
          <Btn variant="soft" size="md" onClick={addDemo}>
            ➕ Add 3 demo teams (for testing)
          </Btn>
        </div>

        <div className="mt-4 space-y-4">
          {session.players.map((p) => {
            const done = Object.values(p.missions).filter((m) => m.completed).length;
            return (
              <div key={p.id} className="rounded-3xl border-2 border-indigo-100 bg-white p-4">
                <div className="flex flex-wrap items-center gap-3">
                  <Avatar id={p.avatar} size={52} ring={false} />
                  <div className="min-w-[160px] flex-1">
                    <p className="t-h4 font-black text-indigo-900">{p.name}</p>
                    {p.members.length > 0 && (
                      <p className="t-small font-bold text-slate-500">{p.members.join(", ")}</p>
                    )}
                    <p className="t-small mt-1 font-bold text-indigo-600">
                      {p.points} points · {done}/5 missions · {p.badges.length} badges
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Btn size="md" variant="success" onClick={() => setBonusFor(bonusFor === p.id ? null : p.id)}>
                      ⭐ Bonus
                    </Btn>
                    <Btn size="md" variant="soft" onClick={() => onCert(p)}>
                      🎓 Certificate
                    </Btn>
                    <Btn
                      size="md"
                      variant="soft"
                      onClick={() => {
                        resetPlayerProgress(session.code, p.id);
                        setNotice(`Progress reset for ${p.name}.`);
                      }}
                    >
                      ↻ Reset
                    </Btn>
                    <Btn
                      size="md"
                      variant="danger"
                      onClick={() => {
                        removePlayer(session.code, p.id);
                        setNotice(`${p.name} was removed.`);
                      }}
                    >
                      ✖ Remove
                    </Btn>
                  </div>
                </div>

                {bonusFor === p.id && (
                  <div className="mt-4 rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-3">
                    <Body className="font-extrabold text-emerald-900">Give bonus points to {p.name}</Body>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {[5, 10, 20, 50].map((n) => (
                        <Btn
                          key={n}
                          size="md"
                          variant={bonusAmount === String(n) ? "primary" : "soft"}
                          onClick={() => setBonusAmount(String(n))}
                        >
                          +{n}
                        </Btn>
                      ))}
                      <Btn
                        size="md"
                        variant="success"
                        onClick={() => {
                          giveBonus(session.code, p.id, Number(bonusAmount) || 0);
                          setBonusFor(null);
                          setNotice(`Bonus points given to ${p.name}.`);
                        }}
                      >
                        Give bonus
                      </Btn>
                    </div>
                  </div>
                )}

                <div className="mt-3 grid grid-cols-5 gap-2">
                  {[1, 2, 3, 4, 5].map((m) => {
                    const mp = p.missions[m];
                    return (
                      <div
                        key={m}
                        className={cn(
                          "rounded-xl border-2 p-2 text-center",
                          mp?.completed
                            ? "border-emerald-300 bg-emerald-50"
                            : mp
                              ? "border-amber-300 bg-amber-50"
                              : "border-slate-200 bg-slate-50",
                        )}
                      >
                        <p className="text-[14px] font-black text-slate-500">M{m}</p>
                        <p className="text-[15px] font-black text-indigo-800">
                          {mp?.points ?? 0}/{MISSION_POINTS[m]}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </>
  );
}

/* ---------------- ANSWERS TAB ---------------- */

function AnswersTab({ session }: { session: Session }) {
  const all = session.players.flatMap((p) =>
    p.answers.map((a) => ({ ...a, player: p.name, avatar: p.avatar })),
  );
  const sorted = all.sort((a, b) => b.at - a.at).slice(0, 60);

  return (
    <Card>
      <H3>Submitted answers</H3>
      <Body className="mt-1 font-semibold text-slate-600">
        The newest 60 answers from your class.
        {session.revealAnswers ? " Correct answers are shown." : " Correct answers are hidden."}
      </Body>
      <div className="mt-4">
        <Btn
          variant="soft"
          size="md"
          onClick={() => updateSession(session.code, { revealAnswers: !session.revealAnswers })}
        >
          {session.revealAnswers ? "🙈 Hide correct answers" : "👁 Reveal correct answers"}
        </Btn>
      </div>

      {sorted.length === 0 ? (
        <Body className="mt-4 font-semibold text-slate-500">No answers yet.</Body>
      ) : (
        <div className="mt-4 space-y-3">
          {sorted.map((a) => (
            <div
              key={a.id}
              className={cn(
                "rounded-2xl border-2 p-3",
                a.correct ? "border-emerald-200 bg-emerald-50" : "border-rose-200 bg-rose-50",
              )}
            >
              <div className="flex flex-wrap items-center gap-2">
                <Avatar id={a.avatar} size={34} ring={false} />
                <span className="t-body font-extrabold text-indigo-900">{a.player}</span>
                <Pill tone="grey">Mission {a.mission}</Pill>
                <span className="t-small font-bold text-slate-500">{a.taskName}</span>
                <span className="ml-auto">{a.correct ? "✅" : "❌"}</span>
              </div>
              <p className="t-small mt-2 font-bold text-slate-700">
                Answer: {a.answer}
                {session.revealAnswers && a.correctAnswer ? ` · Correct: ${a.correctAnswer}` : ""}
              </p>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}

/* ---------------- CERTIFICATES TAB ---------------- */

function CertsTab({ session, onCert }: { session: Session; onCert: (p: Player) => void }) {
  return (
    <>
      <Card>
        <H3>Generate certificates</H3>
        <Body className="mt-1 font-semibold text-slate-600">
          Tap a name to open the printable Internet Hero Certificate.
        </Body>
        <div className="mt-4 space-y-3">
          {session.players.map((p) => (
            <div
              key={p.id}
              className="flex flex-wrap items-center gap-3 rounded-2xl border-2 border-indigo-100 bg-white p-3"
            >
              <Avatar id={p.avatar} size={44} ring={false} />
              <span className="t-body flex-1 font-extrabold text-indigo-900">{p.name}</span>
              <Pill tone="gold">{p.points} points</Pill>
              <Btn size="md" onClick={() => onCert(p)}>
                🎓 Open certificate
              </Btn>
            </div>
          ))}
          {session.players.length === 0 && (
            <Body className="font-semibold text-slate-500">
              Nobody has joined yet, so there are no certificates.
            </Body>
          )}
        </div>
      </Card>
      <Card>
        <H3>Danger zone</H3>
        <Body className="mt-1 font-semibold text-slate-600">
          Delete this game session and all of its scores. This cannot be undone.
        </Body>
        <Btn
          variant="danger"
          className="mt-3"
          onClick={() => {
            deleteSession(session.code);
            window.location.reload();
          }}
        >
          🗑 Delete session {session.code}
        </Btn>
      </Card>
    </>
  );
}

/* helper: demo players (uses the public store API) */
function addDemoPlayer(code: string, name: string, avatar: string, members: string[]) {
  const res = addPlayer(code, { name, avatar: avatar as never, members });
  if (res.ok) giveBonus(code, res.player.id, Math.floor(Math.random() * 5) * 10);
}
