import { useEffect, useState, type KeyboardEvent } from "react";
import { useCatalog } from "./catalog";
import type { ChoiceExercise, CodeExercise, JournalExercise, JournalLine, Question, SqlExercise } from "./content/types";
import { useLang } from "./i18n";
import type { CodeGrade } from "./lib/codeGrade";
import { gradeJournal } from "./lib/journalGrade";
import { runCode } from "./lib/runCode";
import { checkSql, runSelect } from "./lib/sqlEngine";
import type { Table } from "./lib/sqlGrade";
import { answerQuestion, clearAnswer, getProgress, loadDraft, markPassed, saveDraft, useProgress } from "./progress";
import { ResultTable, Status, money } from "./text";
import { say, ui } from "./ui";

export function SqlExerciseCard({ exercise }: { exercise: SqlExercise }) {
  const lang = useLang();
  const progress = useProgress();
  const [sql, setSql] = useState(() => loadDraft("sql", exercise.id, exercise.starter));
  const [table, setTable] = useState<Table | null>(null);
  const [expected, setExpected] = useState<Table | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [ok, setOk] = useState<boolean | null>(progress.passed[exercise.id] ? true : null);
  const [busy, setBusy] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const t = (copy: { sv: string; en: string }, vars?: Record<string, string | number>) => say(lang, copy, vars);

  useEffect(() => {
    setMessage(null);
    setTable(null);
    setExpected(null);
    setOk(getProgress().passed[exercise.id] ? true : null);
  }, [lang, exercise.id]);

  function update(value: string) {
    setSql(value);
    saveDraft("sql", exercise.id, value);
  }

  async function run() {
    setBusy(true);
    const result = await runSelect(sql, lang);
    setBusy(false);
    if (!result.ok) {
      setTable(null);
      setExpected(null);
      setOk(false);
      setMessage(result.message);
      return;
    }
    setTable(result.table);
    setExpected(null);
    setOk(null);
    setMessage(t(ui.sqlRan));
  }

  async function check() {
    setBusy(true);
    const grade = await checkSql(sql, exercise.solution, exercise.orderMatters, lang);
    setBusy(false);
    setTable(grade.actual);
    setExpected(grade.ok ? null : grade.expected);
    setOk(grade.ok);
    setMessage(grade.message);
    if (grade.ok) markPassed(exercise.id);
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      void check();
    }
    if (event.key === "Tab") {
      event.preventDefault();
      const el = event.currentTarget;
      const start = el.selectionStart;
      const next = `${sql.slice(0, start)}  ${sql.slice(el.selectionEnd)}`;
      update(next);
      requestAnimationFrame(() => el.setSelectionRange(start + 2, start + 2));
    }
  }

  return (
    <section className="card lab">
      <p className="kicker">{t(ui.sqlExercise)}</p>
      <h3>{exercise.title}</h3>
      <p>{exercise.prompt}</p>
      <textarea
        className="editor"
        value={sql}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        aria-label={exercise.title}
        onChange={(event) => update(event.target.value)}
        onKeyDown={onKeyDown}
      />
      <p className="caption">{t(ui.runHint)}</p>
      <div className="row">
        <button className="btn" type="button" onClick={() => void run()} disabled={busy}>
          {t(ui.runQuery)}
        </button>
        <button className="btn primary" type="button" onClick={() => void check()} disabled={busy}>
          {t(ui.check)}
        </button>
      </div>
      <div className="row">
        <button className="btn ghost" type="button" onClick={() => setShowHint((value) => !value)}>
          {showHint ? t(ui.hideHint) : t(ui.showHint)}
        </button>
        <button className="btn ghost" type="button" onClick={() => setShowSolution((value) => !value)}>
          {showSolution ? t(ui.hideSolution) : t(ui.showSolution)}
        </button>
        <button className="btn ghost" type="button" onClick={() => update(exercise.starter)}>
          {t(ui.resetCode)}
        </button>
      </div>
      {showHint ? <p className="note">{exercise.hint}</p> : null}
      {showSolution ? <pre className="sample">{exercise.solution}</pre> : null}
      {message && ok !== null ? <Status ok={ok}>{message}</Status> : null}
      {message && ok === null ? <p className="status">{message}</p> : null}
      {table ? (
        <>
          <h4>{t(ui.yourResult)}</h4>
          <ResultTable columns={table.columns} rows={table.rows} />
        </>
      ) : null}
      {expected ? (
        <>
          <h4>{t(ui.expectedResult)}</h4>
          <ResultTable columns={expected.columns} rows={expected.rows} />
        </>
      ) : null}
    </section>
  );
}

export function FreeSql() {
  const lang = useLang();
  const { tables } = useCatalog();
  const [sql, setSql] = useState("SELECT * FROM forening");
  const [table, setTable] = useState<Table | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const t = (copy: { sv: string; en: string }) => say(lang, copy);

  async function run() {
    const result = await runSelect(sql, lang);
    if (!result.ok) {
      setTable(null);
      setMessage(result.message);
      return;
    }
    setTable(result.table);
    setMessage(null);
  }

  return (
    <section className="card lab">
      <h3>{t(ui.ownQuery)}</h3>
      <p>{t(ui.ownQueryBody)}</p>
      <textarea
        className="editor"
        value={sql}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        aria-label={t(ui.ownQueryLabel)}
        onChange={(event) => setSql(event.target.value)}
      />
      <div className="row">
        <button className="btn primary" type="button" onClick={() => void run()}>
          {t(ui.runQuery)}
        </button>
        <button className="btn ghost" type="button" onClick={() => setOpen((value) => !value)}>
          {open ? t(ui.hideTables) : t(ui.showTables)}
        </button>
      </div>
      {open ? (
        <ul className="schema">
          {tables.map((tableInfo) => (
            <li key={tableInfo.name}>
              <strong>{tableInfo.name}</strong>
              <span>{tableInfo.columns}</span>
              <span className="muted">{tableInfo.about}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {message ? <Status ok={false}>{message}</Status> : null}
      {table ? <ResultTable columns={table.columns} rows={table.rows} /> : null}
    </section>
  );
}

export function CodeExerciseCard({ exercise }: { exercise: CodeExercise }) {
  const lang = useLang();
  const progress = useProgress();
  const [code, setCode] = useState(() => loadDraft("code", exercise.id, exercise.starter));
  const [grade, setGrade] = useState<CodeGrade | null>(null);
  const [busy, setBusy] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const t = (copy: { sv: string; en: string }, vars?: Record<string, string | number>) => say(lang, copy, vars);

  useEffect(() => {
    setGrade(null);
  }, [lang, exercise.id]);

  function update(value: string) {
    setCode(value);
    saveDraft("code", exercise.id, value);
  }

  async function check() {
    setBusy(true);
    const result = await runCode(code, exercise.fnName, exercise.cases, lang);
    setBusy(false);
    setGrade(result);
    if (result.ok) markPassed(exercise.id);
  }

  return (
    <section className="card lab">
      <p className="kicker">{t(ui.codeExercise)}</p>
      <h3>{exercise.title}</h3>
      <p>{exercise.prompt}</p>
      <textarea
        className="editor"
        value={code}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        aria-label={exercise.title}
        onChange={(event) => update(event.target.value)}
      />
      <div className="row">
        <button className="btn primary" type="button" onClick={() => void check()} disabled={busy}>
          {t(ui.runCheck)}
        </button>
        <button className="btn ghost" type="button" onClick={() => setShowSolution((value) => !value)}>
          {showSolution ? t(ui.hideSolution) : t(ui.showSolution)}
        </button>
        <button className="btn ghost" type="button" onClick={() => update(exercise.starter)}>
          {t(ui.resetCode)}
        </button>
      </div>
      <p className="note">{exercise.hint}</p>
      {showSolution ? <pre className="sample">{exercise.solution}</pre> : null}
      {grade ? <Status ok={grade.ok}>{grade.message}</Status> : null}
      {progress.passed[exercise.id] && !grade ? <Status ok>{t(ui.alreadyDone)}</Status> : null}
      {grade && grade.results.length > 0 ? (
        <ul className="cases">
          {grade.results.map((result) => (
            <li key={result.label} className={result.pass ? "ok" : "bad"}>
              <strong>{result.label}</strong>
              <span>
                {result.pass
                  ? t(ui.correct)
                  : result.error
                    ? result.error
                    : t(ui.gotExpected, { actual: preview(result.actual), expected: preview(result.expected) })}
              </span>
            </li>
          ))}
        </ul>
      ) : null}
      {grade && grade.logs.length > 0 ? <pre className="sample">{grade.logs.join("\n")}</pre> : null}
    </section>
  );
}

function preview(value: unknown): string {
  if (typeof value === "string") return value;
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

export function JournalCard({ exercise }: { exercise: JournalExercise }) {
  const lang = useLang();
  const progress = useProgress();
  const [lines, setLines] = useState<JournalLine[]>(() => {
    const saved = loadDraft("journal", exercise.id, "");
    if (!saved) return [];
    try {
      const parsed = JSON.parse(saved) as JournalLine[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [side, setSide] = useState<JournalLine["side"]>("debet");
  const [account, setAccount] = useState(exercise.accounts[0]?.id ?? "");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [ok, setOk] = useState<boolean | null>(progress.passed[exercise.id] ? true : null);
  const t = (copy: { sv: string; en: string }) => say(lang, copy);
  const currency = exercise.currency ?? "kr";
  const unit = currency === "usd" ? (lang === "en" ? "USD" : "dollar") : "kr";

  useEffect(() => {
    setMessage(null);
    setOk(getProgress().passed[exercise.id] ? true : null);
  }, [lang, exercise.id]);

  function persist(next: JournalLine[]) {
    setLines(next);
    saveDraft("journal", exercise.id, JSON.stringify(next));
  }

  function addLine() {
    const value = Number(amount.replace(/\s/g, "").replace(",", "."));
    if (!Number.isInteger(value) || value <= 0) {
      setOk(false);
      setMessage(t(currency === "usd" ? ui.wholeDollars : ui.wholeKronor));
      return;
    }
    persist([...lines, { side, account, amount: value }]);
    setAmount("");
    setMessage(null);
    setOk(null);
  }

  function check() {
    const grade = gradeJournal(lines, exercise.lines, lang, unit);
    setOk(grade.ok);
    setMessage(grade.message);
    if (grade.ok) markPassed(exercise.id);
  }

  const labelFor = (id: string) => exercise.accounts.find((item) => item.id === id)?.label ?? id;

  return (
    <section className="card lab">
      <p className="kicker">{t(ui.postEntry)}</p>
      <h3>{exercise.title}</h3>
      <p>{exercise.prompt}</p>
      {lines.length > 0 ? (
        <ul className="journal">
          {lines.map((line, index) => (
            <li key={`${line.side}-${line.account}-${index}`}>
              <span className={line.side}>{line.side === "debet" ? t(ui.debit) : t(ui.credit)}</span>
              <span>{labelFor(line.account)}</span>
              <span className="num">{money(line.amount, lang, currency)}</span>
              <button type="button" className="btn ghost" onClick={() => persist(lines.filter((_, lineIndex) => lineIndex !== index))}>
                {t(ui.remove)}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="muted">{t(ui.noLines)}</p>
      )}
      <div className="side-toggle" role="group" aria-label={t(ui.side)}>
        <button type="button" className={side === "debet" ? "on" : ""} onClick={() => setSide("debet")}>
          {t(ui.debit)}
        </button>
        <button type="button" className={side === "kredit" ? "on" : ""} onClick={() => setSide("kredit")}>
          {t(ui.credit)}
        </button>
      </div>
      <div className="account-list">
        {exercise.accounts.map((item) => (
          <button key={item.id} type="button" className={account === item.id ? "on" : ""} onClick={() => setAccount(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      <label className="amount">
        {t(currency === "usd" ? ui.amountLabelUsd : ui.amountLabel)}
        <input inputMode="numeric" value={amount} onChange={(event) => setAmount(event.target.value)} />
      </label>
      <div className="row">
        <button className="btn" type="button" onClick={addLine}>
          {t(ui.addLine)}
        </button>
        <button className="btn primary" type="button" onClick={check}>
          {t(ui.check)}
        </button>
      </div>
      {message && ok !== null ? <Status ok={ok}>{message}</Status> : null}
      {ok !== null ? <p className="explain">{exercise.explanation}</p> : null}
    </section>
  );
}

export function ChoiceCard({ exercise }: { exercise: ChoiceExercise }) {
  const lang = useLang();
  const progress = useProgress();
  const [picked, setPicked] = useState<string | null>(null);
  const correct = picked === exercise.correctId || Boolean(progress.passed[exercise.id] && picked === null);
  const t = (copy: { sv: string; en: string }) => say(lang, copy);

  function choose(id: string) {
    setPicked(id);
    if (id === exercise.correctId) markPassed(exercise.id);
  }

  return (
    <section className="card lab">
      <p className="kicker">{exercise.mode === "prompt" ? t(ui.choosePrompt) : t(ui.reviewAnswer)}</p>
      <h3>{exercise.title}</h3>
      <p>{exercise.intro}</p>
      {exercise.artifact ? (
        <blockquote className="artifact">
          <span>{exercise.artifact.label}</span>
          <pre>{exercise.artifact.text}</pre>
        </blockquote>
      ) : null}
      <div className="choice-grid">
        {exercise.options.map((option) => {
          const selected = picked === option.id;
          const className = selected ? (option.id === exercise.correctId ? "right" : "wrong") : "";
          return (
            <button key={option.id} type="button" className={className} onClick={() => choose(option.id)} aria-pressed={selected}>
              <strong>{option.label}</strong>
              <span>{option.text}</span>
            </button>
          );
        })}
      </div>
      {picked ? (
        <Status ok={picked === exercise.correctId}>{picked === exercise.correctId ? t(ui.rightChoice) : t(ui.wrongChoice)}</Status>
      ) : correct ? (
        <Status ok>{t(ui.alreadyDone)}</Status>
      ) : null}
      {picked || progress.passed[exercise.id] ? <p className="explain">{exercise.explanation}</p> : null}
    </section>
  );
}

export function Quiz({ questionIds, questions }: { questionIds: string[]; questions: Question[] }) {
  const lang = useLang();
  const progress = useProgress();
  const ordered = questionIds.map((id) => questions.find((question) => question.id === id)).filter((question): question is Question => Boolean(question));
  const t = (copy: { sv: string; en: string }, vars?: Record<string, string | number>) => say(lang, copy, vars);
  return (
    <section className="card">
      <h3>{t(ui.quiz)}</h3>
      <p className="muted">{t(ui.quizIntro)}</p>
      {ordered.map((question, index) => {
        const answer = progress.answers[question.id];
        return (
          <article key={question.id} className="quiz">
            <h4>{t(ui.questionN, { n: index + 1, total: ordered.length })}</h4>
            <p>{question.prompt}</p>
            <div className="choice-grid">
              {question.choices.map((choice) => {
                const selected = answer?.choiceId === choice.id;
                const className = selected ? (choice.id === question.correctId ? "right" : "wrong") : "";
                return (
                  <button
                    key={choice.id}
                    type="button"
                    className={className}
                    disabled={Boolean(answer)}
                    onClick={() => answerQuestion(question.id, choice.id, choice.id === question.correctId)}
                    aria-pressed={selected}
                  >
                    {choice.text}
                  </button>
                );
              })}
            </div>
            {answer ? <p className="explain">{question.explanation}</p> : null}
            {answer && !answer.correct ? (
              <button className="btn ghost" type="button" onClick={() => clearAnswer(question.id)}>
                {t(ui.tryAgain)}
              </button>
            ) : null}
          </article>
        );
      })}
    </section>
  );
}
