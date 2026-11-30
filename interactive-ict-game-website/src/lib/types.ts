export type GameMode = "team" | "solo";
export type SessionStatus = "lobby" | "running" | "paused" | "ended";

export type AvatarId =
  | "pixel"
  | "nova"
  | "byte"
  | "sparky"
  | "ziggy"
  | "cosmo"
  | "luma"
  | "turbo"
  | "rover"
  | "echo";

export type AnswerRecord = {
  id: string;
  mission: number;
  taskKey: string;
  taskName: string;
  correct: boolean;
  answer: string;
  correctAnswer?: string;
  at: number;
};

export type MissionProgress = {
  completed: boolean;
  tasks: Record<string, number>; // taskKey -> points awarded (0 = done but 0 points)
  points: number;
};

export type Player = {
  id: string;
  sessionCode: string;
  kind: GameMode;
  name: string;
  members: string[]; // team members (team mode)
  avatar: AvatarId;
  points: number;
  bonus: number;
  badges: string[];
  missions: Record<number, MissionProgress>;
  answers: AnswerRecord[];
  joinedAt: number;
  lastSeen: number;
};

export type Session = {
  id: string;
  code: string;
  mode: GameMode;
  status: SessionStatus;
  teacherName: string;
  teacherPin: string;
  unlocked: number[];
  locked: number[];
  freeOrder: boolean;
  revealAnswers: boolean;
  createdAt: number;
  players: Player[];
};

export type DB = {
  version: number;
  sessions: Session[];
};
