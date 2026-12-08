import { existsSync, readFileSync } from "node:fs";
import { SEED_SQL } from "../src/content/database";
import { accountingLessonsEn, accountingQuestionsEn, journalExercisesEn } from "../src/content/en/accounting";
import { usJournalExercisesEn, usLessonsEn, usQuestionsEn } from "../src/content/en/accounting-us";
import { reskontraJournalExercisesEn, reskontraLessonsEn, reskontraQuestionsEn } from "../src/content/en/reskontra";
import { aiLessonsEn, aiQuestionsEn, choiceExercisesEn } from "../src/content/en/ai";
import { analysisLessonsEn, analysisQuestionsEn } from "../src/content/en/analysis";
import { levelsEn, sourcesEn, tablesEn, tracksEn } from "../src/content/en/meta";
import { codeExercisesEn, programmingLessonsEn, programmingQuestionsEn } from "../src/content/en/programming";
import type { ChoiceText, CodeText, JournalText, LessonText, QuestionText, SqlText } from "../src/content/en/shape";
import { sqlExercisesEn, sqlLessonsEn, sqlQuestionsEn } from "../src/content/en/sql";
import {
  choiceExercises,
  codeExercises,
  journalExercises,
  lessons,
  levels,
  questions,
  sources,
  sqlExercises,
  tracks,
} from "../src/content/index";
import { TABLES } from "../src/content/database";
import type { Block } from "../src/content/types";
import { ui } from "../src/ui";

const lessonEn: Record<string, LessonText> = {
  ...sqlLessonsEn,
  ...programmingLessonsEn,
  ...accountingLessonsEn,
  ...reskontraLessonsEn,
  ...usLessonsEn,
  ...analysisLessonsEn,
  ...aiLessonsEn,
};
const questionEn: Record<string, QuestionText> = {
  ...sqlQuestionsEn,
  ...programmingQuestionsEn,
  ...accountingQuestionsEn,
  ...reskontraQuestionsEn,
  ...usQuestionsEn,
  ...analysisQuestionsEn,
  ...aiQuestionsEn,
};

const SAME_OK = new Set([
  "SQL",
  "AI",
  "BAS",
  "K2",
  "K3",
  "DAX",
  "NULL",
  "SELECT",
  "FROM",
  "WHERE",
  "JOIN",
  "AND",
  "OR",
  "ASC",
  "DESC",
  "COUNT",
  "SUM",
  "AVG",
  "HAVING",
  "PDF",
  "IT",
  "Excel",
  "Power BI",
  "Quiz",
  "quiz",
  "min",
  "Baslinjen",
  "namn",
  "ort",
  "status",
  "antal",
  "belopp",
  "summa",
  "snitt",
  "obetalt",
  "resultat",
  "ackumulerat",
  "klass",
  "forening_id",
  "yta_kvm",
  "nummer",
  "manad",
  "byggar",
  "intakt",
  "kostnad",
  "leverantor",
  "beskrivning",
  "datum",
  "moms_procent",
  "inflytt",
  "budget",
  "utfall",
  "kalla",
  "id",
  "ar",
]);

const KEEP_TOKENS = [
  "7832",
  "7821",
  "1119",
  "1220",
  "1229",
  "2081",
  "2083",
  "2087",
  "2088",
  "2091",
  "2099",
  "2892",
  "2611",
  "2621",
  "2631",
  "2641",
  "2650",
  "3001",
  "3002",
  "3003",
  "3004",
  "3910",
  "3911",
  "5170",
  "5020",
  "1630",
  "1730",
  "1930",
  "2440",
  "1510",
  "1511",
  "1519",
  "1790",
  "2429",
  "2441",
  "2995",
  "3590",
  "3740",
  "3950",
  "4010",
  "6351",
  "6352",
  "8313",
  "8422",
  "6540",
  "6110",
  "K3",
  "K2",
  "BFNAR",
  "GDPR",
];

function isDataValue(text: string): boolean {
  const value = text.trim();
  return value.length > 0 && SEED_SQL.includes(`'${value}'`);
}

function numeric(text: string): boolean {
  return /^[\d\s.,:%+×/()\u2212–-]+$/.test(text.trim());
}

function isSqlFragment(text: string): boolean {
  const value = text.trim();
  if (/^(SELECT|WITH|ORDER BY|GROUP BY|WHERE|HAVING|JOIN|LEFT JOIN|INNER JOIN)\b/i.test(value)) return true;
  if (/^(COUNT|SUM|AVG|MIN|MAX|NULLIF|COALESCE|CASE)\s*\(/i.test(value)) return true;
  if (/^[\w.*()]+\s*(=|<>|!=|<=|>=|<|>)\s*/.test(value)) return true;
  return false;
}

const SWEDISH_WORD =
  /\b(och|att|ett|den|det|som|med|för|av|till|på|är|inte|ska|har|när|eller|från|utan|varje|alla|bara|vid|denna|detta|efter|innan|under|över|måste|blir|fel|konto|kontot|moms|debet|kredit|bokför|bokförs|kostnad|intäkt|skuld|tillgång|verifikation|avgift|faktura|förening|rätt|först|sedan|också|får|gör|samma|annan|andra|någon|något|inga|ingen|både|eftersom|därför|alltså|endast|själv|själva|hög|låg|mellan|vänster|om)\b/i;

function isCodeLike(text: string): boolean {
  const value = text.trim();
  if (isSqlFragment(value)) return true;
  if (/^(const |let |var |function |def |if |for |return |class |import |SET )/i.test(value)) return true;
  if (/:=/.test(value)) return true;
  if (/=/.test(value) && /\d/.test(value) && !/[åäöÅÄÖ]/.test(value)) return true;
  if (/^[A-Za-z_][\w]*(\.[A-Za-z_][\w]*)+$/.test(value)) return true;
  if (/^["'][^"']*["']$/.test(value)) return true;
  if (/[{}();]/.test(value) && !/[åäöÅÄÖ]/.test(value)) return true;
  return false;
}

function proseSameOk(text: string): boolean {
  const value = text.trim();
  if (value.length <= 2) return true;
  if (SAME_OK.has(value) || numeric(value) || value.startsWith("Brf ") || isDataValue(value) || isCodeLike(value)) return true;
  if (/[åäöÅÄÖ]/.test(value) || SWEDISH_WORD.test(value)) return false;
  return true;
}

function cellSameOk(text: string): boolean {
  const value = text.trim();
  if (proseSameOk(value)) return true;
  const words = value.split(/\s+/);
  return words.every((word) => {
    const cleaned = word.replace(/[.,:;]+$/g, "");
    return proseSameOk(cleaned) || SAME_OK.has(cleaned) || numeric(cleaned);
  });
}

function isCodeSample(text: string): boolean {
  const first = text.trim().split("\n")[0]?.trim() ?? "";
  if (/^(SELECT|WITH|WHERE|CREATE|EXPLAIN)\b/i.test(first)) return true;
  if (/^(const |let |function |if \(|for |async |return )/.test(first)) return true;
  if (/^=[A-Za-z(]/.test(first)) return true;
  if (/\b(SUM|CALCULATE|DIVIDE)\b/.test(text) && /=\s*(SUM|CALCULATE|DIVIDE)\b/.test(text)) return true;
  return false;
}

export function checkTranslations(check: (name: string, ok: boolean, detail?: string) => void) {
  const prose = (path: string, sv: string, en: string) => {
    check(`${path} har svensk text`, sv.trim().length > 0);
    check(`${path} har engelsk text`, en.trim().length > 0, en);
    if (sv.trim() === en.trim()) {
      check(`${path} är översatt`, proseSameOk(sv), sv.slice(0, 90));
    } else if (sv.trim().length > 80 && en.trim().length < sv.trim().length * 0.25) {
      check(`${path} engelska är inte för kort`, false, en.slice(0, 90));
    }
    for (const token of KEEP_TOKENS) {
      if (sv.includes(token)) check(`${path} behåller ${token}`, en.includes(token));
    }
    if (/1 april 2026/i.test(sv)) check(`${path} behåller 1 april 2026`, /april 2026/i.test(en));
    if (/1 april 2027/i.test(sv)) check(`${path} behåller 1 april 2027`, /april 2027/i.test(en));
    if (/31 december 2025/i.test(sv)) check(`${path} behåller 31 december 2025`, /december 2025/i.test(en));
    if (sv.includes("20,6")) check(`${path} behåller 20,6`, /20[.,]6/.test(en));
    if (sv.includes("tidsbegränsade")) {
      check(`${path} behåller förbehållet om tidsbegränsad sats`, /time-limited|limited in time|temporary|may not last|not permanent/i.test(en));
    }
    if (sv.includes("kan vara det gemensamma motkontot")) {
      check(`${path} behåller förbehållet om 1119`, /may be|can be|might be/i.test(en));
    }
  };

  const keysMatch = (path: string, swedishIds: string[], english: Record<string, unknown>) => {
    const extra = Object.keys(english).filter((id) => !swedishIds.includes(id));
    const missing = swedishIds.filter((id) => !english[id]);
    check(`${path} saknar ingen översättning`, missing.length === 0, missing.join(", "));
    check(`${path} har inga extra id`, extra.length === 0, extra.join(", "));
  };

  keysMatch("nivåer", levels.map((level) => level.id), levelsEn);
  for (const level of levels) {
    const en = levelsEn[level.id];
    if (!en) continue;
    prose(`nivå ${level.id} titel`, level.title, en.title);
    prose(`nivå ${level.id} text`, level.text, en.text);
  }

  keysMatch("spår", tracks.map((track) => track.id), tracksEn);
  for (const track of tracks) {
    const en = tracksEn[track.id];
    if (!en) continue;
    prose(`spår ${track.id} titel`, track.title, en.title);
    prose(`spår ${track.id} kicker`, track.kicker, en.kicker);
    prose(`spår ${track.id} blurb`, track.blurb, en.blurb);
  }

  keysMatch("källor", sources.map((source) => source.title), sourcesEn);
  for (const source of sources) {
    const en = sourcesEn[source.title];
    if (!en) continue;
    prose(`källa ${source.title} titel`, source.title, en.title);
    prose(`källa ${source.title}`, source.detail, en.detail);
  }

  keysMatch("tabeller", TABLES.map((table) => table.name), tablesEn);
  for (const table of TABLES) {
    const en = tablesEn[table.name];
    if (!en) continue;
    prose(`tabell ${table.name}`, table.about, en);
  }

  keysMatch("lektioner", lessons.map((lesson) => lesson.id), lessonEn);
  for (const lesson of lessons) {
    const en = lessonEn[lesson.id];
    if (!en) continue;
    prose(`lektion ${lesson.id} titel`, lesson.title, en.title);
    prose(`lektion ${lesson.id} ingress`, lesson.lede, en.lede);
    check(`lektion ${lesson.id} block`, en.blocks.length === lesson.blocks.length, `${en.blocks.length} mot ${lesson.blocks.length}`);
    lesson.blocks.forEach((block, index) => compareBlock(`lektion ${lesson.id} block ${index}`, block, en.blocks[index], check, prose));
    const expectedVideo: Record<string, { sv: string; en: string }> = {
      "sql-select": { sv: "videos/sql-01-select.sv.mp4", en: "videos/sql-01-select.en.mp4?v=2" },
      "sql-where": { sv: "videos/sql-02-where.sv.mp4", en: "videos/sql-02-where.en.mp4?v=2" },
      "sql-order": { sv: "videos/sql-03-order-by.sv.mp4", en: "videos/sql-03-order-by.en.mp4?v=2" },
      "sql-agg": { sv: "videos/sql-04-count-sum-avg.sv.mp4", en: "videos/sql-04-count-sum-avg.en.mp4?v=2" },
      "sql-group": { sv: "videos/sql-05-group-by.sv.mp4", en: "videos/sql-05-group-by.en.mp4" },
      "sql-having": { sv: "videos/sql-06-having.sv.mp4", en: "videos/sql-06-having.en.mp4" },
      "sql-join": { sv: "videos/sql-07-join.sv.mp4", en: "videos/sql-07-join.en.mp4" },
      "sql-case": { sv: "videos/sql-08-case-null.sv.mp4", en: "videos/sql-08-case-null.en.mp4" },
      "sql-sub": { sv: "videos/sql-09-subqueries.sv.mp4", en: "videos/sql-09-subqueries.en.mp4" },
      "sql-cte": { sv: "videos/sql-10-cte.sv.mp4", en: "videos/sql-10-cte.en.mp4" },
      "sql-fonster": { sv: "videos/sql-11-window.sv.mp4", en: "videos/sql-11-window.en.mp4" },
      "sql-kvalitet": { sv: "videos/sql-12-data-quality.sv.mp4", en: "videos/sql-12-data-quality.en.mp4" },
    };
    const video = expectedVideo[lesson.id];
    if (lesson.trackId === "sql") check(`sql-lektion ${lesson.id} har video`, Boolean(video));
    if (video) {
      check(`video ${lesson.id} sv`, lesson.video?.sv === video.sv, lesson.video?.sv);
      check(`video ${lesson.id} en`, lesson.video?.en === video.en, lesson.video?.en);
    }
    for (const lang of ["sv", "en"] as const) {
      const path = lesson.video?.[lang];
      if (!path) continue;
      check(`video ${lesson.id} ${lang} är relativ`, !path.startsWith("/") && !path.startsWith("baslinjen/"), path);
      const file = new URL(`../public/${path.split("?")[0]}`, import.meta.url);
      check(`video fil ${path}`, existsSync(file), file.pathname);
    }
  }

  keysMatch("frågor", questions.map((question) => question.id), questionEn);
  for (const question of questions) {
    const en = questionEn[question.id];
    if (!en) continue;
    prose(`fråga ${question.id}`, question.prompt, en.prompt);
    prose(`förklaring ${question.id}`, question.explanation, en.explanation);
    check(`förklaring ${question.id} längd`, en.explanation.trim().length > 20);
    const ids = question.choices.map((choice) => choice.id);
    check(
      `val ${question.id}`,
      en.choices.length === question.choices.length && en.choices.every((choice, index) => choice.id === ids[index]),
      en.choices.map((choice) => choice.id).join(","),
    );
    question.choices.forEach((choice, index) => {
      const translated = en.choices[index];
      if (translated) prose(`fråga ${question.id} ${choice.id}`, choice.text, translated.text);
    });
  }

  keysMatch("sql", sqlExercises.map((exercise) => exercise.id), sqlExercisesEn);
  for (const exercise of sqlExercises) {
    const en: SqlText | undefined = sqlExercisesEn[exercise.id];
    if (!en) continue;
    prose(`sql ${exercise.id} titel`, exercise.title, en.title);
    prose(`sql ${exercise.id} uppgift`, exercise.prompt, en.prompt);
    prose(`sql ${exercise.id} tips`, exercise.hint, en.hint);
    keepQuoted(`sql ${exercise.id}`, exercise.prompt, en.prompt, check);
    keepQuoted(`sql ${exercise.id} tips`, exercise.hint, en.hint, check);
  }

  keysMatch("kod", codeExercises.map((exercise) => exercise.id), codeExercisesEn);
  for (const exercise of codeExercises) {
    const en: CodeText | undefined = codeExercisesEn[exercise.id];
    if (!en) continue;
    prose(`kod ${exercise.id} titel`, exercise.title, en.title);
    prose(`kod ${exercise.id} uppgift`, exercise.prompt, en.prompt);
    prose(`kod ${exercise.id} tips`, exercise.hint, en.hint);
    keepQuoted(`kod ${exercise.id}`, exercise.prompt, en.prompt, check);
    keepQuoted(`kod ${exercise.id} tips`, exercise.hint, en.hint, check);
    check(`kod ${exercise.id} exempel`, en.caseLabels.length === exercise.cases.length, String(en.caseLabels.length));
    exercise.cases.forEach((item, index) => {
      const label = en.caseLabels[index];
      if (label) prose(`kod ${exercise.id} exempel ${index}`, item.label, label);
    });
  }

  const journalEn = { ...journalExercisesEn, ...usJournalExercisesEn, ...reskontraJournalExercisesEn };
  keysMatch("verifikation", journalExercises.map((exercise) => exercise.id), journalEn);
  for (const exercise of journalExercises) {
    const en: JournalText | undefined = journalEn[exercise.id];
    if (!en) continue;
    prose(`verifikation ${exercise.id} titel`, exercise.title, en.title);
    prose(`verifikation ${exercise.id} uppgift`, exercise.prompt, en.prompt);
    prose(`verifikation ${exercise.id} förklaring`, exercise.explanation, en.explanation);
    const ids = exercise.accounts.map((account) => account.id);
    check(
      `verifikation ${exercise.id} konton`,
      en.accountLabels.length === ids.length && en.accountLabels.every((account, index) => account.id === ids[index]),
      en.accountLabels.map((account) => account.id).join(","),
    );
    exercise.accounts.forEach((account, index) => {
      const label = en.accountLabels[index]?.label;
      if (!label) return;
      check(`verifikation ${exercise.id} konto ${account.id} nummer`, label.includes(account.id));
      prose(`verifikation ${exercise.id} konto ${account.id}`, account.label, label);
    });
  }

  keysMatch("ai-val", choiceExercises.map((exercise) => exercise.id), choiceExercisesEn);
  for (const exercise of choiceExercises) {
    const en: ChoiceText | undefined = choiceExercisesEn[exercise.id];
    if (!en) continue;
    prose(`val ${exercise.id} titel`, exercise.title, en.title);
    prose(`val ${exercise.id} intro`, exercise.intro, en.intro);
    prose(`val ${exercise.id} förklaring`, exercise.explanation, en.explanation);
    if (exercise.artifact) {
      check(`val ${exercise.id} har artifact`, Boolean(en.artifact));
      if (en.artifact) {
        prose(`val ${exercise.id} artifact-etikett`, exercise.artifact.label, en.artifact.label);
        if (isCodeSample(exercise.artifact.text)) {
          check(`val ${exercise.id} kod oförändrad`, en.artifact.text === exercise.artifact.text);
        } else {
          prose(`val ${exercise.id} artifact`, exercise.artifact.text, en.artifact.text);
        }
      }
    }
    const ids = exercise.options.map((option) => option.id);
    check(
      `val ${exercise.id} alternativ`,
      en.options.length === ids.length && en.options.every((option, index) => option.id === ids[index]),
    );
    exercise.options.forEach((option, index) => {
      const translated = en.options[index];
      if (!translated) return;
      prose(`val ${exercise.id} ${option.id} etikett`, option.label, translated.label);
      prose(`val ${exercise.id} ${option.id} text`, option.text, translated.text);
    });
  }

  walkUi("ui", ui, check, prose);

  const vite = readFileSync(new URL("../vite.config.ts", import.meta.url), "utf8");
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  check("service worker-cache är baslinjen-v5", vite.includes('cacheId: "baslinjen-v5"'));
  check("videor precachas inte", vite.includes("**/videos/**") && vite.includes("mp4") && vite.includes("navigateFallbackDenylist"));
  check("html lang läser baslinjen-lang", html.includes("baslinjen-lang") && html.includes("document.documentElement.lang"));

  console.log(
    `Översättningar: ${lessons.length} lektioner, ${questions.length} frågor, ${sqlExercises.length} SQL, ${codeExercises.length} kod, ${journalExercises.length} verifikationer, ${choiceExercises.length} AI-val.`,
  );
}

function compareBlock(
  path: string,
  sv: Block | undefined,
  en: Block | undefined,
  check: (name: string, ok: boolean, detail?: string) => void,
  prose: (path: string, sv: string, en: string) => void,
) {
  if (!sv || !en) {
    check(`${path} finns`, false);
    return;
  }
  check(`${path} typ`, sv.t === en.t, `${sv.t}/${en.t}`);
  if (sv.t !== en.t) return;
  if (sv.t === "ul" && en.t === "ul") {
    check(`${path} punkter`, sv.items.length === en.items.length);
    sv.items.forEach((item, index) => {
      const translated = en.items[index];
      if (translated) prose(`${path} punkt ${index}`, item, translated);
    });
    return;
  }
  if (sv.t === "code" && en.t === "code") {
    if (isCodeSample(sv.text)) check(`${path} kod oförändrad`, en.text === sv.text);
    else prose(path, sv.text, en.text);
    return;
  }
  if (sv.t === "table" && en.t === "table") {
    if (sv.caption || en.caption) prose(`${path} rubrik`, sv.caption ?? "", en.caption ?? "");
    check(`${path} kolumner`, sv.headers.length === en.headers.length);
    sv.headers.forEach((header, index) => compareCell(`${path} huvud ${index}`, header, en.headers[index], check, prose));
    check(`${path} rader`, sv.rows.length === en.rows.length);
    sv.rows.forEach((row, rowIndex) => {
      const translated = en.rows[rowIndex];
      if (!translated) return;
      check(`${path} rad ${rowIndex}`, row.length === translated.length);
      row.forEach((cell, cellIndex) => compareCell(`${path} cell ${rowIndex}.${cellIndex}`, cell, translated[cellIndex], check, prose));
    });
    return;
  }
  if ((sv.t === "p" || sv.t === "h" || sv.t === "note") && (en.t === "p" || en.t === "h" || en.t === "note")) {
    prose(path, sv.text, en.text);
  }
}

function compareCell(
  path: string,
  sv: string | undefined,
  en: string | undefined,
  check: (name: string, ok: boolean, detail?: string) => void,
  prose: (path: string, sv: string, en: string) => void,
) {
  if (sv === undefined || en === undefined) {
    check(`${path} finns`, false);
    return;
  }
  if (/^\d+$/.test(sv.trim())) {
    check(`${path} tal oförändrat`, en.trim() === sv.trim(), en);
    return;
  }
  if (isDataValue(sv) || (SAME_OK.has(sv.trim()) && !sv.includes(" "))) {
    check(`${path} data oförändrad`, en === sv, `${sv} -> ${en}`);
    return;
  }
  if (sv === en) check(`${path} är översatt`, cellSameOk(sv), sv.slice(0, 90));
  else prose(path, sv, en);
}

function keepQuoted(
  path: string,
  sv: string,
  en: string,
  check: (name: string, ok: boolean, detail?: string) => void,
) {
  for (const match of sv.matchAll(/["']([^"']+)["']/g)) {
    const literal = match[1];
    if (!literal || literal.length < 2) continue;
    check(`${path} behåller ${literal}`, en.includes(literal));
  }
}

function walkUi(
  path: string,
  value: unknown,
  check: (name: string, ok: boolean, detail?: string) => void,
  prose: (path: string, sv: string, en: string) => void,
) {
  if (!value || typeof value !== "object") return;
  const record = value as Record<string, unknown>;
  if (typeof record.sv === "string" && typeof record.en === "string") {
    prose(path, record.sv, record.en);
    return;
  }
  for (const [key, child] of Object.entries(record)) walkUi(`${path}.${key}`, child, check, prose);
}
