import type { CodeCase } from "../content/types";
import type { Lang } from "../i18n";
import { say, ui } from "../ui";

export type CaseResult = {
  label: string;
  pass: boolean;
  actual: unknown;
  expected: unknown;
  error?: string;
};

export type CodeGrade = {
  ok: boolean;
  message: string;
  results: CaseResult[];
  logs: string[];
};

export function deepEqual(a: unknown, b: unknown): boolean {
  if (typeof a === "number" && typeof b === "number") {
    return Math.abs(a - b) < 1e-9;
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((value, index) => deepEqual(value, b[index]));
  }
  if (a && b && typeof a === "object" && typeof b === "object") {
    const aRecord = a as Record<string, unknown>;
    const bRecord = b as Record<string, unknown>;
    const aKeys = Object.keys(aRecord).sort();
    const bKeys = Object.keys(bRecord).sort();
    return aKeys.length === bKeys.length && aKeys.every((key, index) => key === bKeys[index] && deepEqual(aRecord[key], bRecord[key]));
  }
  return a === b;
}

function preview(value: unknown): string {
  if (typeof value === "string") return value;
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

function withTimeout<T>(work: Promise<T>, ms: number, lang: Lang): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(say(lang, ui.codeTimeout))), ms);
    work.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error instanceof Error ? error : new Error(String(error)));
      },
    );
  });
}

export async function runUserFunction(code: string, fnName: string, cases: CodeCase[], lang: Lang = "sv"): Promise<CodeGrade> {
  if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(fnName)) {
    return { ok: false, message: say(lang, ui.codeBadName), results: [], logs: [] };
  }
  const logs: string[] = [];
  const consoleObj = {
    log: (...args: unknown[]) => {
      if (logs.length < 30) logs.push(args.map((value) => preview(value)).join(" "));
    },
  };
  let fn: (...args: unknown[]) => unknown;
  try {
    const missing = say(lang, ui.codeMissingFn, { name: fnName });
    const factory = new Function(
      "console",
      `"use strict";\n${code}\n; if (typeof ${fnName} !== "function") throw new Error(${JSON.stringify(missing)});\nreturn ${fnName};`,
    ) as (console: { log: (...args: unknown[]) => void }) => (...args: unknown[]) => unknown;
    fn = factory(consoleObj);
  } catch (error) {
    const detail = error instanceof Error ? error.message : say(lang, ui.unknownError);
    return { ok: false, message: say(lang, ui.codeParse, { detail }), results: [], logs };
  }

  const results: CaseResult[] = [];
  for (const testCase of cases) {
    try {
      const actual = await withTimeout(Promise.resolve(fn(...testCase.args)), 400, lang);
      const pass = deepEqual(actual, testCase.expected);
      results.push({ label: testCase.label, pass, actual, expected: testCase.expected });
    } catch (error) {
      const detail = error instanceof Error ? error.message : say(lang, ui.unknownError);
      results.push({ label: testCase.label, pass: false, actual: undefined, expected: testCase.expected, error: detail });
    }
  }

  const passed = results.filter((result) => result.pass).length;
  const ok = results.length > 0 && passed === results.length;
  return {
    ok,
    message: ok ? say(lang, ui.codeAll) : say(lang, ui.codeSome, { passed, total: results.length }),
    results,
    logs,
  };
}
