import { buildSweden } from "./se";
import { buildUsa } from "./us";
import type { SimCase } from "./types";

export const simCases: SimCase[] = [buildSweden(), buildUsa()];

export function simCaseById(id: string): SimCase | undefined {
  return simCases.find((item) => item.id === id);
}

export type { Account, Audit, Bi, Currency, JournalLine, SimCase, SimDocument, SimEvent, SimRole } from "./types";
