import { useState } from "react";
import { formatMonth } from "../content/sim/format";
import { simCaseById, simCases } from "../content/sim";
import type { SimCase, SimEvent } from "../content/sim/types";
import { useLang } from "../i18n";
import { say, ui } from "../ui";
import { BookForm } from "./BookForm";
import { DocumentView } from "./DocumentView";
import { LedgerView, Statements, TrialView, VoucherView } from "./Reports";
import { isPosted, resetCase, setDifficulty, useSim } from "./storage";
import "./sim.css";

export function SimScreen({ caseId, view, arg }: { caseId?: string; view?: string; arg?: string }) {
  const lang = useLang();
  const t = (copy: { sv: string; en: string }, vars?: Record<string, string | number>) => say(lang, copy, vars);
  if (!caseId) return <CaseList />;
  const sim = simCaseById(caseId);
  if (!sim) {
    return (
      <div className="stack">
        <h1>{t(ui.simMissingCase)}</h1>
        <a href="#/simulering">{t(ui.simBackCases)}</a>
      </div>
    );
  }
  return <CaseShell sim={sim} view={view} arg={arg} />;
}

function CaseList() {
  const lang = useLang();
  const progress = useSim();
  const t = (copy: { sv: string; en: string }, vars?: Record<string, string | number>) => say(lang, copy, vars);
  return (
    <div className="stack">
      <p className="kicker">{t(ui.simKicker)}</p>
      <h1>{t(ui.sim)}</h1>
      <p>{t(ui.simIntro)}</p>
      <Difficulty />
      <div className="sim-cases">
        {simCases.map((item) => {
          const done = item.events.filter((event) => isPosted(progress.cases[item.id]?.[event.id])).length;
          return (
            <a key={item.id} className="card sim-case" href={`#/simulering/${item.id}`}>
              <p className="kicker">{item.region === "se" ? t(ui.simSweden) : t(ui.simUsa)}</p>
              <h2>{item.legalName}</h2>
              <p>{item.about[lang]}</p>
              <p className="meta">{t(ui.simProgress, { done, total: item.events.length })}</p>
            </a>
          );
        })}
      </div>
      <p className="muted">{t(ui.simSaved)}</p>
    </div>
  );
}

function CaseShell({ sim, view, arg }: { sim: SimCase; view?: string; arg?: string }) {
  const lang = useLang();
  const progress = useSim();
  const facit = arg === "facit";
  const t = (copy: { sv: string; en: string }, vars?: Record<string, string | number>) => say(lang, copy, vars);
  const posted = sim.events.filter((event) => isPosted(progress.cases[sim.id]?.[event.id]));
  const books = facit ? sim.events : posted;
  const event = view === "ver" ? sim.events.find((item) => item.id === arg) : undefined;
  const month = view === "manad" ? Number(arg) : 0;

  return (
    <div className="stack sim-screen">
      {view ? <Subnav sim={sim} view={view} facit={facit && view !== "ver" && view !== "manad"} /> : null}
      {!view ? <Overview sim={sim} /> : null}
      {view === "manad" && month >= 1 && month <= 12 ? <MonthView sim={sim} month={month} /> : null}
      {view === "manad" && (month < 1 || month > 12) ? <p>{t(ui.simMissingCase)}</p> : null}
      {view === "ver" && event ? <EventView sim={sim} event={event} /> : null}
      {view === "ver" && !event ? <p>{t(ui.simMissingCase)}</p> : null}
      {view === "huvudbok" || view === "saldo" || view === "verifikationer" || view === "rapport" ? (
        <ReportSwitch sim={sim} view={view} facit={facit} events={books} />
      ) : null}
    </div>
  );
}

function Subnav({ sim, view, facit }: { sim: SimCase; view: string; facit: boolean }) {
  const lang = useLang();
  const t = (copy: { sv: string; en: string }) => say(lang, copy);
  const link = (id: string, label: string) => {
    const href = `#/simulering/${sim.id}/${id}${facit ? "/facit" : ""}`;
    return (
      <a href={href} className={view === id ? "on" : ""}>
        {label}
      </a>
    );
  };
  return (
    <nav className="sim-subnav" aria-label={t(ui.sim)}>
      <a href={`#/simulering/${sim.id}`}>{t(ui.simBackYear)}</a>
      {link("huvudbok", t(ui.simLedger))}
      {link("saldo", t(ui.simTrial))}
      {link("verifikationer", t(ui.simVouchers))}
      {link("rapport", t(ui.simReports))}
    </nav>
  );
}

function Overview({ sim }: { sim: SimCase }) {
  const lang = useLang();
  const progress = useSim();
  const [armed, setArmed] = useState(false);
  const t = (copy: { sv: string; en: string }, vars?: Record<string, string | number>) => say(lang, copy, vars);
  const done = sim.events.filter((event) => isPosted(progress.cases[sim.id]?.[event.id])).length;
  return (
    <>
      <p className="kicker">{sim.region === "se" ? t(ui.simSweden) : t(ui.simUsa)}</p>
      <h1>{sim.legalName}</h1>
      <p className="lede">{sim.about[lang]}</p>
      <p>{sim.story[lang]}</p>
      <p className="meta">{sim.orgLine[lang]}</p>
      <p className="meta">{t(ui.simProgress, { done, total: sim.events.length })}</p>
      <Difficulty />
      <nav className="sim-subnav" aria-label={t(ui.simReports)}>
        <a href={`#/simulering/${sim.id}/huvudbok`}>{t(ui.simLedger)}</a>
        <a href={`#/simulering/${sim.id}/saldo`}>{t(ui.simTrial)}</a>
        <a href={`#/simulering/${sim.id}/verifikationer`}>{t(ui.simVouchers)}</a>
        <a href={`#/simulering/${sim.id}/rapport`}>{t(ui.simReports)}</a>
      </nav>
      <h2>{t(ui.simMonths)}</h2>
      <ol className="sim-months">
        {Array.from({ length: 12 }, (_, index) => {
          const month = index + 1;
          const events = sim.events.filter((event) => event.month === month);
          const posted = events.filter((event) => isPosted(progress.cases[sim.id]?.[event.id])).length;
          return (
            <li key={month}>
              <a href={`#/simulering/${sim.id}/manad/${month}`}>
                <strong>{formatMonth(sim.year, month, lang)}</strong>
                <span className="meta">
                  {posted}/{events.length}
                </span>
                <span className="bar" aria-hidden="true">
                  <span style={{ width: `${events.length === 0 ? 0 : Math.round((posted / events.length) * 100)}%` }} />
                </span>
              </a>
            </li>
          );
        })}
      </ol>
      <details className="card sim-notes">
        <summary>{t(ui.simNotes)}</summary>
        <ul>
          {sim.notes.map((note) => (
            <li key={note.sv}>{note[lang]}</li>
          ))}
        </ul>
      </details>
      <section className="card">
        <h2>{t(ui.simRestart)}</h2>
        <p>{t(ui.simRestartBody)}</p>
        {armed ? (
          <div className="row">
            <button
              className="btn danger"
              type="button"
              onClick={() => {
                resetCase(sim.id);
                setArmed(false);
              }}
            >
              {t(ui.simRestartYes)}
            </button>
            <button className="btn ghost" type="button" onClick={() => setArmed(false)}>
              {t(ui.cancel)}
            </button>
          </div>
        ) : (
          <button className="btn" type="button" onClick={() => setArmed(true)}>
            {t(ui.simRestart)}
          </button>
        )}
      </section>
      <p>
        <a href="#/simulering">{t(ui.simBackCases)}</a>
      </p>
      <p className="muted">{t(ui.simSaved)}</p>
    </>
  );
}

function MonthView({ sim, month }: { sim: SimCase; month: number }) {
  const lang = useLang();
  const progress = useSim();
  const t = (copy: { sv: string; en: string }) => say(lang, copy);
  const events = sim.events.filter((event) => event.month === month);
  return (
    <>
      <h1>{formatMonth(sim.year, month, lang)}</h1>
      <ol className="sim-events">
        {events.map((event) => {
          const entry = progress.cases[sim.id]?.[event.id];
          const status = entry?.status ?? "draft";
          return (
            <li key={event.id}>
              <a href={`#/simulering/${sim.id}/ver/${event.id}`}>
                <span className="sim-vno">{event.voucher}</span>
                <span>
                  <strong>{event.title[lang]}</strong>
                  <span className={`sim-status sim-status-${status}`}>
                    {status === "correct" ? t(ui.simCorrect) : status === "revealed" ? t(ui.simRevealed) : t(ui.simOpen)}
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </>
  );
}

function EventView({ sim, event }: { sim: SimCase; event: SimEvent }) {
  const lang = useLang();
  const t = (copy: { sv: string; en: string }, vars?: Record<string, string | number>) => say(lang, copy, vars);
  const index = sim.events.findIndex((item) => item.id === event.id);
  const prev = index > 0 ? sim.events[index - 1] : undefined;
  const next = index >= 0 ? sim.events[index + 1] : undefined;
  return (
    <>
      <p className="meta">
        <a href={`#/simulering/${sim.id}/manad/${event.month}`}>{t(ui.simBackMonth)}</a>
        {" · "}
        {t(ui.simVoucher, { n: event.voucher })}
      </p>
      <h1>{event.title[lang]}</h1>
      <DocumentView document={event.document} currency={sim.currency} />
      <BookForm sim={sim} event={event} />
      <div className="row">
        {prev ? <a className="btn" href={`#/simulering/${sim.id}/ver/${prev.id}`}>{t(ui.simPrev)}</a> : null}
        {next ? <a className="btn primary" href={`#/simulering/${sim.id}/ver/${next.id}`}>{t(ui.simNext)}</a> : null}
      </div>
    </>
  );
}

function ReportSwitch({ sim, view, facit, events }: { sim: SimCase; view: string; facit: boolean; events: SimEvent[] }) {
  const lang = useLang();
  const t = (copy: { sv: string; en: string }) => say(lang, copy);
  const toggle = facit ? `#/simulering/${sim.id}/${view}` : `#/simulering/${sim.id}/${view}/facit`;
  return (
    <>
      <p className="muted">{facit ? t(ui.simKeyBanner) : t(ui.simPartial)}</p>
      <p>
        <a className="btn" href={toggle}>
          {facit ? t(ui.simShowMine) : t(ui.simShowKey)}
        </a>
      </p>
      {view === "huvudbok" ? <LedgerView sim={sim} events={events} /> : null}
      {view === "saldo" ? <TrialView sim={sim} events={events} /> : null}
      {view === "verifikationer" ? <VoucherView sim={sim} events={events} /> : null}
      {view === "rapport" ? <Statements sim={sim} events={events} /> : null}
    </>
  );
}

function Difficulty() {
  const lang = useLang();
  const progress = useSim();
  const t = (copy: { sv: string; en: string }) => say(lang, copy);
  return (
    <div className="sim-difficulty">
      <p className="meta">{t(ui.simDifficulty)}</p>
      <div className="side-toggle" role="group" aria-label={t(ui.simDifficulty)}>
        <button type="button" className={progress.difficulty === "help" ? "on" : ""} onClick={() => setDifficulty("help")}>
          {t(ui.simHelp)}
        </button>
        <button type="button" className={progress.difficulty === "solo" ? "on" : ""} onClick={() => setDifficulty("solo")}>
          {t(ui.simSolo)}
        </button>
      </div>
      <p className="muted">{progress.difficulty === "help" ? t(ui.simHelpBody) : t(ui.simSoloBody)}</p>
    </div>
  );
}
