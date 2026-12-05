import type { CodeCase } from "../content/types";
import { runUserFunction, type CodeGrade } from "./codeGrade";

export function runCode(code: string, fnName: string, cases: CodeCase[]): Promise<CodeGrade> {
  if (typeof Worker === "undefined") {
    return Promise.resolve(runUserFunction(code, fnName, cases));
  }
  return new Promise((resolve) => {
    let worker: Worker;
    try {
      worker = new Worker(new URL("./codeWorker.ts", import.meta.url), { type: "module" });
    } catch {
      resolve(runUserFunction(code, fnName, cases));
      return;
    }
    const timer = window.setTimeout(() => {
      worker.terminate();
      resolve({
        ok: false,
        message: "Koden tog för lång tid. Kolla om en loop aldrig tar slut.",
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
      resolve(runUserFunction(code, fnName, cases));
    };
    worker.postMessage({ code, fnName, cases });
  });
}
