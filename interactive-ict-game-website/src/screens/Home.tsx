import { Btn, Card, H1 } from "@/components/ui";
import { NetworkBackground, PacketFace } from "@/components/illustrations";
import { BassamLogo } from "@/components/BrandLogo";

export default function Home({
  onPlay,
  onHow,
  onTeacher,
  resume,
}: {
  onPlay: () => void;
  onHow: () => void;
  onTeacher: () => void;
  resume?: { name: string; code: string } | null;
}) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_20%_10%,#1e3a8a_0%,#0b1a3a_45%,#0a0f2c_100%)]">
      <NetworkBackground />
      {/* floating packets */}
      <div className="pointer-events-none absolute inset-0">
        <div className="animate-float absolute left-[6%] top-[18%] opacity-90">
          <PacketFace color="#22d3ee" size={64} />
        </div>
        <div className="animate-float absolute right-[8%] top-[12%] opacity-90" style={{ animationDelay: "1.2s" }}>
          <PacketFace color="#a855f7" size={54} />
        </div>
        <div className="animate-float absolute right-[16%] bottom-[16%] opacity-80" style={{ animationDelay: "0.6s" }}>
          <PacketFace color="#34d399" size={48} />
        </div>
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-4xl flex-col items-center justify-center px-4 py-10 sm:px-6">
        {/* school branding */}
        <div className="mb-6 flex w-full flex-wrap items-center justify-between gap-3">
          <BassamLogo variant="light" size={60} showTagline />
          <span className="rounded-full border-2 border-white/20 bg-white/10 px-4 py-2 text-[14px] font-black uppercase tracking-[0.18em] text-cyan-200 backdrop-blur">
            ICT Department
          </span>
        </div>

        <div className="animate-pop rounded-full border-2 border-white/25 bg-white/10 px-5 py-2 backdrop-blur">
          <p className="text-[15px] font-black uppercase tracking-[0.2em] text-cyan-200">
            Grade 6 · ICT Game
          </p>
        </div>

        <H1 className="mt-5 text-center">
          INTERNET RESCUE <span className="text-cyan-300">HQ</span>
        </H1>
        <p className="t-h3 mt-2 text-center font-black tracking-wide text-violet-200">
          THE GREAT DATA PACKET ADVENTURE
        </p>

        <Card tone="dark" className="mt-8 w-full">
          <p className="text-[15px] font-black uppercase tracking-widest text-amber-300">
            Emergency message 🚨
          </p>
          <div className="mt-3 space-y-3">
            <p className="t-instr font-bold text-white">
              Emergency! The Internet Control Center needs your help!
            </p>
            <p className="t-body font-semibold text-indigo-100">
              Data packets are lost, network connections are confused, and a mysterious imposter is hiding
              among the packets.
            </p>
            <p className="t-body font-semibold text-indigo-100">
              Become an <strong className="text-cyan-300">Internet Detective</strong> and complete five
              missions to save the Internet!
            </p>
          </div>
        </Card>

        {resume && (
          <button
            onClick={onPlay}
            className="animate-glow mt-6 w-full rounded-3xl border-2 border-cyan-300/60 bg-cyan-400/15 p-4 text-left backdrop-blur transition hover:bg-cyan-400/25"
          >
            <p className="text-[15px] font-black uppercase tracking-wider text-cyan-200">
              Welcome back, {resume.name}!
            </p>
            <p className="t-body font-bold text-white">
              Tap here to continue your rescue mission (game code {resume.code}).
            </p>
          </button>
        )}

        <div className="mt-8 grid w-full gap-4 sm:grid-cols-3">
          <Btn size="xl" onClick={onPlay} className="animate-glow">
            ▶ START GAME
          </Btn>
          <Btn size="xl" variant="ghost" onClick={onHow}>
            ❓ HOW TO PLAY
          </Btn>
          <Btn size="xl" variant="dark" onClick={onTeacher}>
            🧑‍🏫 TEACHER DASHBOARD
          </Btn>
        </div>

        <p className="t-small mt-8 text-center font-bold text-indigo-300">
          5 missions · 700 points · 5 badges · 1 certificate
        </p>

        <div className="mt-6 flex flex-col items-center gap-1">
          <BassamLogo variant="light" size={38} showArabic={false} />
          <p className="text-[14px] font-bold text-indigo-300">
            Grade 6 ICT · Al-Bassam Schools
          </p>
        </div>
      </div>
    </div>
  );
}
