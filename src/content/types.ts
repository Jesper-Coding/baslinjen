export type TrackId = "sql" | "programmering" | "redovisning" | "reskontra" | "redovisning-usa" | "analys" | "ai";

export type LevelId = "nyborjare" | "mellan" | "avancerad";

export type Block =
  | { t: "p"; text: string }
  | { t: "h"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "note"; text: string }
  | { t: "table"; caption?: string; headers: string[]; rows: string[][] }
  | { t: "code"; text: string };

export type Track = {
  id: TrackId;
  title: string;
  kicker: string;
  blurb: string;
};

export type Lesson = {
  id: string;
  trackId: TrackId;
  level: LevelId;
  title: string;
  minutes: number;
  lede: string;
  blocks: Block[];
  /**
   * Optional lesson video, one file per language.
   * Paths are relative to the site root, for example `videos/sql-01-select.sv.mp4`.
   * The player is hidden when the active language has no file.
   * Videos are not precached by the service worker.
   */
  video?: { sv?: string; en?: string };
  sqlExerciseIds?: string[];
  codeExerciseIds?: string[];
  journalIds?: string[];
  choiceIds?: string[];
  questionIds: string[];
};

export type Choice = { id: string; text: string };

export type Question = {
  id: string;
  prompt: string;
  choices: Choice[];
  correctId: string;
  explanation: string;
};

export type SqlExercise = {
  id: string;
  title: string;
  prompt: string;
  starter: string;
  solution: string;
  orderMatters: boolean;
  hint: string;
};

export type CodeCase = {
  label: string;
  args: unknown[];
  expected: unknown;
};

export type CodeExercise = {
  id: string;
  title: string;
  prompt: string;
  fnName: string;
  starter: string;
  solution: string;
  cases: CodeCase[];
  hint: string;
};

export type JournalLine = {
  side: "debet" | "kredit";
  account: string;
  amount: number;
};

export type JournalExercise = {
  id: string;
  title: string;
  prompt: string;
  accounts: { id: string; label: string }[];
  lines: JournalLine[];
  explanation: string;
  /**
   * Unit for the amounts. Omitted means kronor, which the Swedish track uses.
   * US GAAP exercises use whole dollars.
   */
  currency?: "kr" | "usd";
};

export type ChoiceExercise = {
  id: string;
  title: string;
  mode: "prompt" | "fel";
  intro: string;
  artifact?: { label: string; text: string };
  options: { id: string; label: string; text: string }[];
  correctId: string;
  explanation: string;
};
