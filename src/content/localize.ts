import type { Lang } from "../i18n";
import { TABLES } from "./database";
import { accountingLessonsEn, accountingQuestionsEn, journalExercisesEn } from "./en/accounting";
import { usJournalExercisesEn, usLessonsEn, usQuestionsEn } from "./en/accounting-us";
import { reskontraJournalExercisesEn, reskontraLessonsEn, reskontraQuestionsEn } from "./en/reskontra";
import { aiLessonsEn, aiQuestionsEn, choiceExercisesEn } from "./en/ai";
import { analysisLessonsEn, analysisQuestionsEn } from "./en/analysis";
import { levelsEn, sourcesEn, tablesEn, tracksEn } from "./en/meta";
import { codeExercisesEn, programmingLessonsEn, programmingQuestionsEn } from "./en/programming";
import { sqlExercisesEn, sqlLessonsEn, sqlQuestionsEn } from "./en/sql";
import {
  choiceExercises,
  codeExercises,
  journalExercises,
  lessons,
  levels,
  questions,
  sources,
  sqlExercises,
  tracks,
} from "./index";
import type {
  ChoiceExercise,
  CodeExercise,
  JournalExercise,
  Lesson,
  LevelId,
  Question,
  SqlExercise,
  Track,
  TrackId,
} from "./types";
import type { ChoiceText, CodeText, JournalText, LessonText, QuestionText, SqlText } from "./en/shape";

const lessonEn: Record<string, LessonText> = {
  ...sqlLessonsEn,
  ...programmingLessonsEn,
  ...accountingLessonsEn,
  ...reskontraLessonsEn,
  ...usLessonsEn,
  ...analysisLessonsEn,
  ...aiLessonsEn,
};

const questionEn: Record<string, QuestionText> = {
  ...sqlQuestionsEn,
  ...programmingQuestionsEn,
  ...accountingQuestionsEn,
  ...reskontraQuestionsEn,
  ...usQuestionsEn,
  ...analysisQuestionsEn,
  ...aiQuestionsEn,
};

export function localizeTrack(track: Track, lang: Lang): Track {
  if (lang === "sv") return track;
  const text = tracksEn[track.id];
  return text ? { ...track, ...text } : track;
}

export function localizeLevel(level: { id: LevelId; title: string; text: string }, lang: Lang) {
  if (lang === "sv") return level;
  const text = levelsEn[level.id];
  return text ? { ...level, ...text } : level;
}

export function localizeLesson(lesson: Lesson, lang: Lang): Lesson {
  if (lang === "sv") return lesson;
  const text = lessonEn[lesson.id];
  if (!text) return lesson;
  return { ...lesson, title: text.title, lede: text.lede, blocks: text.blocks };
}

export function localizeQuestion(question: Question, lang: Lang): Question {
  if (lang === "sv") return question;
  const text = questionEn[question.id];
  if (!text) return question;
  const byId = new Map(text.choices.map((choice) => [choice.id, choice.text]));
  return {
    ...question,
    prompt: text.prompt,
    explanation: text.explanation,
    choices: question.choices.map((choice) => ({ ...choice, text: byId.get(choice.id) ?? choice.text })),
  };
}

export function localizeSql(exercise: SqlExercise, lang: Lang): SqlExercise {
  if (lang === "sv") return exercise;
  const text: SqlText | undefined = sqlExercisesEn[exercise.id];
  return text ? { ...exercise, title: text.title, prompt: text.prompt, hint: text.hint } : exercise;
}

export function localizeCode(exercise: CodeExercise, lang: Lang): CodeExercise {
  if (lang === "sv") return exercise;
  const text: CodeText | undefined = codeExercisesEn[exercise.id];
  if (!text) return exercise;
  return {
    ...exercise,
    title: text.title,
    prompt: text.prompt,
    hint: text.hint,
    cases: exercise.cases.map((item, index) => ({ ...item, label: text.caseLabels[index] ?? item.label })),
  };
}

export function localizeJournal(exercise: JournalExercise, lang: Lang): JournalExercise {
  if (lang === "sv") return exercise;
  const text: JournalText | undefined =
    journalExercisesEn[exercise.id] ?? usJournalExercisesEn[exercise.id] ?? reskontraJournalExercisesEn[exercise.id];
  if (!text) return exercise;
  const labels = new Map(text.accountLabels.map((account) => [account.id, account.label]));
  return {
    ...exercise,
    title: text.title,
    prompt: text.prompt,
    explanation: text.explanation,
    accounts: exercise.accounts.map((account) => ({ ...account, label: labels.get(account.id) ?? account.label })),
  };
}

export function localizeChoice(exercise: ChoiceExercise, lang: Lang): ChoiceExercise {
  if (lang === "sv") return exercise;
  const text: ChoiceText | undefined = choiceExercisesEn[exercise.id];
  if (!text) return exercise;
  const options = new Map(text.options.map((option) => [option.id, option]));
  return {
    ...exercise,
    title: text.title,
    intro: text.intro,
    explanation: text.explanation,
    artifact: exercise.artifact
      ? {
          label: text.artifact?.label ?? exercise.artifact.label,
          text: text.artifact?.text ?? exercise.artifact.text,
        }
      : undefined,
    options: exercise.options.map((option) => {
      const translated = options.get(option.id);
      return translated ? { ...option, label: translated.label, text: translated.text } : option;
    }),
  };
}

export function buildCatalog(lang: Lang) {
  const lessonList = lessons.map((lesson) => localizeLesson(lesson, lang));
  const lessonMap = new Map(lessonList.map((lesson) => [lesson.id, lesson]));
  const questionList = questions.map((question) => localizeQuestion(question, lang));
  const trackList = tracks.map((track) => localizeTrack(track, lang));
  const sqlMap = new Map(sqlExercises.map((exercise) => [exercise.id, localizeSql(exercise, lang)]));
  const codeMap = new Map(codeExercises.map((exercise) => [exercise.id, localizeCode(exercise, lang)]));
  const journalMap = new Map(journalExercises.map((exercise) => [exercise.id, localizeJournal(exercise, lang)]));
  const choiceMap = new Map(choiceExercises.map((exercise) => [exercise.id, localizeChoice(exercise, lang)]));
  return {
    lang,
    tracks: trackList,
    levels: levels.map((level) => localizeLevel(level, lang)),
    lessons: lessonList,
    questions: questionList,
    sources: sources.map((source) => {
      if (lang === "sv") return source;
      return sourcesEn[source.title] ?? source;
    }),
    tables: TABLES.map((table) => ({
      ...table,
      about: lang === "sv" ? table.about : (tablesEn[table.name] ?? table.about),
    })),
    lesson: (id: string) => lessonMap.get(id),
    track: (id: string) => trackList.find((track) => track.id === (id as TrackId)),
    lessonsFor: (trackId: TrackId) => lessonList.filter((lesson) => lesson.trackId === trackId),
    sql: (id: string) => sqlMap.get(id),
    code: (id: string) => codeMap.get(id),
    journal: (id: string) => journalMap.get(id),
    choice: (id: string) => choiceMap.get(id),
  };
}

export type Catalog = ReturnType<typeof buildCatalog>;
