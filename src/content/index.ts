import { accountingLessons, accountingQuestions, journalExercises } from "./accounting";
import { usJournalExercises, usLessons, usQuestions } from "./accounting-us";
import { aiLessons, aiQuestions, choiceExercises } from "./ai";
import { analysisLessons, analysisQuestions } from "./analysis";
import { codeExercises, programmingLessons, programmingQuestions } from "./programming";
import { sqlExercises, sqlLessons, sqlQuestions } from "./sql";
import type { ChoiceExercise, CodeExercise, JournalExercise, Lesson, LevelId, Question, SqlExercise, Track, TrackId } from "./types";

export const levels: { id: LevelId; title: string; text: string }[] = [
  { id: "nyborjare", title: "Nybörjare", text: "Grunderna. Börja här om spåret är nytt." },
  { id: "mellan", title: "Mellan", text: "Fler villkor, vanliga fel och större exempel." },
  { id: "avancerad", title: "Avancerad", text: "Helheter, fallgropar och sådant du granskar innan någon annan litar på siffran." },
];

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
    title: "Redovisning Sverige",
    kicker: "Svenska regler",
    blurb: "Aktiebolag, enskild firma och förening: BAS, moms, löner, lager, avskrivning, periodisering och bokslut enligt K2 eller K3.",
  },
  {
    id: "redovisning-usa",
    title: "Redovisning USA",
    kicker: "US GAAP",
    blurb: "Dubbel bokföring, de fyra rapporterna, lager, leasing och ASC 606. En exempelkontoplan, inte en nationell standard.",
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
  ...usLessons,
];

export const questions: Question[] = [
  ...sqlQuestions,
  ...programmingQuestions,
  ...accountingQuestions,
  ...analysisQuestions,
  ...aiQuestions,
  ...usQuestions,
];

journalExercises.push(...usJournalExercises);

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
  {
    title: "BAS 2026, senare lektioner",
    detail: "Kontonamn i de senare redovisningslektionerna är hämtade ur BAS-kontoplanen 2026, bland annat 1119, 1220, 1229, 1460, 2083, 2088, 2091, 2099, 2512, 2611, 2621, 2631, 2641, 2650, 2892, 3001–3004, 3911, 4010, 4960, 5170, 7821, 7832, 8910 och 8999. 2087 är bunden överkursfond, inte underhållsfonden.",
  },
  {
    title: "K3 för bostadsrättsförening",
    detail: "Bokföringsnämnden: alla bostadsrättsföreningar upprättar årsredovisning enligt K3 (BFNAR 2012:1) för räkenskapsår som inleds efter den 31 december 2025. Kapitel 38 har särskilda regler för föreningen, bland annat nyckeltal, kassaflöde och att reservering till underhållsfond är en omföring inom eget kapital.",
  },
  {
    title: "Nyckeltal och kassaflöde",
    detail: "Årsredovisningslagen 6 kap. 3 a § och 2 kap. 1 §: en bostadsrättsförenings årsredovisning ska innehålla en kassaflödesanalys och upplysningar om bland annat årsavgift per kvadratmeter, skuldsättning, sparande, räntekänslighet och energikostnad. Beräkningarna i lektionen följer K3 kapitel 38.",
  },
  {
    title: "Bolagsskatt",
    detail: "Skatteverket: statlig inkomstskatt för juridiska personer är 20,6 procent. Övningen bokför skatten i ett påhittat aktiebolag. En bostadsrättsförening som är privatbostadsföretag är inskränkt skattskyldig, och den bedömningen görs inte i övningen. En enskild firma betalar inte bolagsskatt. Ägaren beskattas för överskottet, och egenavgifter tillkommer.",
  },
  {
    title: "Löner och arbetsgivaravgifter",
    detail:
      "Skatteverket: arbetsgivardeklaration, personalskatt och arbetsgivaravgifter. Den allmänna satsen 31,42 procent i lektionen är den fulla sats som gällt i flera år. Nedsättning för unga och äldre, och åldersgränserna, ändras. Preliminärskatten i exemplet är ett räknetal, inte en skattetabell. Kontona 2710, 2731, 7210 och 7510 följer vanliga BAS-namn. Följ bolagets kontoplan.",
  },
  {
    title: "K2 och K3 för bolag",
    detail:
      "K2 är BFNAR 2016:10 och K3 är BFNAR 2012:1. Ett mindre onoterat aktiebolag får ofta välja. Ett större företag enligt årsredovisningslagen ska använda K3. Gränserna har höjts och står i lagen. En enskild näringsidkare får under en omsättningsgräns i bokföringslagen avsluta med förenklat årsbokslut. Gränsen har länge varit 3 miljoner kronor. Kontrollera beloppet om du bokför ett senare år.",
  },
  {
    title: "US GAAP",
    detail:
      "FASB Accounting Standards Codification är källan för icke-statlig US GAAP. Lektionerna nämner bland annat ASC 230, 326, 330, 360, 606, 810 och 842. Exempelkontoplanen är påhittad. Det finns ingen nationell kontoplan som BAS. Beloppen är hela dollar. Sales tax, MACRS, bonus depreciation, nexus-trösklar och den federala bolagsskattesatsen är skatteregler och kan ändras. SOX gäller i huvudsak bolag som rapporterar till SEC.",
  },
];
