import { useSyncExternalStore } from "react";
import type { JournalLine } from "../content/sim/types";

export const SIM_KEY = "baslinjen-sim-v1";

export type SimStatus = "draft" | "correct" | "revealed";

export type SimEntry = {
  lines: JournalLine[];
  status: SimStatus;
};

export type SimState = {
  version: 1;
  difficulty: "help" | "solo";
  cases: Record<string, Record<string, SimEntry>>;
};

const empty = (): SimState => ({ version: 1, difficulty: "help", cases: {} });

function sanitizeLines(value: unknown): JournalLine[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((line) => {
    if (!line || typeof line !== "object") return [];
    const row = line as Partial<JournalLine>;
    if ((row.side !== "debet" && row.side !== "kredit") || typeof row.account !== "string" || typeof row.amount !== "number") return [];
    return [{ side: row.side, account: row.account, amount: row.amount }];
  });
}

function load(): SimState {
  try {
    if (typeof localStorage === "undefined") return empty();
    const raw = localStorage.getItem(SIM_KEY);
    if (!raw) return empty();
    const parsed = JSON.parse(raw) as Partial<SimState>;
    if (parsed.version !== 1) return empty();
    const cases: SimState["cases"] = {};
    for (const [caseId, events] of Object.entries(parsed.cases ?? {})) {
      cases[caseId] = {};
      for (const [eventId, entry] of Object.entries(events ?? {})) {
        const status = entry?.status === "correct" || entry?.status === "revealed" ? entry.status : "draft";
        cases[caseId][eventId] = { status, lines: sanitizeLines(entry?.lines) };
      }
    }
    return { version: 1, difficulty: parsed.difficulty === "solo" ? "solo" : "help", cases };
  } catch {
    return empty();
  }
}

let state = load();
const listeners = new Set<() => void>();

function emit() {
  try {
    localStorage.setItem(SIM_KEY, JSON.stringify(state));
  } catch {
    /* Private mode can block storage. The year still works until the tab closes. */
  }
  listeners.forEach((listener) => listener());
}

export function getSim(): SimState {
  return state;
}

export function subscribeSim(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useSim(): SimState {
  return useSyncExternalStore(subscribeSim, getSim, getSim);
}

export function setDifficulty(difficulty: "help" | "solo") {
  if (state.difficulty === difficulty) return;
  state = { ...state, difficulty };
  emit();
}

export function entryFor(caseId: string, eventId: string): SimEntry {
  return state.cases[caseId]?.[eventId] ?? { lines: [], status: "draft" };
}

export function saveEntry(caseId: string, eventId: string, entry: SimEntry) {
  const cases = { ...state.cases, [caseId]: { ...(state.cases[caseId] ?? {}), [eventId]: entry } };
  state = { ...state, cases };
  emit();
}

export function resetCase(caseId: string) {
  const cases = { ...state.cases };
  delete cases[caseId];
  state = { ...state, cases };
  emit();
}

export function isPosted(entry: SimEntry | undefined): boolean {
  return entry?.status === "correct" || entry?.status === "revealed";
}
