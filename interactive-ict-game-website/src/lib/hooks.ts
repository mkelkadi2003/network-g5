import { useEffect } from "react";
import { MISSION_REWARDS } from "./content";
import { awardTask, completeMission, logAnswer } from "./store";
import type { Player, Session } from "./types";

/** Points helper for one mission. Points are only ever written by the store. */
export function useMissionProgress(session: Session, player: Player, mission: number) {
  const tasks = player.missions[mission]?.tasks ?? {};
  const table = MISSION_REWARDS[mission] ?? {};
  const done = (key: string) => tasks[key] !== undefined;
  const allDone = Object.keys(table).length > 0 && Object.keys(table).every((k) => tasks[k] !== undefined);
  const awarded = Object.values(tasks).reduce((a, b) => a + b, 0);

  const award = (key: string) => {
    if (done(key)) return;
    awardTask(session.code, player.id, mission, key, table[key] ?? 0);
  };

  return { tasks, done, allDone, awarded, award, table };
}

/** Marks the mission complete (and gives the badge) once every task is done. */
export function useCompleteWhenDone(
  session: Session,
  player: Player,
  mission: number,
  allDone: boolean,
) {
  useEffect(() => {
    if (allDone) completeMission(session.code, player.id, mission);
  }, [allDone, session.code, player.id, mission]);
}

export function useLogAnswer(session: Session, player: Player) {
  return (
    mission: number,
    taskKey: string,
    taskName: string,
    correct: boolean,
    answer: string,
    correctAnswer?: string,
  ) => logAnswer(session.code, player.id, { mission, taskKey, taskName, correct, answer, correctAnswer });
}
