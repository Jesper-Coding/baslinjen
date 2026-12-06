import { formatDay, money } from "../content/sim/format";
import type { SimCase, SimEvent } from "../content/sim/types";
import { useLang } from "../i18n";
import { balanceSheet, incomeStatement, ledger, trialBalance, type StatementLine } from "../lib/simBooks";
import { Status } from "../text";
import { say, ui } from "../ui";
import { accountLabel } from "./labels";

export function LedgerView({ sim, events }: { sim: SimCase; events: SimEvent[] }) {
  const lang = useLang();
  const t = (copy: { sv: string; en: string }) => say(lang, copy);
  const books = ledger(sim, events);
  if (books.length === 0) return <p className="muted">{t(ui.simEmptyBooks)}</p>;
  return (
    <div className="stack">
      <p className="muted">{t(ui.simLedgerNote)}</p>
      {books.map((group) => (
        <section key={group.account.id} className="card sim-ledger">
          <h2>{accountLabel(group.account, lang)}</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>{t(ui.simDate)}</th>
                  <th>{t(ui.simNr)}</th>
                  <th>{t(ui.debit)}</th>
                  <th>{t(ui.credit)}</th>
                  <th>{t(ui.simBalanceCol)}</th>
                </tr>
              </thead>
              <tbody>
                {group.rows.map((row, index) => (
                  <tr key={`${row.voucher}-${index}`}>
                    <td>{formatDay(row.date, lang)}</td>
                    <td>
                      <span className="sim-vno">{row.voucher}</span>
                      <span>{row.title[lang]}</span>
                    </td>
                    <td className="num">{row.debit ? money(row.debit, sim.currency, lang) : ""}</td>
                    <td className="num">{row.credit ? money(row.credit, sim.currency, lang) : ""}</td>
                    <td className="num">{money(row.balance, sim.currency, lang)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
}

export function TrialView({ sim, events }: { sim: SimCase; events: SimEvent[] }) {
  const lang = useLang();
  const t = (copy: { sv: string; en: string }, vars?: Record<string, string | number>) => say(lang, copy, vars);
  const trial = trialBalance(sim, events);
  if (trial.rows.length === 0) return <p className="muted">{t(ui.simEmptyBooks)}</p>;
  const ok = trial.debit === trial.credit;
  return (
    <section className="card">
      <h2>{t(ui.simTrial)}</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>{t(ui.simAccount)}</th>
              <th>{t(ui.debit)}</th>
              <th>{t(ui.credit)}</th>
            </tr>
          </thead>
          <tbody>
            {trial.rows.map((row) => (
              <tr key={row.account.id}>
                <td>{accountLabel(row.account, lang)}</td>
                <td className="num">{row.debit ? money(row.debit, sim.currency, lang) : ""}</td>
                <td className="num">{row.credit ? money(row.credit, sim.currency, lang) : ""}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th>{t(ui.simTotal)}</th>
              <th>{money(trial.debit, sim.currency, lang)}</th>
              <th>{money(trial.credit, sim.currency, lang)}</th>
            </tr>
          </tfoot>
        </table>
      </div>
      <Status ok={ok}>
        {ok
          ? t(ui.simTrialOk, { amount: money(trial.debit, sim.currency, lang) })
          : t(ui.simTrialBad, { debit: money(trial.debit, sim.currency, lang), credit: money(trial.credit, sim.currency, lang) })}
      </Status>
    </section>
  );
}

export function VoucherView({ sim, events }: { sim: SimCase; events: SimEvent[] }) {
  const lang = useLang();
  const t = (copy: { sv: string; en: string }) => say(lang, copy);
  if (events.length === 0) return <p className="muted">{t(ui.simEmptyBooks)}</p>;
  return (
    <ol className="sim-vouchers">
      {events.map((event) => (
        <li key={event.id}>
          <a href={`#/simulering/${sim.id}/ver/${event.id}`}>
            <span className="sim-vno">{event.voucher}</span>
            <span>
              <strong>{event.title[lang]}</strong>
              <span className="meta">{formatDay(event.date, lang)}</span>
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}

export function Statements({ sim, events }: { sim: SimCase; events: SimEvent[] }) {
  const lang = useLang();
  const t = (copy: { sv: string; en: string }, vars?: Record<string, string | number>) => say(lang, copy, vars);
  if (events.length === 0) return <p className="muted">{t(ui.simEmptyBooks)}</p>;
  const income = incomeStatement(sim, events.filter((event) => event.role !== "close"));
  const balance = balanceSheet(sim, events);
  const moneyOf = (amount: number) => money(amount, sim.currency, lang);
  const nameOf = (line: StatementLine) => (line.account ? accountLabel(line.account, lang) : t(ui.simUnclosed));
  return (
    <div className="stack">
      <section className="card" id="resultat">
        <h2>{t(ui.simIncome)}</h2>
        <StatementBlock title={t(ui.simRevenue)} lines={income.revenue} total={income.revenueTotal} nameOf={nameOf} moneyOf={moneyOf} totalLabel={t(ui.simTotal)} />
        <StatementBlock title={t(ui.simCogs)} lines={income.cogs} total={income.cogsTotal} nameOf={nameOf} moneyOf={moneyOf} totalLabel={t(ui.simTotal)} />
        <p className="sim-subtotal">
          <span>{t(ui.simGrossProfit)}</span>
          <span>{moneyOf(income.gross)}</span>
        </p>
        <StatementBlock title={t(ui.simOperating)} lines={income.operating} total={income.operatingTotal} nameOf={nameOf} moneyOf={moneyOf} totalLabel={t(ui.simTotal)} />
        <p className="sim-subtotal">
          <span>{t(ui.simOperatingIncome)}</span>
          <span>{moneyOf(income.operatingIncome)}</span>
        </p>
        <StatementBlock title={t(ui.simFinancial)} lines={income.financial} total={income.financialTotal} nameOf={nameOf} moneyOf={moneyOf} totalLabel={t(ui.simTotal)} />
        <p className="sim-subtotal">
          <span>{t(ui.simProfitBefore)}</span>
          <span>{moneyOf(income.profitBeforeTax)}</span>
        </p>
        <StatementBlock title={t(ui.simTaxLine)} lines={income.tax} total={income.taxTotal} nameOf={nameOf} moneyOf={moneyOf} totalLabel={t(ui.simTotal)} />
        <p className="sim-subtotal sim-grand">
          <span>{t(ui.simProfit)}</span>
          <span>{moneyOf(income.profit)}</span>
        </p>
      </section>
      <section className="card" id="balans">
        <h2>{t(ui.simBalance)}</h2>
        <StatementBlock title={t(ui.simAssets)} lines={balance.assets} total={balance.assetTotal} nameOf={nameOf} moneyOf={moneyOf} totalLabel={t(ui.simTotal)} />
        <StatementBlock title={t(ui.simLiabilities)} lines={balance.liabilities} total={balance.liabilityTotal} nameOf={nameOf} moneyOf={moneyOf} totalLabel={t(ui.simTotal)} />
        <StatementBlock title={t(ui.simEquity)} lines={balance.equity} total={balance.equityTotal} nameOf={nameOf} moneyOf={moneyOf} totalLabel={t(ui.simTotal)} />
        <Status ok={balance.balanced}>
          {balance.balanced
            ? t(ui.simBalances, { assets: moneyOf(balance.assetTotal) })
            : t(ui.simNotBalance, {
                diff: moneyOf(Math.abs(balance.difference)),
                assets: moneyOf(balance.assetTotal),
                financed: moneyOf(balance.liabilityTotal + balance.equityTotal),
              })}
        </Status>
      </section>
    </div>
  );
}

function StatementBlock({
  title,
  lines,
  total,
  nameOf,
  moneyOf,
  totalLabel,
}: {
  title: string;
  lines: StatementLine[];
  total: number;
  nameOf: (line: StatementLine) => string;
  moneyOf: (amount: number) => string;
  totalLabel: string;
}) {
  if (lines.length === 0) return null;
  return (
    <div className="sim-block">
      <h3>{title}</h3>
      <ul>
        {lines.map((line) => (
          <li key={line.id}>
            <span>{nameOf(line)}</span>
            <span className="num">{moneyOf(line.amount)}</span>
          </li>
        ))}
      </ul>
      <p>
        <span>
          {totalLabel} {title.toLowerCase()}
        </span>
        <span className="num">{moneyOf(total)}</span>
      </p>
    </div>
  );
}
