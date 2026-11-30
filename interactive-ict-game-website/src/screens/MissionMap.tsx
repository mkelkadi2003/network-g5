import { Avatar, NetworkBackground, PacketFace } from "@/components/illustrations";
import { Btn, Card, H3, Body, Pill, Progress } from "@/components/ui";
import { MISSION_POINTS, MISSION_TITLES } from "@/components/ui";
import { rankFor } from "@/lib/content";
import type { Player, Session } from "@/lib/types";
import { cn } from "@/utils/cn";

/* ------------------------------------------------------------------ */
/* Lobby / waiting room                                                */
/* ------------------------------------------------------------------ */

export function Lobby({
  session,
  player,
  onEnter,
  onLeave,
}: {
  session: Session;
  player: Player;
  onEnter: () => void;
  onLeave: () => void;
}) {
  const paused = session.status === "paused";
  const waiting = session.status === "lobby";
  return (
    <div className="relative min-h-screen bg-[radial-gradient(circle_at_top,#1e3a8a,#0b1a3a_70%)] pb-14">
      <NetworkBackground />
      <div className="relative mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <Pill tone="cyan">GAME CODE: {session.code}</Pill>
          <Btn variant="ghost" size="md" onClick={onLeave}>
            Leave
          </Btn>
        </div>

        <div className="mt-6 text-center">
          <div className="animate-float mx-auto w-fit">
            <PacketFace color="#5b8cff" size={110} mood="happy" />
          </div>
          <h1 className="t-h1 mt-4 font-black text-white">
            {paused ? "The game is paused ⏸" : waiting ? "You are in! 🎉" : "You are in! 🎉"}
          </h1>
          <p className="t-h3 mt-2 font-black text-cyan-300">
            {session.mode === "team" ? "TEAM BATTLE" : "SOLO HERO"}
          </p>
          <p className="t-body mx-auto mt-3 max-w-xl font-bold text-indigo-100">
            {paused
              ? "Please wait. Your teacher paused the game. This page will continue automatically when the game starts again."
              : waiting
                ? "Please wait for your teacher to start the game. Watch this screen."
                : `Hello ${player.name}! You are ready to start your rescue mission.`}
          </p>
        </div>

        <Card tone="dark" className="mt-6">
          <H3 className="text-white">
            {session.mode === "team" ? "Teams in this game" : "Players in this game"} (
            {session.players.length})
          </H3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {session.players.map((p) => (
              <div
                key={p.id}
                className={cn(
                  "flex items-center gap-3 rounded-2xl border-2 p-3",
                  p.id === player.id ? "border-cyan-300 bg-cyan-400/15" : "border-white/20 bg-white/5",
                )}
              >
                <Avatar id={p.avatar} size={46} ring={false} />
                <div className="min-w-0">
                  <p className="t-h4 truncate font-black text-white">{p.name}</p>
                  <p className="t-small font-bold text-cyan-200">
                    {p.members.length ? p.members.join(", ") : `${p.points} points`}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Btn
          full
          size="xl"
          className="mt-6"
          variant={paused || waiting ? "ghost" : "primary"}
          disabled={paused || waiting}
          onClick={onEnter}
        >
          {paused || waiting ? "PLEASE WAIT…" : "🗺️ ENTER THE MISSION MAP →"}
        </Btn>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Mission map                                                         */
/* ------------------------------------------------------------------ */

const MISSION_ICONS: Record<number, { emoji: string; color: string }> = {
  1: { emoji: "🏫", color: "from-sky-400 to-blue-600" },
  2: { emoji: "📦", color: "from-cyan-400 to-teal-600" },
  3: { emoji: "🔎", color: "from-violet-400 to-indigo-600" },
  4: { emoji: "🦸", color: "from-amber-400 to-orange-600" },
  5: { emoji: "🎯", color: "from-pink-400 to-rose-600" },
};

export function MissionMap({
  session,
  player,
  onOpen,
  onLeaderboard,
  onCertificate,
  onLeave,
}: {
  session: Session;
  player: Player;
  onOpen: (mission: number) => void;
  onLeaderboard: () => void;
  onCertificate: () => void;
  onLeave: () => void;
}) {
  const completed = Object.values(player.missions).filter((m) => m.completed).length;
  const rank = rankFor(player.points);

  function statusOf(m: number): "done" | "open" | "locked" {
    const done = !!player.missions[m]?.completed;
    if (done) return "done";
    if (session.locked.includes(m)) return "locked";
    if (session.freeOrder || session.unlocked.includes(m)) return "open";
    if (m === 1) return "open";
    if (player.missions[m - 1]?.completed) return "open";
    return "locked";
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#eef2ff,#f8faff_60%)] pb-16">
      {/* top bar */}
      <div className="bg-gradient-to-r from-[#0b1a3a] via-[#1e3a8a] to-[#3b1d8a] pb-6">
        <div className="mx-auto w-full max-w-4xl px-4 pt-5 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Avatar id={player.avatar} size={58} />
              <div>
                <p className="text-[15px] font-black uppercase tracking-wider text-cyan-300">
                  {session.mode === "team" ? "TEAM" : "PLAYER"} · CODE {session.code}
                </p>
                <p className="t-h3 font-black text-white">{player.name}</p>
              </div>
            </div>
            <Btn variant="ghost" size="md" onClick={onLeave}>
              Exit game
            </Btn>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <StatBox label="TOTAL POINTS" value={`${player.points}`} tone="gold" />
            <StatBox label="MISSIONS DONE" value={`${completed}/5`} tone="cyan" />
            <StatBox label="BADGES" value={`${player.badges.length}/5`} tone="violet" />
            <StatBox label="RANK" value={`${rank.emoji} ${rank.label}`} tone="slate" small />
          </div>
          <div className="mt-4">
            <div className="flex items-center gap-3">
              <Progress value={player.points} max={700} />
              <span className="text-[15px] font-black text-white">{player.points}/700</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-4xl px-4 pt-6 sm:px-6">
        <h1 className="t-h2 font-black text-indigo-900">Your Mission Map</h1>
        <p className="t-body mt-1 font-semibold text-slate-600">
          Open a mission and follow the steps. Finish a mission to unlock the next one.
        </p>

        <div className="mt-5 space-y-4">
          {[1, 2, 3, 4, 5].map((m) => {
            const st = statusOf(m);
            const icon = MISSION_ICONS[m];
            return (
              <div
                key={m}
                className={cn(
                  "flex flex-wrap items-center gap-4 rounded-[2rem] border-2 p-4 shadow-lg transition sm:p-5",
                  st === "done"
                    ? "border-emerald-300 bg-emerald-50"
                    : st === "open"
                      ? "border-indigo-200 bg-white hover:border-indigo-400"
                      : "border-slate-200 bg-slate-100",
                )}
              >
                <div
                  className={cn(
                    "flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br text-[36px] shadow-lg",
                    icon.color,
                    st === "locked" && "grayscale",
                  )}
                >
                  {st === "locked" ? "🔒" : icon.emoji}
                </div>
                <div className="min-w-[200px] flex-1">
                  <p className="text-[15px] font-black uppercase tracking-wider text-indigo-500">
                    MISSION {m}
                  </p>
                  <p className="t-h4 font-black text-indigo-900">{MISSION_TITLES[m]}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {st === "done" ? (
                      <>
                        <Pill tone="green">✓ Completed</Pill>
                        <Pill tone="gold">
                          {player.missions[m]?.points ?? 0}/{MISSION_POINTS[m]} points
                        </Pill>
                      </>
                    ) : st === "open" ? (
                      <>
                        <Pill tone="cyan">Available now</Pill>
                        <Pill tone="gold">{MISSION_POINTS[m]} points</Pill>
                      </>
                    ) : (
                      <>
                        <Pill tone="grey">Locked</Pill>
                        <Pill tone="grey">Finish mission {m - 1} first</Pill>
                      </>
                    )}
                  </div>
                </div>
                <Btn
                  size="lg"
                  variant={st === "done" ? "success" : "primary"}
                  disabled={st === "locked"}
                  onClick={() => onOpen(m)}
                >
                  {st === "done" ? "PLAY AGAIN" : st === "open" ? "OPEN →" : "LOCKED"}
                </Btn>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Btn size="xl" variant="dark" onClick={onLeaderboard}>
            🏆 LEADERBOARD
          </Btn>
          <Btn size="xl" variant="success" onClick={onCertificate}>
            🎓 MY CERTIFICATE
          </Btn>
        </div>

        {player.badges.length > 0 && (
          <Card className="mt-6">
            <H3>Your badges</H3>
            <div className="mt-3 flex flex-wrap gap-2">
              {player.badges.map((b) => (
                <Pill key={b} tone="gold">
                  🏅 {b}
                </Pill>
              ))}
            </div>
          </Card>
        )}

        {session.status === "paused" && (
          <Card className="mt-6 border-amber-300 bg-amber-50">
            <Body className="font-extrabold text-amber-800">
              ⏸ Your teacher paused the game. You can still practise, but new points will count.
            </Body>
          </Card>
        )}
      </div>
    </div>
  );
}

function StatBox({
  label,
  value,
  tone,
  small,
}: {
  label: string;
  value: string;
  tone: "gold" | "cyan" | "violet" | "slate";
  small?: boolean;
}) {
  const tones = {
    gold: "from-amber-400 to-orange-500",
    cyan: "from-cyan-400 to-teal-500",
    violet: "from-violet-400 to-indigo-500",
    slate: "from-slate-500 to-slate-700",
  };
  return (
    <div className={cn("rounded-2xl bg-gradient-to-br p-[2px]", tones[tone])}>
      <div className="rounded-[14px] bg-[#0b1a3a] px-3 py-2">
        <p className="text-[14px] font-black uppercase tracking-wider text-indigo-300">{label}</p>
        <p className={cn("font-black text-white", small ? "text-[16px]" : "t-h3")}>{value}</p>
      </div>
    </div>
  );
}
