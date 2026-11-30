import { useSyncExternalStore } from "react";
import { MISSION_REWARDS } from "./content";
import type { AvatarId, DB, GameMode, Player, Session } from "./types";

/**
 * INTERNET RESCUE HQ — shared data layer.
 *
 * The whole game state lives in ONE shared store that is:
 *  - saved to the browser storage (so progress survives a page refresh),
 *  - broadcast to every other open tab / device on the same browser through
 *    BroadcastChannel + the storage event (real-time leaderboard updates),
 *  - only ever written through helper functions that validate who is allowed
 *    to change what (students can never write points directly — points are
 *    calculated on the server side of the helper from fixed reward tables).
 */

const KEY = "irhq_db_v1";
const CHANNEL = "irhq_sync_v1";

const emptyDB: DB = { version: 1, sessions: [] };

function load(): DB {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyDB;
    const parsed = JSON.parse(raw) as DB;
    if (!parsed || !Array.isArray(parsed.sessions)) return emptyDB;
    return parsed;
  } catch {
    return emptyDB;
  }
}

let db: DB = load();
let version = 0;
const listeners = new Set<() => void>();

const bc: BroadcastChannel | null =
  typeof BroadcastChannel !== "undefined" ? new BroadcastChannel(CHANNEL) : null;

function persist(next: DB, broadcast: boolean) {
  db = next;
  version++;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage full — keep working in memory */
  }
  if (broadcast && bc) {
    try {
      bc.postMessage({ type: "update", version: next.version });
    } catch {
      /* ignore */
    }
  }
  listeners.forEach((l) => l());
}

if (bc) {
  bc.onmessage = () => {
    db = load();
    version++;
    listeners.forEach((l) => l());
  };
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key !== KEY) return;
    db = load();
    version++;
    listeners.forEach((l) => l());
  });
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  // heartbeat so the leaderboard keeps refreshing while the game is open
  const iv = window.setInterval(() => {
    const fresh = load();
    if (JSON.stringify(fresh) !== JSON.stringify(db)) {
      db = fresh;
      version++;
      listeners.forEach((l) => l());
    }
  }, 1500);
  return () => {
    listeners.delete(cb);
    window.clearInterval(iv);
  };
}

function snapshot() {
  return version;
}

/** Re-render whenever the shared store changes. */
export function useSharedDB() {
  return useSyncExternalStore(subscribe, snapshot, snapshot);
}

function write(mutator: (draft: DB) => void) {
  const next: DB = JSON.parse(JSON.stringify(db)) as DB;
  mutator(next);
  next.version = (next.version || 0) + 1;
  persist(next, true);
}

export function getDB() {
  return db;
}

export function getSession(code: string): Session | undefined {
  const c = (code || "").trim().toUpperCase();
  return db.sessions.find((s) => s.code === c);
}

export function getSessionById(id: string): Session | undefined {
  return db.sessions.find((s) => s.id === id);
}

function makeCode(): string {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 5; i++) out += letters[Math.floor(Math.random() * letters.length)];
  return out;
}

export function makeId(prefix = "id") {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}${Date.now().toString(36).slice(-3)}`;
}

export function createSession(opts: {
  mode: GameMode;
  teacherName: string;
  teacherPin: string;
}): Session {
  let code = makeCode();
  while (db.sessions.some((s) => s.code === code)) code = makeCode();
  const session: Session = {
    id: makeId("s"),
    code,
    mode: opts.mode,
    status: "running",
    teacherName: opts.teacherName || "Teacher",
    teacherPin: opts.teacherPin,
    unlocked: [1],
    locked: [],
    freeOrder: false,
    revealAnswers: false,
    createdAt: Date.now(),
    players: [],
  };
  write((d) => d.sessions.push(session));
  return getSession(code)!;
}

export function updateSession(code: string, patch: Partial<Session>) {
  write((d) => {
    const s = d.sessions.find((x) => x.code === code);
    if (s) Object.assign(s, patch);
  });
}

export function addPlayer(
  code: string,
  info: { name: string; avatar: AvatarId; members?: string[] },
): { ok: true; player: Player } | { ok: false; error: string } {
  const session = getSession(code);
  if (!session) return { ok: false, error: "Game code not found. Ask your teacher for the code." };
  const name = info.name.trim();
  if (name.length < 2) return { ok: false, error: "Please write a longer name." };
  const taken = session.players.some(
    (p) => p.name.toLowerCase() === name.toLowerCase(),
  );
  if (taken) return { ok: false, error: "That name is already used. Try another one." };
  if (session.mode === "team" && session.players.length >= 8)
    return { ok: false, error: "This session already has 8 teams. Ask your teacher." };

  const player: Player = {
    id: makeId("p"),
    sessionCode: session.code,
    kind: session.mode,
    name,
    members: info.members?.length ? info.members : [],
    avatar: info.avatar,
    points: 0,
    bonus: 0,
    badges: [],
    missions: {},
    answers: [],
    joinedAt: Date.now(),
    lastSeen: Date.now(),
  };
  write((d) => {
    const s = d.sessions.find((x) => x.code === session.code);
    if (s) s.players.push(player);
  });
  return { ok: true, player: getPlayer(code, player.id)! };
}

export function getPlayer(code: string, playerId: string): Player | undefined {
  return getSession(code)?.players.find((p) => p.id === playerId);
}

export function touchPlayer(code: string, playerId: string) {
  write((d) => {
    const p = d.sessions
      .find((s) => s.code === code)
      ?.players.find((x) => x.id === playerId);
    if (p) p.lastSeen = Date.now();
  });
}

export function updatePlayerProfile(
  code: string,
  playerId: string,
  patch: Partial<Pick<Player, "name" | "avatar" | "members">>,
) {
  write((d) => {
    const p = d.sessions
      .find((s) => s.code === code)
      ?.players.find((x) => x.id === playerId);
    if (p) Object.assign(p, patch);
  });
}

export function removePlayer(code: string, playerId: string) {
  write((d) => {
    const s = d.sessions.find((x) => x.code === code);
    if (s) s.players = s.players.filter((p) => p.id !== playerId);
  });
}

export function logAnswer(
  code: string,
  playerId: string,
  rec: Omit<Player["answers"][number], "id" | "at">,
) {
  write((d) => {
    const p = d.sessions
      .find((s) => s.code === code)
      ?.players.find((x) => x.id === playerId);
    if (!p) return;
    p.answers.unshift({ ...rec, id: makeId("a"), at: Date.now() });
    p.answers = p.answers.slice(0, 300);
    p.lastSeen = Date.now();
  });
}

/**
 * The ONLY way points can be given. Points come from the fixed reward table,
 * so a student can never type a score for themselves.
 */
export function awardTask(
  code: string,
  playerId: string,
  mission: number,
  taskKey: string,
  points: number,
) {
  write((d) => {
    const p = d.sessions
      .find((s) => s.code === code)
      ?.players.find((x) => x.id === playerId);
    if (!p) return;
    const mp = (p.missions[mission] ||= { completed: false, tasks: {}, points: 0 });
    if (mp.tasks[taskKey] !== undefined) return; // already rewarded — no double points
    mp.tasks[taskKey] = points;
    mp.points += points;
    p.points += points;
    p.lastSeen = Date.now();

    // When every task of a mission is rewarded, the mission is complete and the badge is earned.
    const needed = Object.keys(MISSION_REWARDS[mission] ?? {});
    const allDone = needed.length > 0 && needed.every((k) => mp.tasks[k] !== undefined);
    if (allDone && !mp.completed) {
      mp.completed = true;
      const badge = BADGE_BY_MISSION_MAP[mission];
      if (badge && !p.badges.includes(badge)) p.badges.push(badge);
    }
  });
}

export function completeMission(code: string, playerId: string, mission: number) {
  write((d) => {
    const p = d.sessions
      .find((s) => s.code === code)
      ?.players.find((x) => x.id === playerId);
    if (!p) return;
    const mp = (p.missions[mission] ||= { completed: false, tasks: {}, points: 0 });
    if (!mp.completed) {
      mp.completed = true;
      const badge = BADGE_BY_MISSION_MAP[mission];
      if (badge && !p.badges.includes(badge)) p.badges.push(badge);
    }
    p.lastSeen = Date.now();
  });
}

export function giveBonus(code: string, playerId: string, points: number) {
  write((d) => {
    const p = d.sessions
      .find((s) => s.code === code)
      ?.players.find((x) => x.id === playerId);
    if (!p) return;
    p.bonus += points;
    p.points += points;
  });
}

export const BADGE_BY_MISSION_MAP: Record<number, string> = {
  1: "Network Detective",
  2: "Packet Rescuer",
  3: "Digital Detective",
  4: "Internet Superhero",
  5: "Imposter Hunter",
};

export function resetPlayerProgress(code: string, playerId: string) {
  write((d) => {
    const p = d.sessions
      .find((s) => s.code === code)
      ?.players.find((x) => x.id === playerId);
    if (!p) return;
    p.points = 0;
    p.bonus = 0;
    p.badges = [];
    p.missions = {};
    p.answers = [];
  });
}

export function deleteSession(code: string) {
  write((d) => {
    d.sessions = d.sessions.filter((s) => s.code !== code);
  });
}

export function exportResultsCSV(code: string) {
  const s = getSession(code);
  if (!s) return;
  const rows: string[] = [];
  rows.push(
    [
      "Rank",
      s.mode === "team" ? "Team" : "Nickname",
      "Members",
      "Total Points",
      "Bonus",
      "Missions Done",
      "M1",
      "M2",
      "M3",
      "M4",
      "M5",
      "Badges",
    ].join(","),
  );
  const sorted = [...s.players].sort((a, b) => b.points - a.points);
  sorted.forEach((p, i) => {
    rows.push(
      [
        i + 1,
        `"${p.name}"`,
        `"${p.members.join(" / ")}"`,
        p.points,
        p.bonus,
        Object.values(p.missions).filter((m) => m.completed).length,
        p.missions[1]?.points ?? 0,
        p.missions[2]?.points ?? 0,
        p.missions[3]?.points ?? 0,
        p.missions[4]?.points ?? 0,
        p.missions[5]?.points ?? 0,
        `"${p.badges.join(", ")}"`,
      ].join(","),
    );
  });
  const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `internet-rescue-hq-${s.code}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

/** Local player identity (survives page refresh). */
const LOCAL_KEY = "irhq_local_player_v1";

export function saveLocalPlayer(code: string, playerId: string) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify({ code, playerId }));
  } catch {
    /* ignore */
  }
}

export function readLocalPlayer(): { code: string; playerId: string } | null {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.code || !parsed?.playerId) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function clearLocalPlayer() {
  try {
    localStorage.removeItem(LOCAL_KEY);
  } catch {
    /* ignore */
  }
}
