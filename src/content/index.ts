import { accountingLessons, accountingQuestions, journalExercises } from "./accounting";
import { aiLessons, aiQuestions, choiceExercises } from "./ai";
import { analysisLessons, analysisQuestions } from "./analysis";
import { codeExercises, programmingLessons, programmingQuestions } from "./programming";
import { sqlExercises, sqlLessons, sqlQuestions } from "./sql";
import type { ChoiceExercise, CodeExercise, JournalExercise, Lesson, Question, SqlExercise, Track, TrackId } from "./types";

export const tracks: Track[] = [
  {
    id: "sql",
    title: "SQL",
    kicker: "Hämta siffror",
    blurb: "Läs den påhittade föreningsdatabasen: filter, summor och kopplingar mellan tabeller.",
  },
  {
    id: "programmering",
    title: "Programmering",
    kicker: "Automatisera",
    blurb: "Variabler, villkor, loopar och funktioner, och hur de hänger ihop med ekonomirutiner.",
  },
  {
    id: "redovisning",
    title: "Redovisning",
    kicker: "Bokför rätt",
    blurb: "Debet och kredit, BAS, moms, periodisering, reskontra och bokslut.",
  },
  {
    id: "analys",
    title: "Excel och Power BI",
    kicker: "Se mönster",
    blurb: "Pivottabell, datamodell och mått, utan att tappa bort källan.",
  },
  {
    id: "ai",
    title: "AI",
    kicker: "Granska svaren",
    blurb: "Språkmodeller, promptar, ekonomiarbete, ansvar och agenter. Utan prislistor och versionsnummer.",
  },
];

export const lessons: Lesson[] = [
  ...sqlLessons,
  ...programmingLessons,
  ...accountingLessons,
  ...analysisLessons,
  ...aiLessons,
];

export const questions: Question[] = [
  ...sqlQuestions,
  ...programmingQuestions,
  ...accountingQuestions,
  ...analysisQuestions,
  ...aiQuestions,
];

export { sqlExercises, codeExercises, journalExercises, choiceExercises };

const lessonMap = new Map(lessons.map((lesson) => [lesson.id, lesson]));
const questionMap = new Map(questions.map((question) => [question.id, question]));
const sqlMap = new Map(sqlExercises.map((exercise) => [exercise.id, exercise]));
const codeMap = new Map(codeExercises.map((exercise) => [exercise.id, exercise]));
const journalMap = new Map(journalExercises.map((exercise) => [exercise.id, exercise]));
const choiceMap = new Map(choiceExercises.map((exercise) => [exercise.id, exercise]));

export function trackById(id: string): Track | undefined {
  return tracks.find((track) => track.id === id);
}

export function lessonsFor(trackId: TrackId): Lesson[] {
  return lessons.filter((lesson) => lesson.trackId === trackId);
}

export function lessonById(id: string): Lesson | undefined {
  return lessonMap.get(id);
}

export function questionById(id: string): Question | undefined {
  return questionMap.get(id);
}

export function sqlById(id: string): SqlExercise | undefined {
  return sqlMap.get(id);
}

export function codeById(id: string): CodeExercise | undefined {
  return codeMap.get(id);
}

export function journalById(id: string): JournalExercise | undefined {
  return journalMap.get(id);
}

export function choiceById(id: string): ChoiceExercise | undefined {
  return choiceMap.get(id);
}

export function exerciseIds(lesson: Lesson): string[] {
  return [
    ...(lesson.sqlExerciseIds ?? []),
    ...(lesson.codeExerciseIds ?? []),
    ...(lesson.journalIds ?? []),
    ...(lesson.choiceIds ?? []),
  ];
}

export const sources = [
  {
    title: "Momssatser",
    detail: "Skatteverket, momssatser och belopp för 2026. Livsmedel 6 % från den 1 april 2026. Restaurangtjänster kvar på 12 %.",
  },
  {
    title: "BAS-kontoplanen",
    detail: "BAS-kontogruppen, kontoplanens uppbyggnad och BAS 2026. Kontonamn i övningarna följer den planen.",
  },
  {
    title: "Verifikationer",
    detail: "Bokföringslagen (1999:1078) 5 kap. 6 och 7 §§.",
  },
  {
    title: "Bostadsrättsförening",
    detail: "Bokföringsnämnden: bostadsrättsföreningar är bokföringsskyldiga, upprättar årsredovisning och tillämpar K3 för räkenskapsår som inleds efter den 31 december 2025.",
  },
  {
    title: "Moms i förening",
    detail: "Skatteverket om moms i bostadsrättsförening: månadsavgift för bostad, frivillig beskattning av lokal, individuell mätning och parkeringsplatser.",
  },
  {
    title: "AI-förordningen",
    detail: "EU-kommissionen, december 2026: stegvis tillämpning, AI-kunnighet från den 2 februari 2025, öppenhet från den 2 augusti 2026, högriskregler i bilaga III från den 2 december 2027.",
  },
  {
    title: "Personuppgifter",
    detail: "Dataskyddsförordningen. Personnummer är en personuppgift men inte automatiskt en känslig uppgift enligt den särskilda listan. Övningarna använder påhittade uppgifter.",
  },
];
