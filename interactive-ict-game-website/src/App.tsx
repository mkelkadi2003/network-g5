import { useEffect, useState } from "react";
import Home from "@/screens/Home";
import HowTo from "@/screens/HowTo";
import { JoinCode, ModeSelect, Profile } from "@/screens/Join";
import { Lobby, MissionMap } from "@/screens/MissionMap";
import { Certificate, LeaderboardScreen } from "@/screens/Leaderboard";
import Mission1 from "@/screens/missions/Mission1";
import Mission2 from "@/screens/missions/Mission2";
import Mission3 from "@/screens/missions/Mission3";
import Mission4 from "@/screens/missions/Mission4";
import Mission5 from "@/screens/missions/Mission5";
import Teacher from "@/screens/Teacher";
import {
  clearLocalPlayer,
  getPlayer,
  getSession,
  readLocalPlayer,
  saveLocalPlayer,
  touchPlayer,
  useSharedDB,
} from "@/lib/store";
import type { GameMode } from "@/lib/types";
import { Btn, Card, H3, Body } from "@/components/ui";

type Route =
  | { name: "home" }
  | { name: "howto" }
  | { name: "mode" }
  | { name: "join"; mode: GameMode }
  | { name: "profile"; mode: GameMode; code: string }
  | { name: "lobby"; code: string; playerId: string }
  | { name: "map"; code: string; playerId: string }
  | { name: "board"; code: string; playerId: string }
  | { name: "cert"; code: string; playerId: string }
  | { name: "mission"; code: string; playerId: string; mission: number }
  | { name: "teacher" };

export default function App() {
  useSharedDB();
  const [route, setRoute] = useState<Route>({ name: "home" });

  /* resume a saved game after a page refresh */
  useEffect(() => {
    const local = readLocalPlayer();
    if (!local) return;
    const session = getSession(local.code);
    const player = session ? getPlayer(local.code, local.playerId) : undefined;
    if (!session || !player) {
      clearLocalPlayer();
      return;
    }
    setRoute(
      session.status === "lobby" || session.status === "paused"
        ? { name: "lobby", code: local.code, playerId: local.playerId }
        : { name: "map", code: local.code, playerId: local.playerId },
    );
  }, []);

  const go = (r: Route) => {
    setRoute(r);
    window.scrollTo({ top: 0 });
  };

  /* ------------------------- helpers ------------------------- */

  function remember(code: string, playerId: string) {
    saveLocalPlayer(code, playerId);
    touchPlayer(code, playerId);
  }

  function leaveGame() {
    clearLocalPlayer();
    go({ name: "home" });
  }

  /* ------------------------- not found ------------------------- */
  const hasPlayer =
    route.name === "lobby" ||
    route.name === "map" ||
    route.name === "board" ||
    route.name === "cert" ||
    route.name === "mission";
  const active = hasPlayer
    ? {
        session: getSession(route.code),
        player: getPlayer(route.code, route.playerId),
      }
    : null;

  if (hasPlayer && (!active?.session || !active?.player)) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,#eef2ff,#f8faff)] p-6">
        <Card className="max-w-lg text-center">
          <H3>This game is not available</H3>
          <Body className="mt-2">
            The game may have been deleted or ended by your teacher. Please ask your teacher for a new
            game code.
          </Body>
          <Btn
            full
            className="mt-5"
            onClick={() => {
              clearLocalPlayer();
              go({ name: "home" });
            }}
          >
            Back to home
          </Btn>
        </Card>
      </div>
    );
  }

  /* ------------------------- routes ------------------------- */

  if (route.name === "home") {
    const local = readLocalPlayer();
    const session = local ? getSession(local.code) : undefined;
    const player = session && local ? getPlayer(local.code, local.playerId) : undefined;
    return (
      <Home
        onPlay={() => go(local && player ? { name: "map", code: local.code, playerId: local.playerId } : { name: "mode" })}
        onHow={() => go({ name: "howto" })}
        onTeacher={() => go({ name: "teacher" })}
        resume={player ? { name: player.name, code: player.sessionCode } : null}
      />
    );
  }

  if (route.name === "howto")
    return <HowTo onBack={() => go({ name: "home" })} onPlay={() => go({ name: "mode" })} />;

  if (route.name === "mode")
    return (
      <ModeSelect
        onBack={() => go({ name: "home" })}
        onPick={(mode) => go({ name: "join", mode })}
      />
    );

  if (route.name === "join")
    return (
      <JoinCode
        mode={route.mode}
        onBack={() => go({ name: "mode" })}
        onTeacher={() => go({ name: "teacher" })}
        onOk={(code) => go({ name: "profile", mode: route.mode, code })}
      />
    );

  if (route.name === "profile")
    return (
      <Profile
        mode={route.mode}
        code={route.code}
        onBack={() => go({ name: "join", mode: route.mode })}
        onJoined={(playerId) => {
          remember(route.code, playerId);
          go({ name: "lobby", code: route.code, playerId });
        }}
      />
    );

  if (route.name === "lobby" && active?.session && active.player) {
    const s = active.session;
    const p = active.player;
    return (
      <Lobby
        session={s}
        player={p}
        onEnter={() => go({ name: "map", code: s.code, playerId: p.id })}
        onLeave={leaveGame}
      />
    );
  }

  if (route.name === "board" && active?.session && active.player)
    return (
      <LeaderboardScreen
        session={active.session}
        player={active.player}
        onBack={() => go({ name: "map", code: route.code, playerId: route.playerId })}
      />
    );

  if (route.name === "cert" && active?.session && active.player)
    return (
      <Certificate
        session={active.session}
        player={active.player}
        onBack={() => go({ name: "map", code: route.code, playerId: route.playerId })}
      />
    );

  if (route.name === "mission" && active?.session && active.player) {
    const s = active.session;
    const p = active.player;
    const mission = route.mission;
    const exit = () => go({ name: "map", code: s.code, playerId: p.id });
    const next = () => {
      if (mission < 5) go({ name: "mission", code: s.code, playerId: p.id, mission: mission + 1 });
      else go({ name: "cert", code: s.code, playerId: p.id });
    };
    const props = { session: s, player: p, onExit: exit, onNext: next };
    if (mission === 1) return <Mission1 key={p.id + "m1"} {...props} />;
    if (mission === 2) return <Mission2 key={p.id + "m2"} {...props} />;
    if (mission === 3) return <Mission3 key={p.id + "m3"} {...props} />;
    if (mission === 4) return <Mission4 key={p.id + "m4"} {...props} />;
    return <Mission5 key={p.id + "m5"} {...props} />;
  }

  if (route.name === "map" && active?.session && active.player) {
    const s = active.session;
    const p = active.player;
    return (
      <MissionMap
        session={s}
        player={p}
        onOpen={(m) => {
          touchPlayer(s.code, p.id);
          go({ name: "mission", code: s.code, playerId: p.id, mission: m });
        }}
        onLeaderboard={() => go({ name: "board", code: s.code, playerId: p.id })}
        onCertificate={() => go({ name: "cert", code: s.code, playerId: p.id })}
        onLeave={leaveGame}
      />
    );
  }

  return <Teacher onHome={() => go({ name: "home" })} />;
}
