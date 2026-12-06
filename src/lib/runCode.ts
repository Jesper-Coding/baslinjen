import type { CodeCase } from "../content/types";
import type { Lang } from "../i18n";
import { say, ui } from "../ui";
import { runUserFunction, type CodeGrade } from "./codeGrade";

export function runCode(code: string, fnName: string, cases: CodeCase[], lang: Lang = "sv"): Promise<CodeGrade> {
  if (typeof Worker === "undefined") {
    return Promise.resolve(runUserFunction(code, fnName, cases, lang));
  }
  return new Promise((resolve) => {
    let worker: Worker;
    try {
      worker = new Worker(new URL("./codeWorker.ts", import.meta.url), { type: "module" });
    } catch {
      resolve(runUserFunction(code, fnName, cases, lang));
      return;
    }
    const timer = window.setTimeout(() => {
      worker.terminate();
      resolve({
        ok: false,
        message: say(lang, ui.codeSlow),
        results: [],
        logs: [],
      });
    }, 1500);
    worker.onmessage = (event: MessageEvent<{ grade: CodeGrade }>) => {
      window.clearTimeout(timer);
      worker.terminate();
      resolve(event.data.grade);
    };
    worker.onerror = () => {
      window.clearTimeout(timer);
      worker.terminate();
      resolve(runUserFunction(code, fnName, cases, lang));
    };
    worker.postMessage({ code, fnName, cases, lang });
  });
}
