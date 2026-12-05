import type { JournalLine } from "../content/types";

export function lineKey(line: JournalLine): string {
  return `${line.side}|${line.account}|${line.amount}`;
}

export function sumSide(lines: JournalLine[], side: JournalLine["side"]): number {
  return lines.filter((line) => line.side === side).reduce((sum, line) => sum + line.amount, 0);
}

export function gradeJournal(actual: JournalLine[], expected: JournalLine[]): { ok: boolean; message: string } {
  if (actual.length === 0) {
    return { ok: false, message: "Lägg till minst en rad." };
  }
  if (actual.some((line) => !Number.isInteger(line.amount) || line.amount <= 0)) {
    return { ok: false, message: "Varje belopp ska vara ett positivt helt antal kronor." };
  }
  const debet = sumSide(actual, "debet");
  const kredit = sumSide(actual, "kredit");
  if (debet !== kredit) {
    return {
      ok: false,
      message: `Debet är ${debet} kr och kredit är ${kredit} kr. I en verifikation ska sidorna vara lika.`,
    };
  }
  const left = actual.map(lineKey).sort();
  const right = expected.map(lineKey).sort();
  const same = left.length === right.length && left.every((value, index) => value === right[index]);
  if (!same) {
    return { ok: false, message: "Summan går ihop, men någon rad har fel sida, fel konto eller fel belopp." };
  }
  return { ok: true, message: "Bokningen stämmer." };
}
