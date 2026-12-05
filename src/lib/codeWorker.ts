import { runUserFunction } from "./codeGrade";
import type { CodeCase } from "../content/types";
import type { CodeGrade } from "./codeGrade";

const scope = self as unknown as {
  onmessage: ((event: MessageEvent<{ code: string; fnName: string; cases: CodeCase[] }>) => void) | null;
  postMessage: (message: { grade: CodeGrade }) => void;
};

scope.onmessage = (event) => {
  const { code, fnName, cases } = event.data;
  void runUserFunction(code, fnName, cases)
    .then((grade) => scope.postMessage({ grade }))
    .catch((error: unknown) => {
      const detail = error instanceof Error ? error.message : "Okänt fel";
      scope.postMessage({ grade: { ok: false, message: detail, results: [], logs: [] } });
    });
};
