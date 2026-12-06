import { runUserFunction } from "./codeGrade";
import type { CodeCase } from "../content/types";
import type { Lang } from "../i18n";
import type { CodeGrade } from "./codeGrade";
import { say, ui } from "../ui";

const scope = self as unknown as {
  onmessage: ((event: MessageEvent<{ code: string; fnName: string; cases: CodeCase[]; lang?: Lang }>) => void) | null;
  postMessage: (message: { grade: CodeGrade }) => void;
};

scope.onmessage = (event) => {
  const { code, fnName, cases, lang = "sv" } = event.data;
  void runUserFunction(code, fnName, cases, lang)
    .then((grade) => scope.postMessage({ grade }))
    .catch((error: unknown) => {
      const detail = error instanceof Error ? error.message : say(lang, ui.unknownError);
      scope.postMessage({ grade: { ok: false, message: detail, results: [], logs: [] } });
    });
};
