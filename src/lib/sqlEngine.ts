import initSqlJs from "sql.js";
import wasmUrl from "sql.js/dist/sql-wasm.wasm?url";
import { SEED_SQL } from "../content/database";
import type { Lang } from "../i18n";
import { say, ui } from "../ui";
import { executeSelect, gradeQuery, isReadOnlySelect, type SqlGrade, type Table } from "./sqlGrade";

let loading: ReturnType<typeof initSqlJs> | null = null;

function loadSql() {
  if (!loading) loading = initSqlJs({ locateFile: () => wasmUrl });
  return loading;
}

async function withDatabase<T>(fn: (db: import("sql.js").Database) => T): Promise<T> {
  const SQL = await loadSql();
  const db = new SQL.Database();
  try {
    db.run(SEED_SQL);
    return fn(db);
  } finally {
    db.close();
  }
}

export async function checkSql(userSql: string, solutionSql: string, orderMatters: boolean, lang: Lang = "sv"): Promise<SqlGrade> {
  return withDatabase((db) => gradeQuery(db, userSql, solutionSql, orderMatters, lang));
}

export async function runSelect(sql: string, lang: Lang = "sv"): Promise<{ ok: true; table: Table } | { ok: false; message: string }> {
  if (!isReadOnlySelect(sql)) {
    return { ok: false, message: say(lang, ui.sqlRunOnly) };
  }
  try {
    const table = await withDatabase((db) => executeSelect(db, sql));
    return { ok: true, table };
  } catch (error) {
    const detail = error instanceof Error ? error.message : say(lang, ui.unknownError);
    return { ok: false, message: say(lang, ui.sqlSyntax, { detail }) };
  }
}
