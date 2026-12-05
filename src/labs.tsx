import { useState, type KeyboardEvent } from "react";
import { TABLES } from "./content/database";
import type { ChoiceExercise, CodeExercise, JournalExercise, JournalLine, Question, SqlExercise } from "./content/types";
import { checkSql, runSelect } from "./lib/sqlEngine";
import type { Table } from "./lib/sqlGrade";
import { runCode } from "./lib/runCode";
import type { CodeGrade } from "./lib/codeGrade";
import { gradeJournal } from "./lib/journalGrade";
import { answerQuestion, clearAnswer, loadDraft, markPassed, saveDraft, useProgress } from "./progress";
import { ResultTable, Status, kronor } from "./text";

export function SqlExerciseCard({ exercise }: { exercise: SqlExercise }) {
  const progress = useProgress();
  const [sql, setSql] = useState(() => loadDraft("sql", exercise.id, exercise.starter));
  const [table, setTable] = useState<Table | null>(null);
  const [expected, setExpected] = useState<Table | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [ok, setOk] = useState<boolean | null>(progress.passed[exercise.id] ? true : null);
  const [busy, setBusy] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [showHint, setShowHint] = useState(false);

  function update(value: string) {
    setSql(value);
    saveDraft("sql", exercise.id, value);
  }

  async function run() {
    setBusy(true);
    const result = await runSelect(sql);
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
    setMessage("Frågan kördes. Kontrollera när du vill jämföra med facit.");
  }

  async function check() {
    setBusy(true);
    const grade = await checkSql(sql, exercise.solution, exercise.orderMatters);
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
      <p className="kicker">SQL-övning</p>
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
      <p className="caption">På datorn: Ctrl eller Cmd + Enter kontrollerar frågan.</p>
      <div className="row">
        <button className="btn" type="button" onClick={() => void run()} disabled={busy}>
          Kör fråga
        </button>
        <button className="btn primary" type="button" onClick={() => void check()} disabled={busy}>
          Kontrollera
        </button>
      </div>
      <div className="row">
        <button className="btn ghost" type="button" onClick={() => setShowHint((value) => !value)}>
          {showHint ? "Dölj tips" : "Visa tips"}
        </button>
        <button className="btn ghost" type="button" onClick={() => setShowSolution((value) => !value)}>
          {showSolution ? "Dölj lösning" : "Visa lösning"}
        </button>
        <button className="btn ghost" type="button" onClick={() => update(exercise.starter)}>
          Återställ
        </button>
      </div>
      {showHint ? <p className="note">{exercise.hint}</p> : null}
      {showSolution ? <pre className="sample">{exercise.solution}</pre> : null}
      {message && ok !== null ? <Status ok={ok}>{message}</Status> : null}
      {message && ok === null ? <p className="status">{message}</p> : null}
      {table ? (
        <>
          <h4>Ditt resultat</h4>
          <ResultTable columns={table.columns} rows={table.rows} />
        </>
      ) : null}
      {expected ? (
        <>
          <h4>Förväntat resultat</h4>
          <ResultTable columns={expected.columns} rows={expected.rows} />
        </>
      ) : null}
    </section>
  );
}

export function FreeSql() {
  const [sql, setSql] = useState("SELECT * FROM forening");
  const [table, setTable] = useState<Table | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  async function run() {
    const result = await runSelect(sql);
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
      <h3>Prova en egen fråga</h3>
      <p>Alla föreningar, personer och belopp är påhittade. Frågan läser bara.</p>
      <textarea className="editor" value={sql} spellCheck={false} autoCapitalize="off" autoCorrect="off" aria-label="Egen SQL-fråga" onChange={(event) => setSql(event.target.value)} />
      <div className="row">
        <button className="btn primary" type="button" onClick={() => void run()}>
          Kör fråga
        </button>
        <button className="btn ghost" type="button" onClick={() => setOpen((value) => !value)}>
          {open ? "Dölj tabeller" : "Visa tabeller"}
        </button>
      </div>
      {open ? (
        <ul className="schema">
          {TABLES.map((tableInfo) => (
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
  const progress = useProgress();
  const [code, setCode] = useState(() => loadDraft("code", exercise.id, exercise.starter));
  const [grade, setGrade] = useState<CodeGrade | null>(null);
  const [busy, setBusy] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  function update(value: string) {
    setCode(value);
    saveDraft("code", exercise.id, value);
  }

  async function check() {
    setBusy(true);
    const result = await runCode(code, exercise.fnName, exercise.cases);
    setBusy(false);
    setGrade(result);
    if (result.ok) markPassed(exercise.id);
  }

  return (
    <section className="card lab">
      <p className="kicker">Kodövning</p>
      <h3>{exercise.title}</h3>
      <p>{exercise.prompt}</p>
      <textarea className="editor" value={code} spellCheck={false} autoCapitalize="off" autoCorrect="off" aria-label={exercise.title} onChange={(event) => update(event.target.value)} />
      <div className="row">
        <button className="btn primary" type="button" onClick={() => void check()} disabled={busy}>
          Kör och kontrollera
        </button>
        <button className="btn ghost" type="button" onClick={() => setShowSolution((value) => !value)}>
          {showSolution ? "Dölj lösning" : "Visa lösning"}
        </button>
        <button className="btn ghost" type="button" onClick={() => update(exercise.starter)}>
          Återställ
        </button>
      </div>
      <p className="note">{exercise.hint}</p>
      {showSolution ? <pre className="sample">{exercise.solution}</pre> : null}
      {grade ? <Status ok={grade.ok}>{grade.message}</Status> : null}
      {progress.passed[exercise.id] && !grade ? <Status ok>Övningen är redan klar på den här enheten.</Status> : null}
      {grade && grade.results.length > 0 ? (
        <ul className="cases">
          {grade.results.map((result) => (
            <li key={result.label} className={result.pass ? "ok" : "bad"}>
              <strong>{result.label}</strong>
              <span>{result.pass ? "Rätt" : result.error ? result.error : `Du fick ${preview(result.actual)}. Förväntat: ${preview(result.expected)}.`}</span>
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

  function persist(next: JournalLine[]) {
    setLines(next);
    saveDraft("journal", exercise.id, JSON.stringify(next));
  }

  function addLine() {
    const value = Number(amount.replace(/\s/g, "").replace(",", "."));
    if (!Number.isInteger(value) || value <= 0) {
      setOk(false);
      setMessage("Skriv beloppet i hela kronor.");
      return;
    }
    persist([...lines, { side, account, amount: value }]);
    setAmount("");
    setMessage(null);
    setOk(null);
  }

  function check() {
    const grade = gradeJournal(lines, exercise.lines);
    setOk(grade.ok);
    setMessage(grade.message);
    if (grade.ok) markPassed(exercise.id);
  }

  const labelFor = (id: string) => exercise.accounts.find((item) => item.id === id)?.label ?? id;

  return (
    <section className="card lab">
      <p className="kicker">Bokför</p>
      <h3>{exercise.title}</h3>
      <p>{exercise.prompt}</p>
      {lines.length > 0 ? (
        <ul className="journal">
          {lines.map((line, index) => (
            <li key={`${line.side}-${line.account}-${index}`}>
              <span className={line.side}>{line.side === "debet" ? "Debet" : "Kredit"}</span>
              <span>{labelFor(line.account)}</span>
              <span className="num">{kronor(line.amount)}</span>
              <button type="button" className="btn ghost" onClick={() => persist(lines.filter((_, lineIndex) => lineIndex !== index))}>
                Ta bort
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="muted">Inga rader ännu. Debet och kredit ska bli lika stora.</p>
      )}
      <div className="side-toggle" role="group" aria-label="Sida">
        <button type="button" className={side === "debet" ? "on" : ""} onClick={() => setSide("debet")}>
          Debet
        </button>
        <button type="button" className={side === "kredit" ? "on" : ""} onClick={() => setSide("kredit")}>
          Kredit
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
        Belopp i kronor
        <input inputMode="numeric" value={amount} onChange={(event) => setAmount(event.target.value)} />
      </label>
      <div className="row">
        <button className="btn" type="button" onClick={addLine}>
          Lägg till rad
        </button>
        <button className="btn primary" type="button" onClick={check}>
          Kontrollera
        </button>
      </div>
      {message && ok !== null ? <Status ok={ok}>{message}</Status> : null}
      {ok !== null ? <p className="explain">{exercise.explanation}</p> : null}
    </section>
  );
}

export function ChoiceCard({ exercise }: { exercise: ChoiceExercise }) {
  const progress = useProgress();
  const [picked, setPicked] = useState<string | null>(null);
  const correct = picked === exercise.correctId || Boolean(progress.passed[exercise.id] && picked === null);

  function choose(id: string) {
    setPicked(id);
    if (id === exercise.correctId) markPassed(exercise.id);
  }

  return (
    <section className="card lab">
      <p className="kicker">{exercise.mode === "prompt" ? "Välj prompt" : "Granska svaret"}</p>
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
        <Status ok={picked === exercise.correctId}>{picked === exercise.correctId ? "Rätt val." : "Inte det bästa valet. Läs förklaringen och prova igen."}</Status>
      ) : correct ? (
        <Status ok>Övningen är redan klar på den här enheten.</Status>
      ) : null}
      {picked || progress.passed[exercise.id] ? <p className="explain">{exercise.explanation}</p> : null}
    </section>
  );
}

export function Quiz({ questionIds, questions }: { questionIds: string[]; questions: Question[] }) {
  const progress = useProgress();
  const ordered = questionIds.map((id) => questions.find((question) => question.id === id)).filter((question): question is Question => Boolean(question));
  return (
    <section className="card">
      <h3>Quiz</h3>
      <p className="muted">Svara och läs förklaringen. Fel svar hamnar under Repetera tills du svarar rätt.</p>
      {ordered.map((question, index) => {
        const answer = progress.answers[question.id];
        return (
          <article key={question.id} className="quiz">
            <h4>
              Fråga {index + 1} av {ordered.length}
            </h4>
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
                Försök igen
              </button>
            ) : null}
          </article>
        );
      })}
    </section>
  );
}
