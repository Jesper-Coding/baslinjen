import type { JournalLine } from "../content/types";
import type { Lang } from "../i18n";
import { say, ui } from "../ui";

export function lineKey(line: JournalLine): string {
  return `${line.side}|${line.account}|${line.amount}`;
}

export function sumSide(lines: JournalLine[], side: JournalLine["side"]): number {
  return lines.filter((line) => line.side === side).reduce((sum, line) => sum + line.amount, 0);
}

export function gradeJournal(
  actual: JournalLine[],
  expected: JournalLine[],
  lang: Lang = "sv",
  unit = "kr",
): { ok: boolean; message: string } {
  if (actual.length === 0) {
    return { ok: false, message: say(lang, ui.journalEmpty) };
  }
  if (actual.some((line) => !Number.isInteger(line.amount) || line.amount <= 0)) {
    return { ok: false, message: say(lang, ui.journalAmount) };
  }
  const debet = sumSide(actual, "debet");
  const kredit = sumSide(actual, "kredit");
  if (debet !== kredit) {
    return {
      ok: false,
      message: say(lang, ui.journalSides, { debet, kredit, unit }),
    };
  }
  const left = actual.map(lineKey).sort();
  const right = expected.map(lineKey).sort();
  const same = left.length === right.length && left.every((value, index) => value === right[index]);
  if (!same) {
    return { ok: false, message: say(lang, ui.journalMismatch) };
  }
  return { ok: true, message: say(lang, ui.journalOk) };
}
