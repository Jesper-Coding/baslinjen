import initSqlJs from "sql.js";
import { readFileSync } from "node:fs";
import { SEED_SQL } from "../src/content/database";
import {
  choiceExercises,
  codeExercises,
  journalExercises,
  lessons,
  lessonsFor,
  questions,
  sqlExercises,
  tracks,
} from "../src/content/index";
import { exerciseIds } from "../src/content/index";
import { runUserFunction } from "../src/lib/codeGrade";
import { gradeJournal, sumSide } from "../src/lib/journalGrade";
import { executeSelect, gradeQuery } from "../src/lib/sqlGrade";
import { checkTranslations } from "./i18n-check";
import { checkSim } from "./sim-check";

const SQL = await initSqlJs({
  wasmBinary: readFileSync(new URL("../node_modules/sql.js/dist/sql-wasm.wasm", import.meta.url)),
});

function fresh() {
  const db = new SQL.Database();
  db.run(SEED_SQL);
  return db;
}

let failed = 0;
function check(name: string, ok: boolean, detail = "") {
  if (!ok) {
    failed += 1;
    console.error("FEL", name, detail);
  }
}

checkTranslations(check);
checkSim(check);

const levelIds = ["nyborjare", "mellan", "avancerad"];

for (const track of tracks) {
  const list = lessonsFor(track.id);
  check(`${track.id} har minst 10 lektioner`, list.length >= 10, String(list.length));
  check(
    `${track.id} lektioner har quiz`,
    list.every((lesson) => lesson.questionIds.length >= 3),
  );
  check(
    `${track.id} har tre nivåer`,
    levelIds.every((level) => list.some((lesson) => lesson.level === level)),
  );
}

check("minst 10 SQL-övningar", sqlExercises.length >= 10, String(sqlExercises.length));
check("AI har välj-prompt", choiceExercises.some((exercise) => exercise.mode === "prompt"));
check("AI har granska-svar", choiceExercises.some((exercise) => exercise.mode === "fel"));

const ids = new Set<string>();
for (const question of questions) {
  check(`unik fråga ${question.id}`, !ids.has(question.id));
  ids.add(question.id);
  check(`rätt svar finns ${question.id}`, question.choices.some((choice) => choice.id === question.correctId));
  check(`förklaring ${question.id}`, question.explanation.length > 20);
}

const exerciseIdSet = new Set<string>();
for (const lesson of lessons) {
  for (const id of exerciseIds(lesson)) exerciseIdSet.add(id);
  for (const id of lesson.questionIds) check(`fråga kopplad ${lesson.id} ${id}`, ids.has(id));
}
for (const exercise of sqlExercises) check(`sql kopplad ${exercise.id}`, exerciseIdSet.has(exercise.id));
for (const exercise of codeExercises) check(`kod kopplad ${exercise.id}`, exerciseIdSet.has(exercise.id));
for (const exercise of journalExercises) check(`journal kopplad ${exercise.id}`, exerciseIdSet.has(exercise.id));
for (const exercise of choiceExercises) check(`val kopplad ${exercise.id}`, exerciseIdSet.has(exercise.id));

const db = fresh();
const unpaid = executeSelect(db, "SELECT SUM(belopp) AS summa FROM faktura WHERE status = 'obetald'");
check("obetalt facit 95500", unpaid.rows[0][0] === 95500, JSON.stringify(unpaid.rows));
const one = executeSelect(
  db,
  "SELECT SUM(belopp) AS summa FROM faktura WHERE status = 'obetald' AND forening_id = 1",
);
check("förening 1 obetalt 26000", one.rows[0][0] === 26000, JSON.stringify(one.rows));
db.close();

for (const exercise of sqlExercises) {
  const database = fresh();
  const good = gradeQuery(database, exercise.solution, exercise.solution, exercise.orderMatters);
  check(`lösning ${exercise.id}`, good.ok, good.message);
  const bad = gradeQuery(database, exercise.starter, exercise.solution, exercise.orderMatters);
  check(`startkod fel ${exercise.id}`, !bad.ok, bad.message);
  database.close();
}

for (const exercise of codeExercises) {
  const good = await runUserFunction(exercise.solution, exercise.fnName, exercise.cases);
  check(`kod lösning ${exercise.id}`, good.ok, good.message);
  const bad = await runUserFunction(exercise.starter, exercise.fnName, exercise.cases);
  check(`kod start fel ${exercise.id}`, !bad.ok, bad.message);
}

for (const exercise of journalExercises) {
  check(`journal balans ${exercise.id}`, sumSide(exercise.lines, "debet") === sumSide(exercise.lines, "kredit"));
  const accounts = new Set(exercise.accounts.map((account) => account.id));
  check(
    `journal konton ${exercise.id}`,
    exercise.lines.every((line) => accounts.has(line.account)),
  );
  const wrong = gradeJournal([], exercise.lines);
  check(`tom journal ${exercise.id}`, !wrong.ok);
  const right = gradeJournal(exercise.lines, exercise.lines);
  check(`rätt journal ${exercise.id}`, right.ok, right.message);
}

for (const exercise of choiceExercises) {
  check(
    `val ${exercise.id}`,
    exercise.options.some((option) => option.id === exercise.correctId) && exercise.options.length >= 2,
  );
}

const banned = [/gpt-4/i, /claude-3/i, /kr\/mån/i, /\$\d/];
const blob = JSON.stringify({ lessons, questions, choiceExercises });
for (const pattern of banned) check(`inga daterade pris/versioner ${pattern}`, !pattern.test(blob));

if (failed > 0) {
  console.error(`${failed} kontroller misslyckades`);
  process.exit(1);
}
console.log(
  `OK: ${tracks.length} spår, ${lessons.length} lektioner, ${sqlExercises.length} SQL-övningar, ${questions.length} frågor, ${choiceExercises.length} AI-val.`,
);
