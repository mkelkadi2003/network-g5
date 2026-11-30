import { Avatar, PacketFace } from "@/components/illustrations";
import { BassamLogo, BassamMark } from "@/components/BrandLogo";
import { Btn, Card, H3, Body, Pill, Progress } from "@/components/ui";
import { rankFor } from "@/lib/content";
import type { Player, Session } from "@/lib/types";
import { cn } from "@/utils/cn";

const MEDALS = ["🥇", "🥈", "🥉"];

export function Leaderboard({
  session,
  highlightId,
  onBack,
  title,
}: {
  session: Session;
  highlightId?: string;
  onBack?: () => void;
  title?: string;
}) {
  const sorted = [...session.players].sort(
    (a, b) => b.points - a.points || a.joinedAt - b.joinedAt,
  );
  const max = Math.max(1, ...sorted.map((p) => p.points));

  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <H3>{title ?? (session.mode === "team" ? "Team Leaderboard" : "Player Leaderboard")}</H3>
        <Pill tone="indigo">{session.players.length} {session.mode === "team" ? "teams" : "players"}</Pill>
      </div>

      {sorted.length === 0 ? (
        <Body className="mt-4">Nobody has joined yet.</Body>
      ) : (
        <div className="mt-4 space-y-3">
          {sorted.map((p, i) => (
            <div
              key={p.id}
              className={cn(
                "flex flex-wrap items-center gap-3 rounded-3xl border-2 p-3 sm:p-4",
                p.id === highlightId
                  ? "border-indigo-500 bg-indigo-50 ring-4 ring-indigo-200"
                  : i === 0
                    ? "border-amber-300 bg-gradient-to-r from-amber-50 to-white"
                    : i === 1
                      ? "border-slate-300 bg-slate-50"
                      : i === 2
                        ? "border-orange-200 bg-orange-50"
                        : "border-slate-200 bg-white",
              )}
            >
              <span className="t-h3 w-12 shrink-0 text-center font-black text-slate-500">
                {MEDALS[i] ?? `#${i + 1}`}
              </span>
              <Avatar id={p.avatar} size={50} ring={false} />
              <div className="min-w-[150px] flex-1">
                <p className="t-h4 font-black text-indigo-900">{p.name}</p>
                {p.members.length > 0 && (
                  <p className="t-small font-bold text-slate-500">{p.members.join(", ")}</p>
                )}
                <div className="mt-1.5">
                  <Progress value={p.points} max={max} />
                </div>
              </div>
              <div className="text-right">
                <p className="t-h3 font-black text-indigo-800">{p.points}</p>
                <p className="text-[14px] font-bold text-slate-500">
                  {Object.values(p.missions).filter((m) => m.completed).length}/5 missions
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {onBack && (
        <Btn full className="mt-5" variant="soft" onClick={onBack}>
          ← Back
        </Btn>
      )}
    </Card>
  );
}

export function LeaderboardScreen({
  session,
  player,
  onBack,
}: {
  session: Session;
  player: Player;
  onBack: () => void;
}) {
  const rank = [...session.players].sort((a, b) => b.points - a.points).findIndex((p) => p.id === player.id) + 1;
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#eef2ff,#f8faff_60%)] pb-14">
      <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
        <Btn variant="soft" size="md" onClick={onBack}>
          ← Mission Map
        </Btn>
        <h1 className="t-h1 mt-4 font-black text-indigo-900">🏆 Leaderboard</h1>
        <p className="t-body mt-1 font-semibold text-slate-600">
          Scores update automatically during the game. You are number{" "}
          <strong>{rank || "-"}</strong> right now.
        </p>
        <div className="mt-5">
          <Leaderboard session={session} highlightId={player.id} />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Certificate                                                         */
/* ------------------------------------------------------------------ */

export function Certificate({
  session,
  player,
  onBack,
}: {
  session: Session;
  player: Player;
  onBack: () => void;
}) {
  const today = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const missionsDone = Object.values(player.missions).filter((m) => m.completed).length;
  const rank = rankFor(player.points);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#eef2ff,#f8faff_60%)] pb-14">
      <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
        <div className="flex flex-wrap gap-3">
          <Btn variant="soft" size="md" onClick={onBack}>
            ← Mission Map
          </Btn>
          <Btn variant="success" size="md" onClick={() => window.print()}>
            🖨️ Print certificate
          </Btn>
        </div>

        <div
          id="certificate-print"
          className="mt-5 rounded-[2rem] border-[10px] border-double border-indigo-700 bg-white p-6 shadow-2xl sm:p-10"
        >
          <div className="text-center">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-indigo-100 pb-4 text-left">
              <BassamLogo variant="dark" size={56} showArabic />
              <div className="text-right">
                <p className="text-[14px] font-black uppercase tracking-[0.2em] text-indigo-500">
                  Internet Rescue HQ
                </p>
                <p className="text-[14px] font-bold text-slate-500">Grade 6 · ICT</p>
              </div>
            </div>

            <div className="mx-auto mt-5 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-amber-500 text-[46px] shadow-lg">
              {rank.emoji}
            </div>
            <p className="mt-4 text-[15px] font-black uppercase tracking-[0.3em] text-indigo-500">
              Internet Hero Certificate
            </p>
            <h1 className="t-h1 mt-2 font-black text-indigo-900">INTERNET HERO CERTIFICATE</h1>
            <div className="mx-auto mt-4 h-1 w-40 rounded bg-gradient-to-r from-cyan-400 to-violet-500" />

            <p className="t-body mt-6 font-semibold text-slate-600">
              This certificate is awarded to:
            </p>
            <p className="mt-2 text-[34px] font-black leading-tight text-indigo-800">{player.name}</p>
            {player.members.length > 0 && (
              <p className="t-small mt-1 font-bold text-slate-500">
                Team members: {player.members.join(", ")}
              </p>
            )}

            <p className="t-h3 mx-auto mt-5 max-w-xl font-extrabold text-slate-700">
              For successfully completing the Internet Rescue Mission — The Great Data Packet Adventure.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              <CertStat label="FINAL SCORE" value={`${player.points} / 700`} />
              <CertStat label="MISSIONS COMPLETED" value={`${missionsDone} / 5`} />
              <CertStat label="FINAL RANK" value={rank.label} />
            </div>

            {player.badges.length > 0 && (
              <div className="mt-6">
                <p className="text-[15px] font-black uppercase tracking-wider text-indigo-500">
                  Badges earned
                </p>
                <div className="mt-2 flex flex-wrap justify-center gap-2">
                  {player.badges.map((b) => (
                    <span
                      key={b}
                      className="rounded-full bg-amber-100 px-4 py-2 text-[16px] font-black text-amber-900"
                    >
                      🏅 {b}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-end justify-between gap-6 text-left">
              <div>
                <p className="text-[34px]">🖋️</p>
                <p className="t-small font-black text-slate-700">{session.teacherName}</p>
                <p className="t-small font-bold text-slate-500">Teacher</p>
              </div>
              <div className="text-right">
                <p className="t-small font-black text-slate-700">{today}</p>
                <p className="t-small font-bold text-slate-500">Date</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 border-t-2 border-indigo-100 pt-4">
              <BassamMark size={30} />
              <p className="text-[14px] font-bold text-slate-500">
                Al-Bassam Schools · مدارس البسام · Game code {session.code} ·{" "}
                {session.mode === "team" ? "Team Battle" : "Solo Hero"} mode
              </p>
            </div>
          </div>
        </div>

        <Card className="mt-6">
          <div className="flex flex-wrap items-center gap-4">
            <PacketFace color="#34d399" size={72} mood="cool" />
            <Body className="flex-1 font-semibold">
              {missionsDone === 5
                ? "Wow! You finished every mission. The Internet is safe again because of you!"
                : `You have finished ${missionsDone} of 5 missions. Complete the rest to reach 700 points!`}
            </Body>
          </div>
        </Card>
      </div>
    </div>
  );
}

function CertStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border-2 border-indigo-100 bg-indigo-50 p-3">
      <p className="text-[14px] font-black uppercase tracking-wider text-indigo-500">{label}</p>
      <p className="t-h4 font-black text-indigo-900">{value}</p>
    </div>
  );
}
