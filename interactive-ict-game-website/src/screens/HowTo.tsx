import { Btn, Card, H3, Body, Pill } from "@/components/ui";
import { NetworkBackground } from "@/components/illustrations";
import { BassamCredit } from "@/components/BrandLogo";

const STEPS = [
  { emoji: "🎮", title: "Choose your game mode", text: "Team Battle (with your team) or Solo Hero (by yourself)." },
  { emoji: "🔑", title: "Enter your game code", text: "Your teacher will show you 5 letters and numbers." },
  { emoji: "🙂", title: "Choose your name and avatar", text: "Pick a friendly nickname and a data packet character." },
  { emoji: "🗺️", title: "Open your first mission", text: "Tap Mission 1 on the mission map." },
  { emoji: "📖", title: "Read and complete the activity", text: "Every mission explains first, then you play." },
  { emoji: "⭐", title: "Earn points and badges", text: "Correct answers give points. Badges are yours forever!" },
  { emoji: "🔓", title: "Unlock the next mission", text: "Finish a mission to open the next one." },
];

export default function HowTo({ onBack, onPlay }: { onBack: () => void; onPlay: () => void }) {
  return (
    <div className="relative min-h-screen bg-[radial-gradient(circle_at_top,#1e3a8a,#0b1a3a_70%)] pb-14">
      <NetworkBackground />
      <div className="relative mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <Btn variant="ghost" size="md" onClick={onBack}>
            ← Home
          </Btn>
          <Pill tone="cyan">HOW TO PLAY</Pill>
        </div>

        <h1 className="t-h1 mt-5 font-black text-white">7 easy steps</h1>
        <p className="t-body mt-2 font-bold text-indigo-200">
          Follow the steps one by one. Ask your teacher only if you are stuck!
        </p>

        <div className="mt-6 space-y-4">
          {STEPS.map((s, i) => (
            <Card key={s.title} tone="dark" className="flex items-start gap-4 p-4 sm:p-5">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-indigo-600 text-[30px] shadow-lg">
                {s.emoji}
              </span>
              <div className="min-w-0">
                <p className="text-[15px] font-black uppercase tracking-wider text-cyan-300">
                  Step {i + 1}
                </p>
                <H3 className="text-white">{s.title}</H3>
                <Body className="mt-1 font-semibold text-indigo-100">{s.text}</Body>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Card tone="dark">
            <H3 className="text-white">💡 Good to know</H3>
            <Body className="mt-2 font-semibold text-indigo-100">
              Your points are saved automatically. If the page refreshes, just enter the same game code
              and the same name to continue.
            </Body>
          </Card>
          <Card tone="dark">
            <H3 className="text-white">🏅 Your goal</H3>
            <Body className="mt-2 font-semibold text-indigo-100">
              Finish all 5 missions to earn 700 points, 5 badges and your Internet Hero Certificate.
            </Body>
          </Card>
        </div>

        <Btn full size="xl" className="mt-8" onClick={onPlay}>
          I AM READY — LET&apos;S PLAY →
        </Btn>

        <div className="mt-6 flex justify-center">
          <BassamCredit />
        </div>
      </div>
    </div>
  );
}
