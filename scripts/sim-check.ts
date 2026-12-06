import { simCases } from "../src/content/sim/index";
import type { JournalLine, SimCase, SimEvent } from "../src/content/sim/types";
import { balanceSheet, entryBalances, gradeEntry, incomeStatement, monthBalances, netDebit, sumSide, trialBalance, accumulate } from "../src/lib/simBooks";

const SWEDISH_WORD =
  /\b(och|att|ett|den|det|som|med|för|av|till|på|är|inte|ska|har|när|eller|från|utan|varje|alla|bara|vid|efter|innan|under|över|måste|blir|fel|konto|kontot|moms|bokför|bokförs|kostnad|intäkt|skuld|tillgång|verifikation|faktura|rätt|först|sedan|också|får|gör|samma|annan|andra|någon|eftersom|därför|alltså)\b/i;

type Check = (name: string, ok: boolean, detail?: string) => void;

function netOf(events: { lines: JournalLine[] }[], account: string): number {
  return netDebit(accumulate(events).get(account));
}

function luhnOk(number: string): boolean {
  const digits = number.replace(/\D/g, "");
  if (digits.length !== 10) return false;
  let sum = 0;
  for (let i = 0; i < 9; i += 1) {
    let n = Number(digits[i]);
    if ((10 - i) % 2 === 0) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
  }
  return (10 - (sum % 10)) % 10 === Number(digits[9]);
}

function walkText(value: unknown, path: string, check: Check) {
  if (!value || typeof value !== "object") return;
  if (Array.isArray(value)) {
    value.forEach((item, index) => walkText(item, `${path}[${index}]`, check));
    return;
  }
  const record = value as Record<string, unknown>;
  if (typeof record.sv === "string" && typeof record.en === "string") {
    check(`${path} svenska`, record.sv.trim().length > 0);
    check(`${path} engelska`, record.en.trim().length > 0);
    if (record.sv.trim() === record.en.trim()) {
      const same = record.sv.trim();
      check(`${path} är översatt`, same.length <= 40 && !SWEDISH_WORD.test(same), same.slice(0, 80));
    }
    if (record.sv.includes("20,6")) check(`${path} behåller 20,6`, /20[.,]6/.test(record.en));
    if (record.sv.includes("31,42")) check(`${path} behåller 31,42`, /31[.,]42/.test(record.en));
    if (record.sv.includes("21 procent") || record.sv.includes("21 %")) check(`${path} behåller 21`, /21/.test(record.en));
  }
  for (const [key, child] of Object.entries(record)) {
    if (key === "sv" || key === "en") continue;
    walkText(child, `${path}.${key}`, check);
  }
}

function checkCase(sim: SimCase, check: Check) {
  check(`${sim.id} har 12 månader`, new Set(sim.events.map((event) => event.month)).size === 12);
  walkText(sim, sim.id, check);
  const seen = new Set<string>();
  for (const event of sim.events) {
    check(`${event.id} unikt`, !seen.has(event.id));
    seen.add(event.id);
    check(`${event.id} balans`, entryBalances(event.lines) && sumSide(event.lines, "debet") > 0);
    check(
      `${event.id} konton`,
      event.lines.every((line) => sim.accounts.some((account) => account.id === line.account)),
    );
    check(`${event.id} förklaring`, event.explanation.sv.length > 80 && event.explanation.en.length > 80);
    for (const row of event.document.rows) {
      if (row.rate !== null) check(`${event.id} skatt ${row.net}`, row.tax === (row.net * row.rate) / 100);
      if (row.qty !== undefined && row.unit !== undefined) check(`${event.id} antal`, row.qty * row.unit === row.net);
    }
    const good = gradeEntry(event.lines, event.lines, "sv", sim.currency);
    check(`${event.id} facit godkänns`, good.ok, good.message);
  }
  for (const month of monthBalances(sim.events)) {
    check(`${sim.id} månad ${month.month} balans`, month.debit === month.credit && month.debit > 0, `${month.debit}/${month.credit}`);
  }
  const trial = trialBalance(sim, sim.events);
  check(`${sim.id} saldobalans`, trial.debit === trial.credit && trial.debit > 0);
  const sheet = balanceSheet(sim, sim.events);
  check(`${sim.id} balansräkning`, sheet.balanced && sheet.assetTotal > 0, String(sheet.difference));
  const income = incomeStatement(sim, sim.events.filter((event) => event.role !== "close"));
  check(`${sim.id} resultat mot eget kapital`, netOf(sim.events, sim.region === "se" ? "2099" : "3200") === -income.profit && income.profit > 0, String(income.profit));
  const taxEvent = sim.events.find((event) => event.audit?.kind === "tax");
  if (taxEvent?.audit?.kind === "tax") {
    check(`${sim.id} resultat före skatt`, income.profitBeforeTax === taxEvent.audit.profitBeforeTax, `${income.profitBeforeTax}`);
  }

  let running = new Map<string, number>();
  let lowCash = Infinity;
  for (const event of sim.events) {
    for (const line of event.lines) {
      const sign = line.side === "debet" ? line.amount : -line.amount;
      running.set(line.account, (running.get(line.account) ?? 0) + sign);
    }
    lowCash = Math.min(lowCash, running.get(sim.cashAccount) ?? 0);
    if (sim.region === "se" && event.role === "vat" && event.lines.some((line) => line.account === "2611")) {
      for (const account of ["2611", "2621", "2631", "2641"]) {
        check(`${event.id} nollar ${account}`, (running.get(account) ?? 0) === 0, String(running.get(account)));
      }
    }
  }
  check(`${sim.id} banken räcker`, lowCash >= 0, String(lowCash));
}

function checkPayroll(sim: SimCase, check: Check) {
  for (const event of sim.events) {
    const audit = event.audit;
    if (!audit) continue;
    if (audit.kind === "payroll-se") {
      check(`${event.id} 31,42 %`, audit.employer === (audit.gross * 3142) / 10000);
      check(`${event.id} lön 7010`, has(event, "debet", "7010", audit.gross));
      check(`${event.id} avgift 7510`, has(event, "debet", "7510", audit.employer));
      check(`${event.id} skatt 2710`, has(event, "kredit", "2710", audit.preliminary));
      check(`${event.id} avgiftsskuld`, has(event, "kredit", "2731", audit.employer));
      check(`${event.id} nettolön`, has(event, "kredit", "1930", audit.gross - audit.preliminary));
    }
    if (audit.kind === "payroll-us") {
      const employer = audit.employerFica + audit.futa + audit.suta;
      check(`${event.id} lön 6200`, has(event, "debet", "6200", audit.gross));
      check(`${event.id} innehållen skatt`, has(event, "kredit", "2210", audit.fit));
      check(`${event.id} FICA`, has(event, "kredit", "2220", audit.employeeFica + audit.employerFica));
      check(`${event.id} arbetsgivarskatt`, has(event, "debet", "6210", employer));
      check(`${event.id} nettolön`, has(event, "kredit", "1000", audit.gross - audit.fit - audit.employeeFica));
      if (audit.futa + audit.suta > 0) check(`${event.id} arbetslöshet`, has(event, "kredit", "2230", audit.futa + audit.suta));
      check(`${event.id} FICA-sats`, audit.employeeFica === audit.employerFica && audit.employeeFica === (audit.gross * 62) / 1000 + (audit.gross * 145) / 10000);
    }
    if (audit.kind === "tax") {
      const rate = sim.region === "se" ? 0.206 : 0.21;
      check(`${event.id} skattesats`, audit.tax === audit.profitBeforeTax * rate, `${audit.tax}/${audit.profitBeforeTax}`);
      check(`${event.id} skatt bokförd`, has(event, "debet", sim.region === "se" ? "8910" : "8000", audit.tax));
    }
    if (audit.kind === "depreciation") check(`${event.id} avskrivning`, has(event, "debet", sim.region === "se" ? "7832" : "6300", audit.amount));
    if (audit.kind === "inventory") {
      const diff = audit.closing - audit.opening;
      check(`${event.id} lager`, Math.abs(diff) > 0 && (has(event, "debet", sim.region === "se" ? "1460" : "1300", diff) || has(event, "kredit", sim.region === "se" ? "1460" : "1300", -diff)));
    }
  }
}

function has(event: SimEvent, side: JournalLine["side"], account: string, amount: number): boolean {
  return event.lines.some((line) => line.side === side && line.account === account && line.amount === amount);
}

export function checkSim(check: Check) {
  check("två simuleringar", simCases.length === 2);
  for (const sim of simCases) checkCase(sim, check);
  for (const sim of simCases) checkPayroll(sim, check);

  const se = simCases.find((item) => item.id === "se-lyktan");
  const us = simCases.find((item) => item.id === "us-harbor");
  if (!se || !us) return;

  check("organisationsnummer", luhnOk("559184-2207") && se.orgLine.sv.includes("559184-2207"));
  check("SE aktiekapital", netOf(se.events, "2081") === -50000);
  check("SE kundfordran", netOf(se.events, "1510") === 30000);
  check("SE förutbetald försäkring", netOf(se.events, "1730") === 0);
  check("SE kassa", netOf(se.events, "1910") === 0);
  check("SE lån", netOf(se.events, "2350") === -108000);
  check("SE inventarier", netOf(se.events, "1220") === 80000 && netOf(se.events, "1229") === -38000);
  check("SE decemberlön", netOf(se.events, "2710") === -6000 && netOf(se.events, "2731") === -7855);
  check("SE skattekonto", netOf(se.events, "1630") === 4000);
  check("SE momskonton noll", ["2611", "2621", "2631", "2641"].every((account) => netOf(se.events, account) === 0));
  check("SE moms kvar att betala", netOf(se.events, "2650") < 0);
  const decemberAp = se.events
    .filter((event) => event.role === "purchase" && event.document.due && event.document.due > "2025-12-31")
    .flatMap((event) => event.lines)
    .filter((line) => line.account === "2440" && line.side === "kredit")
    .reduce((sum, line) => sum + line.amount, 0);
  check("SE leverantörsskuld", netOf(se.events, "2440") === -decemberAp && decemberAp > 0, `${netOf(se.events, "2440")}/${decemberAp}`);

  check("US aktiekapital", netOf(us.events, "3000") === -10000);
  check("US kundfordran", netOf(us.events, "1200") === 4320);
  check("US försäkring", netOf(us.events, "1400") === 0);
  check("US kassa", netOf(us.events, "1010") === 0);
  check("US lån", netOf(us.events, "2400") === -17600);
  check("US inventarier", netOf(us.events, "1500") === 20400 && netOf(us.events, "1510") === -9540);
  check("US sales tax kvar", netOf(us.events, "2100") < 0);
  check("US decemberlön", netOf(us.events, "2210") < 0 && netOf(us.events, "2220") < 0);

  const sample = se.events.find((event) => event.document.kind === "invoice-out");
  if (!sample) {
    check("exempelfaktura", false);
    return;
  }
  check("tom verifikation", !gradeEntry([], sample.lines, "sv", "SEK").ok);
  check("obalans", !gradeEntry([{ side: "debet", account: "1930", amount: 10 }], sample.lines, "en", "SEK").ok);
  const swapped = sample.lines.map((line) => ({ ...line, side: line.side === "debet" ? "kredit" as const : "debet" as const }));
  check("fel sida", entryBalances(swapped) && !gradeEntry(swapped, sample.lines, "sv", "SEK").ok);
  const [first, ...rest] = sample.lines;
  const split = first.amount > 1
    ? [{ ...first, amount: first.amount - 1 }, { ...first, amount: 1 }, ...rest]
    : sample.lines;
  check("delade rader", gradeEntry(split, sample.lines, "sv", "SEK").ok);
  check("negativt belopp", !gradeEntry([{ side: "debet", account: "1930", amount: -5 }], sample.lines, "sv", "SEK").ok);
}
