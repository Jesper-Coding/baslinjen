export type Cell = number | string | null;

export type Table = {
  columns: string[];
  rows: Cell[][];
};

export type SqlDb = {
  prepare(sql: string): {
    step(): boolean;
    get(): unknown[];
    getColumnNames(): string[];
    free(): void;
  };
};

export type SqlGrade = {
  ok: boolean;
  message: string;
  actual: Table | null;
  expected: Table | null;
};

const FORBIDDEN =
  /\b(insert|update|delete|drop|alter|attach|detach|pragma|replace|create|vacuum|reindex|begin|commit|rollback)\b/i;

export function isReadOnlySelect(sql: string): boolean {
  const stripped = sql
    .replace(/--[^\n]*/g, " ")
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .trim();
  const parts = stripped
    .split(";")
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length !== 1) return false;
  if (FORBIDDEN.test(parts[0])) return false;
  return /^(select|with)\b/i.test(parts[0]);
}

function toCell(value: unknown): Cell {
  if (value === null || value === undefined) return null;
  if (typeof value === "number") return value;
  if (typeof value === "bigint") return Number(value);
  if (value instanceof Uint8Array) return "[blob]";
  return String(value);
}

export function executeSelect(db: SqlDb, sql: string): Table {
  const stmt = db.prepare(sql);
  try {
    const columns = stmt.getColumnNames();
    const rows: Cell[][] = [];
    while (stmt.step()) {
      rows.push(stmt.get().map(toCell));
    }
    return { columns, rows };
  } finally {
    stmt.free();
  }
}

function columnKey(name: string): string {
  return name.trim().toLowerCase();
}

function valuesEqual(a: Cell, b: Cell): boolean {
  if (typeof a === "number" && typeof b === "number") {
    return Math.abs(a - b) < 0.0001;
  }
  return a === b;
}

function rowSortKey(row: Cell[]): string {
  return JSON.stringify(row);
}

export function compareTables(actual: Table, expected: Table, orderMatters: boolean): SqlGrade {
  const actualKeys = actual.columns.map(columnKey);
  const expectedKeys = expected.columns.map(columnKey);

  if (new Set(actualKeys).size !== actualKeys.length) {
    return {
      ok: false,
      message: "Två kolumner fick samma namn. Ge dem olika alias, till exempel antal och summa.",
      actual,
      expected,
    };
  }

  if (actualKeys.length !== expectedKeys.length || actualKeys.some((key) => !expectedKeys.includes(key))) {
    return {
      ok: false,
      message: `Kolumnerna ska vara ${expected.columns.join(", ")}. Din fråga gav ${actual.columns.join(", ") || "inga kolumner"}.`,
      actual,
      expected,
    };
  }

  const indexInActual = expectedKeys.map((key) => actualKeys.indexOf(key));
  const aligned = actual.rows.map((row) => indexInActual.map((index) => row[index]));

  if (aligned.length !== expected.rows.length) {
    return {
      ok: false,
      message: `Du fick ${aligned.length} rader. Rätt resultat har ${expected.rows.length} rader.`,
      actual,
      expected,
    };
  }

  const left = orderMatters ? aligned : [...aligned].sort((a, b) => rowSortKey(a).localeCompare(rowSortKey(b)));
  const right = orderMatters
    ? expected.rows
    : [...expected.rows].sort((a, b) => rowSortKey(a).localeCompare(rowSortKey(b)));

  for (let r = 0; r < left.length; r += 1) {
    for (let c = 0; c < right[r].length; c += 1) {
      if (!valuesEqual(left[r][c], right[r][c])) {
        return {
          ok: false,
          message: orderMatters
            ? "Rätt antal rader, men ordningen eller värdena stämmer inte."
            : "Rätt antal rader, men värdena stämmer inte.",
          actual,
          expected,
        };
      }
    }
  }

  return { ok: true, message: "Rätt. Resultatet matchar.", actual, expected };
}

export function gradeQuery(db: SqlDb, userSql: string, solutionSql: string, orderMatters: boolean): SqlGrade {
  if (!userSql.trim()) {
    return { ok: false, message: "Skriv en fråga först.", actual: null, expected: null };
  }
  if (!isReadOnlySelect(userSql)) {
    return {
      ok: false,
      message: "Övningen tar bara en enda SELECT-fråga. Databasen går inte att ändra.",
      actual: null,
      expected: null,
    };
  }
  try {
    const actual = executeSelect(db, userSql);
    const expected = executeSelect(db, solutionSql);
    return compareTables(actual, expected, orderMatters);
  } catch (error) {
    const detail = error instanceof Error ? error.message : "Okänt fel";
    return {
      ok: false,
      message: `SQLite förstod inte frågan: ${detail}`,
      actual: null,
      expected: null,
    };
  }
}
