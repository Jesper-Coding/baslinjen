import { useSyncExternalStore } from "react";
import type { Lesson } from "./content/types";
import { exerciseIds } from "./content/index";
import { previousIsoDate, stockholmToday } from "./lib/dates";

export type ProgressState = {
  version: 1;
  theme: "light" | "dark";
  answers: Record<string, { choiceId: string; correct: boolean }>;
  passed: Record<string, true>;
  streak: { count: number; lastDate: string | null };
};

const KEY = "baslinjen-progress-v1";
const DRAFT_KEY = "baslinjen-drafts-v1";

function systemTheme(): "light" | "dark" {
  if (typeof document !== "undefined" && document.documentElement.dataset.theme === "dark") return "dark";
  if (typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches) return "dark";
  return "light";
}

function initial(): ProgressState {
  return { version: 1, theme: systemTheme(), answers: {}, passed: {}, streak: { count: 0, lastDate: null } };
}

let state = initial();
const listeners = new Set<() => void>();

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* Privat läge kan blockera lagring. Appen fungerar ändå tills fliken stängs. */
  }
}

function applyTheme(theme: "light" | "dark") {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#10211c" : "#0e6b52");
}

function emit() {
  persist();
  applyTheme(state.theme);
  listeners.forEach((listener) => listener());
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    if (parsed.version !== 1) return;
    state = {
      ...initial(),
      theme: parsed.theme === "dark" || parsed.theme === "light" ? parsed.theme : systemTheme(),
      answers: parsed.answers ?? {},
      passed: parsed.passed ?? {},
      streak: parsed.streak ?? { count: 0, lastDate: null },
    };
  } catch {
    state = initial();
  }
}

if (typeof window !== "undefined") {
  load();
  applyTheme(state.theme);
}

export function getProgress(): ProgressState {
  return state;
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, getProgress, getProgress);
}

function withStreak(next: ProgressState): ProgressState {
  const today = stockholmToday();
  if (next.streak.lastDate === today) return next;
  const count = next.streak.lastDate === previousIsoDate(today) ? next.streak.count + 1 : 1;
  return { ...next, streak: { count, lastDate: today } };
}

export function answerQuestion(id: string, choiceId: string, correct: boolean) {
  state = withStreak({
    ...state,
    answers: { ...state.answers, [id]: { choiceId, correct } },
  });
  emit();
}

export function clearAnswer(id: string) {
  const answers = { ...state.answers };
  delete answers[id];
  state = { ...state, answers };
  emit();
}

export function markPassed(id: string) {
  if (state.passed[id]) return;
  state = withStreak({ ...state, passed: { ...state.passed, [id]: true } });
  emit();
}

export function setTheme(theme: "light" | "dark") {
  state = { ...state, theme };
  emit();
}

export function resetProgress() {
  const theme = state.theme;
  state = { ...initial(), theme };
  try {
    localStorage.removeItem(DRAFT_KEY);
  } catch {
    /* ignore */
  }
  emit();
}

export function visibleStreak(progress: ProgressState = state): number {
  if (!progress.streak.lastDate) return 0;
  const today = stockholmToday();
  if (progress.streak.lastDate === today || progress.streak.lastDate === previousIsoDate(today)) {
    return progress.streak.count;
  }
  return 0;
}

export function lessonStats(lesson: Lesson, progress: ProgressState) {
  const ids = exerciseIds(lesson);
  const questionsAnswered = lesson.questionIds.filter((id) => progress.answers[id]).length;
  const questionsCorrect = lesson.questionIds.filter((id) => progress.answers[id]?.correct).length;
  const exercisesPassed = ids.filter((id) => progress.passed[id]).length;
  const complete = questionsAnswered === lesson.questionIds.length && exercisesPassed === ids.length;
  return {
    questionsAnswered,
    questionsCorrect,
    questionTotal: lesson.questionIds.length,
    exercisesPassed,
    exerciseTotal: ids.length,
    complete,
  };
}

type DraftStore = { sql?: Record<string, string>; code?: Record<string, string>; journal?: Record<string, string> };

function readDrafts(): DraftStore {
  try {
    return JSON.parse(localStorage.getItem(DRAFT_KEY) || "{}") as DraftStore;
  } catch {
    return {};
  }
}

export function loadDraft(kind: keyof DraftStore, id: string, fallback: string): string {
  return readDrafts()[kind]?.[id] ?? fallback;
}

export function saveDraft(kind: keyof DraftStore, id: string, value: string) {
  try {
    const all = readDrafts();
    const bucket = { ...(all[kind] ?? {}) };
    bucket[id] = value;
    all[kind] = bucket;
    localStorage.setItem(DRAFT_KEY, JSON.stringify(all));
  } catch {
    /* ignore */
  }
}
