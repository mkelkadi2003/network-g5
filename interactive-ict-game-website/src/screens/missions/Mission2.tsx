import { useEffect, useState } from "react";
import { useCompleteWhenDone, useLogAnswer, useMissionProgress } from "@/lib/hooks";
import type { Player, Session } from "@/lib/types";
import { MissionShell, TeachCard, BigAnswer } from "@/components/mission";
import { Btn, Card, H3, Body, Feedback, Pill, Progress, Steps } from "@/components/ui";
import { DeviceArt, PacketFace } from "@/components/illustrations";
import { cn } from "@/utils/cn";

type Stage = "story" | "learn" | "map" | "sim" | "repair" | "done";

const CONCEPTS = [
  {
    key: "sender",
    title: "1. SENDER",
    text: "The sender creates the message and sends it. It can be your computer, a tablet or a phone.",
  },
  {
    key: "packet",
    title: "2. DATA PACKET",
    text: "A data packet is a small piece of information sent through a network. Big messages are cut into small packets.",
  },
  {
    key: "switch",
    title: "3. SWITCH",
    text: "A switch connects devices in the same local network, for example all the computers in your lab.",
  },
  {
    key: "router",
    title: "4. ROUTER",
    text: "A router forwards data between different networks. It is the door from your network to the world.",
  },
  {
    key: "internet",
    title: "5. INTERNET",
    text: "The Internet connects networks around the world. It is made of millions of cables and devices.",
  },
  {
    key: "receiver",
    title: "6. RECEIVER",
    text: "The receiver gets the packets and puts them back together in the right order. Now the message can be read!",
  },
];

const ROUTE = ["switch", "router", "internet"];
const NODE_POS = [5, 27, 49, 71, 93];

export default function Mission2({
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
  const { award, allDone } = useMissionProgress(session, player, 2);
  useCompleteWhenDone(session, player, 2, allDone);
  const log = useLogAnswer(session, player);
  const [stage, setStage] = useState<Stage>("story");

  /* learn pager */
  const [cIdx, setCIdx] = useState(0);

  /* simulation state */
  const [msg, setMsg] = useState("HELLO FRIEND");
  const [simStep, setSimStep] = useState(0); // 0 write, 1 route, 2 send, 3 rebuild, 4 done
  const [slots, setSlots] = useState<(string | null)[]>([null, null, null]);
  const [picked, setPicked] = useState<string | null>(null);
  const [simMsg, setSimMsg] = useState("");
  const [traveling, setTraveling] = useState<{ pkt: number; hop: number } | null>(null);
  const [delivered, setDelivered] = useState<number[]>([]);
  const [rebuild, setRebuild] = useState<number[]>([]);
  const [shake, setShake] = useState(false);
  const [note, setNote] = useState<{ state: "correct" | "wrong" | "info"; title: string; body: string } | null>(
    null,
  );

  const packets = ["", "", ""];
  if (simMsg) {
    const len = simMsg.length;
    const size = Math.max(1, Math.ceil(len / 3));
    packets[0] = simMsg.slice(0, size);
    packets[1] = simMsg.slice(size, size * 2);
    packets[2] = simMsg.slice(size * 2, len);
  }

  useEffect(() => {
    if (!traveling) return;
    const t = setTimeout(() => {
      if (traveling.hop < 4) setTraveling({ ...traveling, hop: traveling.hop + 1 });
      else {
        setDelivered((d) => (d.includes(traveling.pkt) ? d : [...d, traveling.pkt]));
        setTraveling(null);
      }
    }, 750);
    return () => clearTimeout(t);
  }, [traveling]);

  function resetSim() {
    setSimStep(0);
    setSlots([null, null, null]);
    setPicked(null);
    setSimMsg("");
    setTraveling(null);
    setDelivered([]);
    setRebuild([]);
    setNote(null);
  }

  function placeDevice(slotIdx: number) {
    if (slots[slotIdx]) return;
    if (!picked) {
      setNote({ state: "info", title: "Pick a device first", body: "Tap a device in the blue box, then tap an empty space." });
      return;
    }
    if (ROUTE[slotIdx] === picked) {
      const next = [...slots];
      next[slotIdx] = picked;
      setSlots(next);
      setPicked(null);
      setNote({
        state: "correct",
        title: "Correct!",
        body:
          picked === "switch"
            ? "The switch is first. It takes the packet from the sender inside the local network."
            : picked === "router"
              ? "The router is next. It sends the packet out of the local network to another network."
              : "The Internet carries the packet across the world to the receiver's network.",
      });
      if (next.every(Boolean)) {
        setTimeout(() => setSimStep(2), 500);
      }
    } else {
      setNote({
        state: "wrong",
        title: "Not the right place",
        body:
          picked === "switch"
            ? "A switch works inside one local network, so it comes before the router."
            : picked === "router"
              ? "The router sends data OUT of your network, so it must come after the switch."
              : "The Internet is the big road between networks. It comes after the router.",
      });
      setPicked(null);
    }
  }

  /* ------------------------------------------------ STORY */
  if (stage === "story")
    return (
      <MissionShell session={session} player={player} mission={2} stepLabel="The story" onExit={onExit}>
        <Card className="text-center">
          <div className="animate-float mx-auto w-fit">
            <PacketFace color="#f59e0b" size={120} mood="sad" />
          </div>
          <h2 className="t-h2 mt-4 font-black text-indigo-900">
            A message needs to travel from one computer to another.
          </h2>
          <p className="t-h3 mt-3 font-extrabold text-rose-600">But the data is lost!</p>
          <Body className="mx-auto mt-4 max-w-2xl">
            Can you help deliver it? You will learn the 6 helpers that carry every message on the
            Internet.
          </Body>
          <div className="mt-6 text-left">
            <Steps
              items={[
                "Learn the 6 network helpers.",
                "See the network map.",
                "Run the packet simulation yourself.",
                "Repair a broken network.",
              ]}
            />
          </div>
          <Btn full size="xl" className="mt-6" onClick={() => setStage("learn")}>
            START LEARNING →
          </Btn>
        </Card>
      </MissionShell>
    );

  /* ------------------------------------------------ LEARN */
  if (stage === "learn") {
    const c = CONCEPTS[cIdx];
    return (
      <MissionShell session={session} player={player} mission={2} stepLabel="The 6 helpers" onExit={onExit}>
        <Card>
          <div className="flex items-center justify-between gap-2">
            <Pill tone="cyan">
              Helper {cIdx + 1} of {CONCEPTS.length}
            </Pill>
            <div className="flex gap-1.5">
              {CONCEPTS.map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    "h-3 w-3 rounded-full",
                    i === cIdx ? "bg-indigo-600" : i < cIdx ? "bg-indigo-300" : "bg-slate-200",
                  )}
                />
              ))}
            </div>
          </div>
          <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row sm:items-center">
            <div className="flex h-36 w-36 shrink-0 items-center justify-center rounded-3xl bg-indigo-50">
              <DeviceArt kind={c.key} size={120} />
            </div>
            <div className="min-w-0">
              <H3>{c.title}</H3>
              <Body className="mt-2">{c.text}</Body>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Btn variant="soft" onClick={() => setCIdx(Math.max(0, cIdx - 1))} disabled={cIdx === 0}>
              ← Back
            </Btn>
            {cIdx < CONCEPTS.length - 1 ? (
              <Btn full onClick={() => setCIdx(cIdx + 1)}>
                Next helper →
              </Btn>
            ) : (
              <Btn full variant="success" onClick={() => setStage("map")}>
                See the network map →
              </Btn>
            )}
          </div>
        </Card>
      </MissionShell>
    );
  }

  /* ------------------------------------------------ MAP */
  if (stage === "map")
    return (
      <MissionShell session={session} player={player} mission={2} stepLabel="The network map" onExit={onExit}>
        <Card>
          <H3>This is the journey of a data packet</H3>
          <Body className="mt-2">
            A simplified example: Sender → Switch → Router → Internet → Receiver.
          </Body>
          <div className="mt-6 overflow-x-auto pb-2">
            <div className="relative mx-auto h-44 min-w-[620px]">
              <div className="absolute left-[5%] right-[5%] top-[58px] h-1.5 rounded bg-indigo-200" />
              <div className="absolute left-0 right-0 top-[52px] h-3 overflow-hidden">
                <div className="h-full w-full">
                  <svg viewBox="0 0 600 12" className="h-full w-full" preserveAspectRatio="none">
                    <line
                      x1="0"
                      y1="6"
                      x2="600"
                      y2="6"
                      stroke="#22d3ee"
                      strokeWidth="4"
                      strokeDasharray="18 14"
                    >
                      <animate
                        attributeName="stroke-dashoffset"
                        from="64"
                        to="0"
                        dur="1.6s"
                        repeatCount="indefinite"
                      />
                    </line>
                  </svg>
                </div>
              </div>
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="absolute top-0 flex w-28 -translate-x-1/2 flex-col items-center text-center"
                  style={{ left: `${NODE_POS[i]}%` }}
                >
                  <div className="h-20 w-20">
                    {i === 0 ? (
                      <DeviceArt kind="sender" size={80} />
                    ) : i === 4 ? (
                      <DeviceArt kind="receiver" size={80} />
                    ) : (
                      <DeviceArt kind={ROUTE[i - 1]} size={80} />
                    )}
                  </div>
                  <p className="mt-1 text-[14px] font-black text-indigo-700">
                    {i === 0 ? "SENDER" : i === 4 ? "RECEIVER" : ROUTE[i - 1].toUpperCase()}
                  </p>
                </div>
              ))}
              <div
                className="absolute top-[76px] -translate-x-1/2 transition-all duration-700 ease-in-out"
                style={{ left: "5%" }}
              >
                <PacketFace color="#22d3ee" size={44} />
              </div>
            </div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <TeachCard title="Small trip inside the LAN" emoji="1️⃣">
              <Body>
                The <strong>switch</strong> moves the packet from the sender to the{" "}
                <strong>router</strong>. This part is inside your local network.
              </Body>
            </TeachCard>
            <TeachCard title="Big trip across the world" emoji="2️⃣">
              <Body>
                The <strong>router</strong> sends the packet onto the <strong>Internet</strong>, and it
                arrives at the <strong>receiver</strong>.
              </Body>
            </TeachCard>
          </div>
          <Btn full size="xl" variant="success" className="mt-6" onClick={() => setStage("sim")}>
            START THE SIMULATION →
          </Btn>
        </Card>
      </MissionShell>
    );

  /* ------------------------------------------------ SIMULATION */
  if (stage === "sim")
    return (
      <MissionShell
        session={session}
        player={player}
        mission={2}
        stepLabel="Packet simulation"
        onExit={onExit}
      >
        <div className="space-y-5">
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Pill tone="cyan">INTERACTIVE SIMULATION</Pill>
              <Pill tone="indigo">Step {Math.min(simStep + 1, 4)} of 4</Pill>
            </div>
            <div className="mt-3">
              <Progress value={Math.min(simStep, 4)} max={4} />
            </div>
            <p className="mt-2 text-[14px] font-extrabold text-indigo-500">
              {simStep === 0 && "Step 1 · The sender writes a message"}
              {simStep === 1 && "Step 2 · Build the route for the packets"}
              {simStep === 2 && "Step 3 · Send the packets through the network"}
              {simStep === 3 && "Step 4 · The receiver rebuilds the message"}
              {simStep === 4 && "Simulation finished!"}
            </p>
          </Card>

          {/* STEP 1 — write message */}
          {simStep === 0 && (
            <Card>
              <H3>Write a short message</H3>
              <Body className="mt-2">
                Type up to 12 letters. The computer will cut your message into 3 numbered packets.
              </Body>
              <input
                value={msg}
                maxLength={12}
                onChange={(e) => setMsg(e.target.value.toUpperCase())}
                className="t-h3 mt-4 w-full rounded-2xl border-2 border-indigo-200 px-4 py-3 font-black tracking-widest text-indigo-900 focus:border-indigo-500 focus:outline-none"
                placeholder="HELLO"
              />
              <p className="mt-2 text-[14px] font-bold text-slate-500">{msg.length}/12 letters</p>
              <Btn
                full
                size="xl"
                className="mt-4"
                disabled={msg.trim().length < 3}
                onClick={() => {
                  setSimMsg(msg.trim());
                  setSimStep(1);
                  setNote(null);
                }}
              >
                CUT MESSAGE INTO 3 PACKETS ✂️
              </Btn>
            </Card>
          )}

          {/* STEP 2 — build route */}
          {simStep === 1 && (
            <Card>
              <H3>Build the route</H3>
              <Body className="mt-2">
                Tap a device in the blue box. Then tap the empty space where it belongs.
              </Body>
              <div className="mt-4 rounded-3xl border-2 border-indigo-200 bg-indigo-50 p-4">
                <p className="text-[15px] font-black uppercase tracking-wider text-indigo-500">
                  Devices to place
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {ROUTE.map((d) =>
                    slots.includes(d) ? (
                      <div key={d} className="opacity-40">
                        <DeviceArt kind={d} size={78} />
                      </div>
                    ) : (
                      <button
                        key={d}
                        onClick={() => setPicked(picked === d ? null : d)}
                        className={cn(
                          "rounded-2xl border-2 bg-white p-2 transition",
                          picked === d
                            ? "border-indigo-500 ring-4 ring-indigo-200"
                            : "border-indigo-200 hover:border-indigo-400",
                        )}
                      >
                        <DeviceArt kind={d} size={78} />
                      </button>
                    ),
                  )}
                </div>
                <p className="mt-2 text-[14px] font-bold text-indigo-600">
                  {picked ? `You picked: ${picked.toUpperCase()} — now tap an empty space.` : "Tap a device to pick it up."}
                </p>
              </div>

              <div className="mt-5 overflow-x-auto pb-2">
                <div className="relative mx-auto h-40 min-w-[620px]">
                  <div className="absolute left-[5%] right-[5%] top-[62px] h-1.5 rounded bg-indigo-200" />
                  {[0, 1, 2, 3, 4].map((i) => (
                    <button
                      key={i}
                      onClick={() => (i === 0 || i === 4 ? undefined : placeDevice(i - 1))}
                      className={cn(
                        "absolute top-0 flex w-28 -translate-x-1/2 flex-col items-center rounded-2xl p-1 transition",
                        i > 0 && i < 4 && !slots[i - 1] && "border-2 border-dashed border-indigo-300 bg-indigo-50/60 hover:bg-indigo-100",
                      )}
                      style={{ left: `${NODE_POS[i]}%` }}
                    >
                      <div className="h-20 w-20">
                        {i === 0 ? (
                          <DeviceArt kind="sender" size={80} />
                        ) : i === 4 ? (
                          <DeviceArt kind="receiver" size={80} />
                        ) : slots[i - 1] ? (
                          <DeviceArt kind={slots[i - 1]!} size={80} />
                        ) : (
                          <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-dashed border-indigo-300 text-[28px] text-indigo-300">
                            ?
                          </div>
                        )}
                      </div>
                      <p className="mt-1 text-[14px] font-black text-indigo-700">
                        {i === 0 ? "SENDER" : i === 4 ? "RECEIVER" : (slots[i - 1] ?? "EMPTY").toUpperCase()}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {note && (
                <div className="mt-4">
                  <Feedback state={note.state} title={note.title}>
                    {note.body}
                  </Feedback>
                </div>
              )}
              <div className="mt-4 flex flex-wrap gap-3">
                <Btn variant="soft" onClick={resetSim}>
                  ↻ RESET
                </Btn>
                <Btn
                  variant="soft"
                  onClick={() =>
                    setNote({
                      state: "info",
                      title: "Hint",
                      body: "First the switch (inside your network), then the router (out of your network), then the Internet.",
                    })
                  }
                >
                  💡 Need a hint?
                </Btn>
              </div>
            </Card>
          )}

          {/* STEP 3 — send packets */}
          {simStep === 2 && (
            <Card>
              <H3>Send the packets</H3>
              <Body className="mt-2">
                Tap <strong>SEND</strong> for packet 1, packet 2 and packet 3. Watch it travel!
              </Body>

              <div className="mt-5 overflow-x-auto pb-2">
                <div className="relative mx-auto h-44 min-w-[640px]">
                  <div className="absolute left-[5%] right-[5%] top-[70px] h-1.5 rounded bg-indigo-200" />
                  <svg className="absolute left-0 top-[64px] h-3 w-full" viewBox="0 0 600 12" preserveAspectRatio="none">
                    <line x1="0" y1="6" x2="600" y2="6" stroke="#a5b4fc" strokeWidth="4" strokeDasharray="14 12">
                      <animate attributeName="stroke-dashoffset" from="52" to="0" dur="1.4s" repeatCount="indefinite" />
                    </line>
                  </svg>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="absolute top-0 flex w-28 -translate-x-1/2 flex-col items-center"
                      style={{ left: `${NODE_POS[i]}%` }}
                    >
                      <div className="h-20 w-20">
                        {i === 0 ? (
                          <DeviceArt kind="sender" size={80} />
                        ) : i === 4 ? (
                          <DeviceArt kind="receiver" size={80} />
                        ) : (
                          <DeviceArt kind={slots[i - 1]!} size={80} />
                        )}
                      </div>
                      <p className="mt-1 text-[14px] font-black text-indigo-700">
                        {i === 0 ? "SENDER" : i === 4 ? "RECEIVER" : slots[i - 1]!.toUpperCase()}
                      </p>
                    </div>
                  ))}
                  {/* packets waiting at the sender */}
                  <div className="absolute top-[92px] flex -translate-x-1/2 gap-1" style={{ left: "5%" }}>
                    {[0, 1, 2].map((p) =>
                      !delivered.includes(p) && traveling?.pkt !== p ? (
                        <div key={p} className="rounded-lg bg-cyan-500 px-2 py-0.5 text-[14px] font-black text-white">
                          #{p + 1}
                        </div>
                      ) : null,
                    )}
                  </div>
                  {/* delivered packets at receiver */}
                  <div className="absolute top-[92px] flex -translate-x-1/2 gap-1" style={{ left: "93%" }}>
                    {delivered.map((p) => (
                      <div key={p} className="rounded-lg bg-emerald-500 px-2 py-0.5 text-[14px] font-black text-white">
                        #{p + 1}
                      </div>
                    ))}
                  </div>
                  {/* traveling packet */}
                  {traveling && (
                    <div
                      className="absolute top-[34px] -translate-x-1/2 transition-all duration-700 ease-in-out"
                      style={{ left: `${NODE_POS[traveling.hop]}%` }}
                    >
                      <div className="flex flex-col items-center">
                        <PacketFace color={["#5b8cff", "#a855f7", "#22d3ee"][traveling.pkt]} size={52} mood="wow" />
                        <span className="rounded-full bg-indigo-700 px-2 text-[14px] font-black text-white">
                          #{traveling.pkt + 1}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                {[0, 1, 2].map((p) => (
                  <Btn
                    key={p}
                    variant={delivered.includes(p) ? "success" : "primary"}
                    disabled={delivered.includes(p) || !!traveling}
                    onClick={() => setTraveling({ pkt: p, hop: 0 })}
                  >
                    {delivered.includes(p) ? `✓ Packet ${p + 1} delivered` : `SEND PACKET ${p + 1}`}
                  </Btn>
                ))}
              </div>
              <p className="mt-3 text-[15px] font-extrabold text-indigo-600">
                {traveling
                  ? `Packet ${traveling.pkt + 1} is travelling… hop ${traveling.hop} of 4`
                  : delivered.length < 3
                    ? "Choose a packet to send."
                    : "All 3 packets arrived at the receiver!"}
              </p>
              <Progress value={delivered.length} max={3} />
              {delivered.length === 3 && (
                <div className="mt-4 space-y-4">
                  <Feedback state="correct" title="All packets delivered!">
                    The receiver now has 3 packets. It must put them in the right order.
                  </Feedback>
                  <Btn full size="xl" variant="success" onClick={() => setSimStep(3)}>
                    REBUILD THE MESSAGE →
                  </Btn>
                </div>
              )}
              <div className="mt-4">
                <Btn variant="soft" onClick={resetSim}>
                  ↻ RESET
                </Btn>
              </div>
            </Card>
          )}

          {/* STEP 4 — rebuild */}
          {simStep === 3 && (
            <Card>
              <H3>Put the packets in order</H3>
              <Body className="mt-2">
                Tap the packets in the correct order: 1, then 2, then 3.
              </Body>
              <div className="mt-5 flex flex-wrap justify-center gap-4">
                {[2, 0, 1].map((p) =>
                  rebuild.includes(p) ? null : (
                    <button
                      key={p}
                      onClick={() => {
                        if (rebuild.length === p) {
                          const next = [...rebuild, p];
                          setRebuild(next);
                          setNote({
                            state: "correct",
                            title: `Packet ${p + 1} placed`,
                            body: `This piece says: “${packets[p] || " "}”`,
                          });
                          if (next.length === 3) {
                            setSimStep(4);
                            if (!allDone) award("m2-sim");
                            log(2, "m2-sim", "Packet simulation", true, simMsg, simMsg);
                          }
                        } else {
                          setShake(true);
                          setTimeout(() => setShake(false), 600);
                          setNote({
                            state: "wrong",
                            title: "Wrong order",
                            body: "Packets have numbers. Look at the small number on the packet!",
                          });
                        }
                      }}
                      className={cn(
                        "flex flex-col items-center rounded-3xl border-2 border-indigo-200 bg-white p-3 shadow-md transition hover:border-indigo-400",
                        shake && "animate-shake",
                      )}
                    >
                      <PacketFace color={["#5b8cff", "#a855f7", "#22d3ee"][p]} size={86} mood="happy" />
                      <span className="mt-1 rounded-full bg-indigo-600 px-3 text-[15px] font-black text-white">
                        PACKET #{p + 1}
                      </span>
                      <span className="mt-1 text-[15px] font-extrabold text-slate-600">
                        {packets[p] ? `“${packets[p]}”` : "(empty)"}
                      </span>
                    </button>
                  ),
                )}
              </div>
              {note && (
                <div className="mt-5">
                  <Feedback state={note.state} title={note.title}>
                    {note.body}
                  </Feedback>
                </div>
              )}
              <div className="mt-4">
                <Btn variant="soft" onClick={resetSim}>
                  ↻ RESET
                </Btn>
              </div>
            </Card>
          )}

          {/* STEP 5 — message shown */}
          {simStep === 4 && (
            <Card className="border-emerald-200 bg-emerald-50/60">
              <div className="text-center">
                <div className="animate-float mx-auto w-fit">
                  <PacketFace color="#34d399" size={110} mood="cool" />
                </div>
                <H3 className="mt-3">The receiver rebuilt your message!</H3>
                <div className="mx-auto mt-4 flex max-w-md flex-wrap justify-center gap-2">
                  {[0, 1, 2].map((p) => (
                    <span
                      key={p}
                      className="rounded-2xl border-2 border-emerald-300 bg-white px-4 py-2 text-[18px] font-black tracking-widest text-emerald-800"
                    >
                      {packets[p] || " "}
                    </span>
                  ))}
                </div>
                <p className="t-h3 mt-5 font-black text-indigo-900">
                  Original message: “{simMsg}”
                </p>
                <p className="t-body mx-auto mt-3 max-w-xl text-slate-700">
                  This was a <strong>simplified example</strong>. On the real Internet a message can be
                  cut into many packets, and they may travel different ways — but the idea is the same!
                </p>
                <Btn full size="xl" variant="success" className="mt-6" onClick={() => setStage("repair")}>
                  NEXT: NETWORK REPAIR CHALLENGE →
                </Btn>
              </div>
            </Card>
          )}
        </div>
      </MissionShell>
    );

  /* ------------------------------------------------ REPAIR */
  if (stage === "repair") return <Repair session={session} player={player} onExit={onExit} award={award} log={log} goDone={() => setStage("done")} />;

  /* ------------------------------------------------ DONE */
  return (
    <MissionShell session={session} player={player} mission={2} stepLabel="Completed" onExit={onExit}>
      <Card className="border-emerald-200 bg-emerald-50/60 text-center">
        <div className="animate-float mx-auto w-fit">
          <PacketFace color="#34d399" size={120} mood="cool" />
        </div>
        <h2 className="t-h1 mt-4 font-black text-indigo-900">MISSION COMPLETED!</h2>
        <p className="t-h3 mt-2 font-extrabold text-emerald-600">+150 points</p>
        <p className="t-body mx-auto mt-3 max-w-xl text-slate-700">
          You rescued the lost data packet and repaired a broken network. You are a true{" "}
          <strong>Packet Rescuer</strong>!
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <Pill tone="gold">🏅 Packet Rescuer badge</Pill>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Btn onClick={onExit}>🗺️ Mission Map</Btn>
          {onNext && (
            <Btn variant="success" onClick={onNext}>
              Mission 3 →
            </Btn>
          )}
        </div>
      </Card>
    </MissionShell>
  );
}

/* ------------------------------------------------------------------ */
/* Network repair challenge                                            */
/* ------------------------------------------------------------------ */

const PROBLEMS = [
  {
    id: "p1",
    title: "Problem 1 · The lab has no connection",
    story: "All 20 computers in the lab must be joined in ONE local network. One box is missing!",
    q: "Which device connects all the computers in the same local network?",
    options: ["Switch", "Printer", "Monitor"],
    answer: 0,
    why: "A switch connects devices inside one local network (a LAN).",
  },
  {
    id: "p2",
    title: "Problem 2 · The message cannot leave the school",
    story: "The lab network works, but data cannot travel to another city. A device is missing.",
    q: "Which device forwards data between different networks?",
    options: ["Keyboard", "Router", "Switch"],
    answer: 1,
    why: "The router is the door between your network and other networks.",
  },
  {
    id: "p3",
    title: "Problem 3 · Wrong cable!",
    story: "The sender's cable is plugged into the television instead of the network.",
    q: "Where must the sender's cable be plugged?",
    options: ["Into the TV", "Into the switch", "Into the printer"],
    answer: 1,
    why: "The sender must connect to the switch, which is the centre of the local network.",
  },
];

function Repair({
  session,
  player,
  onExit,
  award,
  log,
  goDone,
}: {
  session: Session;
  player: Player;
  onExit: () => void;
  award: (key: string) => void;
  log: ReturnType<typeof useLogAnswer>;
  goDone: () => void;
}) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const p = PROBLEMS[i];
  const good = picked !== null && picked === p.answer;

  return (
    <MissionShell
      session={session}
      player={player}
      mission={2}
      stepLabel="Network repair challenge"
      onExit={onExit}
    >
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Pill tone="cyan">REPAIR CHALLENGE</Pill>
          <Pill tone="indigo">
            Problem {i + 1} of {PROBLEMS.length}
          </Pill>
        </div>
        <h2 className="t-h2 mt-3 font-black text-rose-700">{p.title}</h2>
        <Body className="mt-2">{p.story}</Body>

        <div className="mt-5 rounded-3xl border-2 border-rose-200 bg-rose-50 p-4">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <DeviceArt kind="sender" size={92} />
            <span className="text-[30px]">➡️</span>
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-2 border-dashed border-rose-400 bg-white text-[34px] text-rose-400">
              ?
            </div>
            <span className="text-[30px]">➡️</span>
            <DeviceArt kind="internet" size={92} />
            <span className="text-[30px]">➡️</span>
            <DeviceArt kind="receiver" size={92} />
          </div>
          <p className="mt-2 text-center text-[15px] font-bold text-rose-500">
            Broken network — find the problem and fix it!
          </p>
        </div>

        <H3 className="mt-5">{p.q}</H3>
        <div className="mt-3">
          <BigAnswer
            options={p.options}
            onPick={(_o, idx) => {
              if (picked !== null) return;
              setPicked(idx);
              log(2, "m2-repair", p.title, idx === p.answer, p.options[idx], p.options[p.answer]);
            }}
            disabled={picked !== null}
            columns={3}
          />
        </div>

        {picked !== null && (
          <div className="mt-5 space-y-4">
            <Feedback state={good ? "correct" : "wrong"} title={good ? "Network repaired!" : "Not that one. Try again!"}>
              {p.why}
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
                if (i + 1 < PROBLEMS.length) {
                  setI(i + 1);
                  setPicked(null);
                } else {
                  award("m2-repair");
                  goDone();
                }
              }}
            >
              {good ? (i + 1 < PROBLEMS.length ? "Next problem →" : "Finish the mission →") : "Try again ↻"}
            </Btn>
          </div>
        )}
        <p className="mt-4 text-center text-[14px] font-bold text-slate-400">
          80 points when you repair all 3 problems
        </p>
      </Card>
    </MissionShell>
  );
}
