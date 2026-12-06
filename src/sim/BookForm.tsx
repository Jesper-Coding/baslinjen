import { useEffect, useMemo, useState } from "react";
import type { Account, JournalLine, SimCase, SimEvent } from "../content/sim/types";
import { money } from "../content/sim/format";
import { useLang } from "../i18n";
import { gradeEntry, sumSide } from "../lib/simBooks";
import { Status } from "../text";
import { say, ui } from "../ui";
import { accountLabel } from "./labels";
import { entryFor, saveEntry, useSim, type SimStatus } from "./storage";

export function BookForm({ sim, event }: { sim: SimCase; event: SimEvent }) {
  const lang = useLang();
  const progress = useSim();
  const saved = progress.cases[sim.id]?.[event.id] ?? { lines: [], status: "draft" as SimStatus };
  const [message, setMessage] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [side, setSide] = useState<JournalLine["side"]>("debet");
  const [account, setAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [query, setQuery] = useState("");
  const t = (copy: { sv: string; en: string }, vars?: Record<string, string | number>) => say(lang, copy, vars);

  const choices = useMemo(() => choiceAccounts(sim, event, progress.difficulty), [sim, event, progress.difficulty]);
  const visible = choices.filter((item) => {
    const haystack = `${item.id} ${item.name.sv} ${item.name.en}`.toLowerCase();
    return haystack.includes(query.trim().toLowerCase());
  });
  const selected = visible.some((item) => item.id === account) ? account : (visible[0]?.id ?? "");

  useEffect(() => {
    setQuery("");
    setAmount("");
    const current = entryFor(sim.id, event.id);
    if (current.status === "correct") {
      setChecked(true);
      setMessage(say(lang, ui.simOk));
    } else if (current.status === "revealed") {
      setChecked(true);
      setMessage(say(lang, ui.simSolutionFilled));
    } else {
      setChecked(false);
      setMessage(null);
    }
  }, [event.id, lang, sim.id]);

  function write(lines: JournalLine[], status: SimStatus) {
    saveEntry(sim.id, event.id, { lines, status });
  }

  function addLine() {
    const value = Number(amount.replace(/\s/g, "").replace(",", "."));
    if (!Number.isInteger(value) || value <= 0 || !selected) {
      setChecked(true);
      setMessage(t(ui.simAmount));
      return;
    }
    write([...saved.lines, { side, account: selected, amount: value }], "draft");
    setAmount("");
    setMessage(null);
    setChecked(false);
  }

  function check() {
    const grade = gradeEntry(saved.lines, event.lines, lang, sim.currency);
    setChecked(true);
    setMessage(grade.message);
    if (grade.ok) write(saved.lines, saved.status === "revealed" ? "revealed" : "correct");
    else if (saved.status !== "draft") write(saved.lines, "draft");
  }

  function reveal() {
    write(event.lines, "revealed");
    setChecked(true);
    setMessage(t(ui.simSolutionFilled));
  }

  function retry() {
    write([], "draft");
    setChecked(false);
    setMessage(null);
  }

  const debit = sumSide(saved.lines, "debet");
  const credit = sumSide(saved.lines, "kredit");
  const diff = Math.abs(debit - credit);
  const labelFor = (id: string) => {
    const found = sim.accounts.find((item) => item.id === id);
    return found ? accountLabel(found, lang) : id;
  };
  const showExplain = checked || saved.status === "correct" || saved.status === "revealed";

  return (
    <section className="card sim-book" aria-labelledby="sim-book-title">
      <h2 id="sim-book-title">{t(ui.simPost)}</h2>
      <p className="muted">{progress.difficulty === "help" ? t(ui.simHelpBody) : t(ui.simSoloBody)}</p>
      {saved.lines.length > 0 ? (
        <ul className="journal">
          {saved.lines.map((line, index) => (
            <li key={`${line.side}-${line.account}-${index}`}>
              <span className={line.side}>{line.side === "debet" ? t(ui.debit) : t(ui.credit)}</span>
              <span>{labelFor(line.account)}</span>
              <span className="num">{money(line.amount, sim.currency, lang)}</span>
              <button type="button" className="btn ghost" onClick={() => write(saved.lines.filter((_, lineIndex) => lineIndex !== index), "draft")}>
                {t(ui.remove)}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="muted">{t(ui.noLines)}</p>
      )}
      <p className={`sim-sums${diff === 0 && saved.lines.length > 0 ? " ok" : ""}`}>
        <span>{t(ui.simSumsDebit, { amount: money(debit, sim.currency, lang) })}</span>
        <span>{t(ui.simSumsCredit, { amount: money(credit, sim.currency, lang) })}</span>
        <span>{diff === 0 && saved.lines.length > 0 ? t(ui.simInBalance) : t(ui.simDiff, { amount: money(diff, sim.currency, lang) })}</span>
      </p>
      <div className="side-toggle" role="group" aria-label={t(ui.side)}>
        <button type="button" className={side === "debet" ? "on" : ""} onClick={() => setSide("debet")}>
          {t(ui.debit)}
        </button>
        <button type="button" className={side === "kredit" ? "on" : ""} onClick={() => setSide("kredit")}>
          {t(ui.credit)}
        </button>
      </div>
      <p className="meta">{progress.difficulty === "help" ? t(ui.simHelpAccounts) : t(ui.simChooseAccount)}</p>
      {progress.difficulty === "solo" || choices.length > 8 ? (
        <>
          <label className="amount">
            {t(ui.simSearch)}
            <input value={query} onChange={(input) => setQuery(input.target.value)} />
          </label>
          {visible.length === 0 ? <p className="muted">{t(ui.simNoAccounts)}</p> : null}
          <label className="amount">
            {t(ui.simChooseAccount)}
            <select className="sim-select" value={selected} onChange={(input) => setAccount(input.target.value)}>
              {visible.map((item) => (
                <option key={item.id} value={item.id}>
                  {accountLabel(item, lang)}
                </option>
              ))}
            </select>
          </label>
        </>
      ) : (
        <div className="account-list">
          {choices.map((item) => (
            <button key={item.id} type="button" className={selected === item.id ? "on" : ""} onClick={() => setAccount(item.id)}>
              {accountLabel(item, lang)}
            </button>
          ))}
        </div>
      )}
      <form
        onSubmit={(submit) => {
          submit.preventDefault();
          addLine();
        }}
      >
        <label className="amount">
          {t(ui.amountLabel)}
          <input inputMode="numeric" value={amount} onChange={(input) => setAmount(input.target.value)} />
        </label>
        <div className="row">
          <button className="btn" type="submit">
            {t(ui.addLine)}
          </button>
          <button className="btn primary" type="button" onClick={check}>
            {t(ui.check)}
          </button>
        </div>
      </form>
      <div className="row">
        <button className="btn ghost" type="button" onClick={reveal}>
          {t(ui.simShowSolution)}
        </button>
        {saved.lines.length > 0 ? (
          <button className="btn ghost" type="button" onClick={retry}>
            {t(ui.simTryAgain)}
          </button>
        ) : null}
      </div>
      {message && checked ? <Status ok={saved.status === "correct" || saved.status === "revealed"}>{message}</Status> : null}
      {showExplain ? (
        <>
          <h3>{t(ui.simExplanation)}</h3>
          <p className="explain">{event.explanation[lang]}</p>
        </>
      ) : null}
    </section>
  );
}

function choiceAccounts(sim: SimCase, event: SimEvent, difficulty: "help" | "solo"): Account[] {
  if (difficulty === "solo") return [...sim.accounts].sort((a, b) => a.id.localeCompare(b.id));
  const ids = new Set(event.lines.map((line) => line.account));
  const used = sim.accounts.filter((account) => ids.has(account.id));
  const reports = new Set(used.map((account) => account.report));
  const extra = sim.accounts.filter((account) => !ids.has(account.id) && reports.has(account.report)).slice(0, 3);
  return [...used, ...extra].sort((a, b) => a.id.localeCompare(b.id));
}
