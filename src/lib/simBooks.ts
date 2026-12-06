import type { Account, JournalLine, SimCase, SimEvent } from "../content/sim/types";
import { money } from "../content/sim/format";
import type { Lang } from "../i18n";
import { say, ui } from "../ui";

export type Side = JournalLine["side"];

export function sumSide(lines: JournalLine[], side: Side): number {
  return lines.filter((line) => line.side === side).reduce((sum, line) => sum + line.amount, 0);
}

export function entryBalances(lines: JournalLine[]): boolean {
  return sumSide(lines, "debet") === sumSide(lines, "kredit");
}

function sideWord(side: Side, lang: Lang): string {
  if (lang === "sv") return side === "debet" ? "debet" : "kredit";
  return side === "debet" ? "debit" : "credit";
}

function summed(lines: JournalLine[]): Map<string, number> {
  const map = new Map<string, number>();
  for (const line of lines) {
    const key = `${line.side}|${line.account}`;
    map.set(key, (map.get(key) ?? 0) + line.amount);
  }
  return map;
}

export function gradeEntry(
  actual: JournalLine[],
  expected: JournalLine[],
  lang: Lang,
  currency: SimCase["currency"],
): { ok: boolean; message: string } {
  if (actual.length === 0) return { ok: false, message: say(lang, ui.simEmpty) };
  if (actual.some((line) => !Number.isInteger(line.amount) || line.amount <= 0)) {
    return { ok: false, message: say(lang, ui.simAmount) };
  }
  const debit = sumSide(actual, "debet");
  const credit = sumSide(actual, "kredit");
  if (debit !== credit) {
    return {
      ok: false,
      message: say(lang, ui.simUnbalanced, { debit: money(debit, currency, lang), credit: money(credit, currency, lang) }),
    };
  }
  const got = summed(actual);
  const want = summed(expected);
  const missing: string[] = [];
  const extra: string[] = [];
  const wrong: string[] = [];
  for (const [key, amount] of want) {
    const [side, account] = key.split("|") as [Side, string];
    const label = `${sideWord(side, lang)} ${account}`;
    if (!got.has(key)) missing.push(label);
    else if (got.get(key) !== amount) wrong.push(label);
  }
  for (const key of got.keys()) {
    if (!want.has(key)) {
      const [side, account] = key.split("|") as [Side, string];
      extra.push(`${sideWord(side, lang)} ${account}`);
    }
  }
  if (missing.length === 0 && extra.length === 0 && wrong.length === 0) {
    return { ok: true, message: say(lang, ui.simOk) };
  }
  const parts = [say(lang, ui.simMismatch)];
  if (missing.length) parts.push(say(lang, ui.simMissing, { lines: missing.join(", ") }));
  if (extra.length) parts.push(say(lang, ui.simExtra, { lines: extra.join(", ") }));
  if (wrong.length) parts.push(say(lang, ui.simWrong, { lines: wrong.join(", ") }));
  return { ok: false, message: parts.join(" ") };
}

export type AccountTotal = { debit: number; credit: number };

export function accumulate(events: { lines: JournalLine[] }[]): Map<string, AccountTotal> {
  const map = new Map<string, AccountTotal>();
  for (const event of events) {
    for (const line of event.lines) {
      const prev = map.get(line.account) ?? { debit: 0, credit: 0 };
      if (line.side === "debet") prev.debit += line.amount;
      else prev.credit += line.amount;
      map.set(line.account, prev);
    }
  }
  return map;
}

export function netDebit(total: AccountTotal | undefined): number {
  if (!total) return 0;
  return total.debit - total.credit;
}

export type TrialRow = { account: Account; debit: number; credit: number };

export function trialBalance(sim: SimCase, events: { lines: JournalLine[] }[]): { rows: TrialRow[]; debit: number; credit: number } {
  const totals = accumulate(events);
  const rows: TrialRow[] = [];
  let debit = 0;
  let credit = 0;
  for (const account of [...sim.accounts].sort((a, b) => a.id.localeCompare(b.id))) {
    const net = netDebit(totals.get(account.id));
    if (net === 0) continue;
    const row = net > 0 ? { account, debit: net, credit: 0 } : { account, debit: 0, credit: -net };
    debit += row.debit;
    credit += row.credit;
    rows.push(row);
  }
  return { rows, debit, credit };
}

export type StatementLine = { id: string; account?: Account; amount: number };

export type IncomeReport = {
  revenue: StatementLine[];
  revenueTotal: number;
  cogs: StatementLine[];
  cogsTotal: number;
  gross: number;
  operating: StatementLine[];
  operatingTotal: number;
  operatingIncome: number;
  financial: StatementLine[];
  financialTotal: number;
  profitBeforeTax: number;
  tax: StatementLine[];
  taxTotal: number;
  profit: number;
};

function pnlAmount(account: Account, net: number): number {
  if (account.report === "income") return -net;
  return net;
}

export function incomeStatement(sim: SimCase, events: { lines: JournalLine[] }[]): IncomeReport {
  const totals = accumulate(events);
  const buckets: Record<NonNullable<Account["pnl"]>, StatementLine[]> = {
    revenue: [],
    cogs: [],
    operating: [],
    financial: [],
    tax: [],
  };
  for (const account of [...sim.accounts].sort((a, b) => a.order - b.order || a.id.localeCompare(b.id))) {
    if (!account.pnl) continue;
    const amount = pnlAmount(account, netDebit(totals.get(account.id)));
    if (amount === 0) continue;
    buckets[account.pnl].push({ id: account.id, account, amount });
  }
  const total = (lines: StatementLine[]) => lines.reduce((sum, line) => sum + line.amount, 0);
  const revenueTotal = total(buckets.revenue);
  const cogsTotal = total(buckets.cogs);
  const gross = revenueTotal - cogsTotal;
  const operatingTotal = total(buckets.operating);
  const operatingIncome = gross - operatingTotal;
  const financialTotal = total(buckets.financial);
  const profitBeforeTax = operatingIncome - financialTotal;
  const taxTotal = total(buckets.tax);
  return {
    revenue: buckets.revenue,
    revenueTotal,
    cogs: buckets.cogs,
    cogsTotal,
    gross,
    operating: buckets.operating,
    operatingTotal,
    operatingIncome,
    financial: buckets.financial,
    financialTotal,
    profitBeforeTax,
    tax: buckets.tax,
    taxTotal,
    profit: profitBeforeTax - taxTotal,
  };
}

export type BalanceReport = {
  assets: StatementLine[];
  assetTotal: number;
  liabilities: StatementLine[];
  liabilityTotal: number;
  equity: StatementLine[];
  equityTotal: number;
  balanced: boolean;
  difference: number;
};

export function balanceSheet(sim: SimCase, events: { lines: JournalLine[] }[]): BalanceReport {
  const totals = accumulate(events);
  const assets: StatementLine[] = [];
  const liabilities: StatementLine[] = [];
  const equity: StatementLine[] = [];
  let unclosed = 0;
  const ordered = [...sim.accounts].sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
  for (const account of ordered) {
    const net = netDebit(totals.get(account.id));
    if (account.report === "income" || account.report === "expense") {
      unclosed -= net;
      continue;
    }
    if (net === 0) continue;
    if (account.flip) {
      if (net > 0) assets.push({ id: account.id, account, amount: net });
      else liabilities.push({ id: account.id, account, amount: -net });
      continue;
    }
    if (account.report === "asset") {
      if (net >= 0) assets.push({ id: account.id, account, amount: net });
      else liabilities.push({ id: account.id, account, amount: -net });
    } else if (account.report === "contra") {
      assets.push({ id: account.id, account, amount: net });
    } else if (account.report === "liability") {
      if (net <= 0) liabilities.push({ id: account.id, account, amount: -net });
      else assets.push({ id: account.id, account, amount: net });
    } else {
      equity.push({ id: account.id, account, amount: -net });
    }
  }
  if (unclosed !== 0) equity.push({ id: "_result", amount: unclosed });
  const sum = (lines: StatementLine[]) => lines.reduce((total, line) => total + line.amount, 0);
  const assetTotal = sum(assets);
  const liabilityTotal = sum(liabilities);
  const equityTotal = sum(equity);
  const difference = assetTotal - liabilityTotal - equityTotal;
  return {
    assets,
    assetTotal,
    liabilities,
    liabilityTotal,
    equity,
    equityTotal,
    balanced: difference === 0,
    difference,
  };
}

export type LedgerRow = {
  date: string;
  voucher: string;
  title: SimEvent["title"];
  debit: number;
  credit: number;
  balance: number;
};

export function ledger(sim: SimCase, events: SimEvent[]): { account: Account; rows: LedgerRow[]; balance: number }[] {
  const groups = new Map<string, LedgerRow[]>();
  for (const event of events) {
    const folded = summed(event.lines);
    for (const [key, amount] of folded) {
      const [side, account] = key.split("|") as [Side, string];
      const rows = groups.get(account) ?? [];
      const prev = rows.length > 0 ? rows[rows.length - 1].balance : 0;
      const delta = side === "debet" ? amount : -amount;
      rows.push({
        date: event.date,
        voucher: event.voucher,
        title: event.title,
        debit: side === "debet" ? amount : 0,
        credit: side === "kredit" ? amount : 0,
        balance: prev + delta,
      });
      groups.set(account, rows);
    }
  }
  return [...sim.accounts]
    .filter((account) => groups.has(account.id))
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((account) => {
      const rows = groups.get(account.id) ?? [];
      return { account, rows, balance: rows.length ? rows[rows.length - 1].balance : 0 };
    });
}

export function monthBalances(events: SimEvent[]): { month: number; debit: number; credit: number }[] {
  const rows = [];
  for (let month = 1; month <= 12; month += 1) {
    const lines = events.filter((event) => event.month === month).flatMap((event) => event.lines);
    rows.push({ month, debit: sumSide(lines, "debet"), credit: sumSide(lines, "kredit") });
  }
  return rows;
}
