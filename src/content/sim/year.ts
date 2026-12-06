import { bi, both, MONTHS } from "./format";
import type {
  Account,
  Audit,
  Bi,
  Currency,
  DocKind,
  DocRow,
  JournalLine,
  Party,
  SimCase,
  SimDocument,
  SimEvent,
  SimRole,
} from "./types";

export type HeldInvoice = {
  id: string;
  number: string;
  total: number;
  net: number;
  tax: number;
  vatAccount: string;
  customer: string;
};

export type YearOptions = {
  id: string;
  region: "se" | "us";
  year: number;
  currency: Currency;
  legalName: string;
  orgLine: Bi;
  about: Bi;
  story: Bi;
  notes: Bi[];
  accounts: Account[];
  company: Party;
  cashAccount: string;
  pocketAccount?: string;
  resultAccount: string;
  apAccount: string;
  arAccount: string;
  vatInput?: string;
  vatSettle?: string;
  taxClearing?: string;
  salesTax?: string;
  inventory: { asset: string; change: string; modulus: number };
  incomeTax: { expense: string; liability: string; of: (profit: number) => number };
};

type EntryArgs = {
  date: string;
  title: Bi;
  explanation: Bi;
  role: SimRole;
  lines: JournalLine[];
  kind: DocKind;
  from?: Party;
  to?: Party;
  rows?: DocRow[];
  due?: string;
  footer?: Bi;
  facts?: SimDocument["facts"];
  number?: string;
  docTitle?: Bi;
  audit?: Audit;
  net?: number;
  tax?: number;
  total?: number;
};

export class Year {
  private events: SimEvent[] = [];
  private bal = new Map<string, number>();
  private lastDate = "";
  private seq = 0;
  private docSeq = 0;
  private purchases: { number: string; name: string; total: number; due: string; text: Bi }[] = [];
  private held = new Map<string, HeldInvoice>();
  private rent: { number: string; amount: number } | null = null;
  private pendingSe: { preliminary: number; employer: number } | null = null;
  private pendingUs: { fit: number; fica: number; unemployment: number } | null = null;
  private ytdWages = 0;
  private readonly byId: Map<string, Account>;

  constructor(readonly options: YearOptions) {
    this.byId = new Map(options.accounts.map((account) => [account.id, account]));
  }

  finish(): SimCase {
    const counts = new Map<number, number>();
    for (const event of this.events) counts.set(event.month, (counts.get(event.month) ?? 0) + 1);
    for (let month = 1; month <= 12; month += 1) {
      const count = counts.get(month) ?? 0;
      if (count < 8 || count > 18) {
        throw new Error(`${this.options.id} månad ${month} har ${count} händelser`);
      }
    }
    for (const account of this.options.accounts) {
      if (account.report === "income" || account.report === "expense") {
        if (this.net(account.id) !== 0) throw new Error(`${account.id} är inte nollställt`);
      }
    }
    return {
      id: this.options.id,
      region: this.options.region,
      year: this.options.year,
      currency: this.options.currency,
      legalName: this.options.legalName,
      orgLine: this.options.orgLine,
      about: this.options.about,
      story: this.options.story,
      notes: this.options.notes,
      accounts: this.options.accounts,
      events: this.events,
      cashAccount: this.options.cashAccount,
    };
  }

  net(account: string): number {
    return this.bal.get(account) ?? 0;
  }

  opening(date: string, lines: JournalLine[], explanation: Bi, facts: SimDocument["facts"]): void {
    const debit = lines.filter((line) => line.side === "debet").reduce((sum, line) => sum + line.amount, 0);
    this.entry({
      date,
      title: bi("Ingående balans och aktiekapital", "Opening balance and share capital"),
      explanation,
      role: "opening",
      lines,
      kind: "memo",
      docTitle: bi("Ingående balans", "Opening balance"),
      rows: lines.map((line) => ({
        text: this.named(line.account, line.side === "debet" ? bi("debet", "debit") : bi("kredit", "credit")),
        net: line.amount,
        rate: null,
        tax: 0,
      })),
      facts,
      total: debit,
      net: debit,
      tax: 0,
    });
  }

  setSwedishPayrollDue(preliminary: number, employer: number) {
    this.pendingSe = { preliminary, employer };
  }

  setAmericanPayrollDue(fit: number, fica: number, unemployment: number) {
    this.pendingUs = { fit, fica, unemployment };
  }

  paySwedishPayroll(date: string) {
    if (!this.pendingSe) throw new Error("Ingen svensk skatt att betala");
    const { preliminary, employer } = this.pendingSe;
    const sum = preliminary + employer;
    const clearing = this.need(this.options.taxClearing, "skattekonto");
    this.pendingSe = null;
    const m = both(sum, this.options.currency);
    this.entry({
      date,
      title: bi("Personalskatt och arbetsgivaravgifter", "Withheld tax and employer contributions"),
      explanation: bi(
        `Personalskatten ${both(preliminary, "SEK").sv} och arbetsgivaravgiften ${both(employer, "SEK").sv} förs till skattekontot ${clearing}. Samma dag förs ${m.sv} från företagskontot. ${clearing} debiteras och krediteras med samma belopp, så saldot där ändras inte av själva betalningen. I verkligheten syns insättningen och debiteringen på skattekontoutdraget, ofta med några dagars skillnad.`,
        `Employee withholding ${both(preliminary, "SEK").en} and employer contributions ${both(employer, "SEK").en} are moved to the tax account ${clearing}. The same day ${m.en} leaves the business account. ${clearing} is debited and credited with the same amount, so this payment does not change that balance. On a real tax account the deposit and the charge often show a few days apart.`,
      ),
      role: "payroll",
      lines: [
        { side: "debet", account: "2710", amount: preliminary },
        { side: "debet", account: "2731", amount: employer },
        { side: "kredit", account: clearing, amount: sum },
        { side: "debet", account: clearing, amount: sum },
        { side: "kredit", account: this.options.cashAccount, amount: sum },
      ],
      kind: "tax",
      docTitle: bi("Skattekonto och bank", "Tax account and bank"),
      facts: [
        { label: bi("Personalskatt", "Employee withholding"), value: both(preliminary, "SEK") },
        { label: bi("Arbetsgivaravgifter", "Employer contributions"), value: both(employer, "SEK") },
        { label: bi("Att betala", "Amount paid"), value: m },
      ],
      total: sum,
    });
  }

  payAmericanPayroll(date: string) {
    if (!this.pendingUs) throw new Error("No US payroll tax to pay");
    const { fit, fica, unemployment } = this.pendingUs;
    const sum = fit + fica + unemployment;
    this.pendingUs = null;
    const lines: JournalLine[] = [
      { side: "debet", account: "2210", amount: fit },
      { side: "debet", account: "2220", amount: fica },
    ];
    if (unemployment > 0) lines.push({ side: "debet", account: "2230", amount: unemployment });
    lines.push({ side: "kredit", account: this.options.cashAccount, amount: sum });
    const m = both(sum, "USD");
    this.entry({
      date,
      title: bi("Betalning av löneskatter", "Payroll tax deposit"),
      explanation: bi(
        `Innehållen federal skatt ${both(fit, "USD").sv}, socialförsäkring och Medicare ${both(fica, "USD").sv}${unemployment ? ` och arbetslöshetsavgifter ${both(unemployment, "USD").sv}` : ""} betalas från banken, tillsammans ${m.sv}. I exemplet är det en enda betalning. I praktiken går federal skatt och FICA via EFTPS, medan delstatens arbetslöshetsavgift betalas för sig. FUTA betalas ofta kvartalsvis när beloppet räcker över en gräns. Det är förenklat här.`,
        `Federal income tax withheld ${both(fit, "USD").en}, Social Security and Medicare ${both(fica, "USD").en}${unemployment ? ` and unemployment taxes ${both(unemployment, "USD").en}` : ""} are paid from the bank, ${m.en} in total. This example uses one payment. In practice federal income tax and FICA go through EFTPS, and state unemployment is a separate payment. FUTA is often deposited quarterly once it passes a threshold. That timing is simplified here.`,
      ),
      role: "payroll",
      lines,
      kind: "tax",
      docTitle: bi("Betalning av löneskatter", "Payroll tax deposit"),
      facts: [
        { label: bi("Federal inkomstskatt", "Federal income tax withheld"), value: both(fit, "USD") },
        { label: bi("Socialförsäkring och Medicare", "Social Security and Medicare"), value: both(fica, "USD") },
        { label: bi("Arbetslöshet", "Unemployment taxes"), value: both(unemployment, "USD") },
        { label: bi("Summa", "Total"), value: m },
      ],
      total: sum,
    });
  }

  payOpeningAp(date: string, amount: number, supplier: string, invoice: string, explanation: Bi) {
    this.entry({
      date,
      title: bi(`Betalar ${supplier}`, `Payment to ${supplier}`),
      explanation,
      role: "payment",
      lines: [
        { side: "debet", account: this.options.apAccount, amount },
        { side: "kredit", account: this.options.cashAccount, amount },
      ],
      kind: "bank",
      docTitle: bi("Utbetalning", "Payment"),
      rows: [{ text: bi(`Faktura ${invoice}, ${supplier}`, `Invoice ${invoice}, ${supplier}`), net: amount, rate: null, tax: 0 }],
      total: amount,
      footer: bi("Momsen på den här fakturan hör till förra året och är redan bokförd.", "The tax on this invoice belongs to last year and is already recorded."),
    });
  }

  collectOpeningAr(date: string, amount: number, customer: string, invoice: string, explanation: Bi) {
    this.entry({
      date,
      title: bi(`Inbetalning från ${customer}`, `Receipt from ${customer}`),
      explanation,
      role: "payment",
      lines: [
        { side: "debet", account: this.options.cashAccount, amount },
        { side: "kredit", account: this.options.arAccount, amount },
      ],
      kind: "bank",
      docTitle: bi("Inbetalning", "Receipt"),
      rows: [{ text: bi(`Faktura ${invoice}, ${customer}`, `Invoice ${invoice}, ${customer}`), net: amount, rate: null, tax: 0 }],
      total: amount,
      footer: bi("Intäkten och momsen bokfördes förra året.", "The revenue and the tax were recorded last year."),
    });
  }

  insurancePremium(date: string, amount: number, insurer: Party, monthly: number) {
    const prepaid = this.options.region === "se" ? "1730" : "1400";
    const m = both(amount, this.options.currency);
    this.entry({
      date,
      title: bi("Årspremie, företagsförsäkring", "Annual business insurance premium"),
      explanation: bi(
        `Premien ${m.sv} avser hela året och betalas nu. Försäkring är undantagen från moms i det svenska fallet, och i det amerikanska exemplet ingår ingen sales tax. Hela beloppet debiteras ${prepaid} förutbetald försäkring. Kostnaden tas sedan med ${both(monthly, this.options.currency).sv} per månad.`,
        `The premium ${m.en} covers the whole year and is paid now. Insurance is exempt from VAT in the Swedish case, and this US example has no sales tax on it. The whole amount is debited to ${prepaid}, prepaid insurance. The cost is then recognised at ${both(monthly, this.options.currency).en} a month.`,
      ),
      role: "other",
      lines: [
        { side: "debet", account: prepaid, amount },
        { side: "kredit", account: this.options.cashAccount, amount },
      ],
      kind: "invoice-in",
      from: insurer,
      to: this.options.company,
      rows: [{ text: bi(`Företagsförsäkring ${this.options.year}`, `Business insurance ${this.options.year}`), net: amount, rate: null, tax: 0 }],
      total: amount,
      footer: bi("Ingen moms eller sales tax på den här premien.", "No VAT or sales tax on this premium."),
    });
  }

  insuranceAccrual(date: string, amount: number) {
    const prepaid = this.options.region === "se" ? "1730" : "1400";
    const expense = this.options.region === "se" ? "6310" : "6100";
    const month = MONTHS[Number(date.slice(5, 7)) - 1];
    const m = both(amount, this.options.currency);
    this.entry({
      date,
      title: { sv: `Försäkring ${month.sv}`, en: `Insurance ${month.en}` },
      explanation: bi(
        `En tolftedel av årspremien, ${m.sv}, hör till ${month.sv}. ${expense} debiteras och ${prepaid} krediteras. Efter december ska den förutbetalda premien vara noll.`,
        `One twelfth of the annual premium, ${m.en}, belongs to ${month.en}. Debit ${expense} and credit ${prepaid}. After December the prepaid balance should be zero.`,
      ),
      role: "accrual",
      lines: [
        { side: "debet", account: expense, amount },
        { side: "kredit", account: prepaid, amount },
      ],
      kind: "memo",
      docTitle: bi("Periodisering av försäkring", "Insurance accrual"),
      rows: [{ text: { sv: `Premie som hör till ${month.sv}`, en: `Premium that belongs to ${month.en}` }, net: amount, rate: null, tax: 0 }],
      total: amount,
    });
  }

  rentInvoice(date: string, net: number, rate: number, landlord: Party) {
    if (this.rent) throw new Error("Förra hyran är inte betald");
    const vat = (net * rate) / 100;
    if (!Number.isInteger(vat)) throw new Error("Hyresmomsen är inte hel");
    const total = net + vat;
    const number = this.nextDoc("HY");
    this.rent = { number, amount: total };
    const expense = this.options.region === "se" ? "5010" : "6000";
    const lines: JournalLine[] = [{ side: "debet", account: expense, amount: net }];
    if (vat > 0 && this.options.vatInput) lines.push({ side: "debet", account: this.options.vatInput, amount: vat });
    lines.push({ side: "kredit", account: this.options.apAccount, amount: total });
    const month = MONTHS[Number(date.slice(5, 7)) - 1];
    const due = `${date.slice(0, 8)}10`;
    this.entry({
      date,
      title: { sv: `Hyresfaktura ${month.sv}`, en: `Rent invoice ${month.en}` },
      explanation:
        this.options.region === "se"
          ? bi(
              `Hyran är ${both(net, "SEK").sv} plus moms ${both(vat, "SEK").sv}. Hyresvärden har frivillig skattskyldighet för uthyrningen, därför är hyran momspliktig med 25 procent. Många lokaler faktureras utan moms. ${expense} debiteras med nettot, 2641 med momsen och ${this.options.apAccount} krediteras med ${both(total, "SEK").sv}. Fakturan bokförs när den tas emot.`,
              `Rent is ${both(net, "SEK").en} plus VAT ${both(vat, "SEK").en}. The landlord has opted to charge VAT on the lease, so this rent is taxable at 25 percent. Many premises are invoiced without VAT. Debit ${expense} with the net, 2641 with the VAT and credit ${this.options.apAccount} with ${both(total, "SEK").en}. The invoice is recorded when it is received.`,
            )
          : bi(
              `Hyran är ${both(net, "USD").sv} utan sales tax. I den påhittade delstaten Eastbridge är lokalhyra inte belagd med sales tax. Det skiljer sig mellan delstater. ${expense} debiteras och ${this.options.apAccount} krediteras.`,
              `Rent is ${both(net, "USD").en} with no sales tax. In the fictional state of Eastbridge, commercial rent is not subject to sales tax. Real states differ. Debit ${expense} and credit ${this.options.apAccount}.`,
            ),
      role: "purchase",
      lines,
      kind: "invoice-in",
      from: landlord,
      to: this.options.company,
      number,
      due,
      rows: [{ text: { sv: `Lokalhyra ${month.sv} ${this.options.year}`, en: `Rent ${month.en} ${this.options.year}` }, net, rate: rate || null, tax: vat }],
      net,
      tax: vat,
      total,
    });
  }

  payRent(date: string) {
    if (!this.rent) throw new Error("Ingen hyra att betala");
    const { number, amount } = this.rent;
    this.rent = null;
    const m = both(amount, this.options.currency);
    this.entry({
      date,
      title: bi("Betalar hyran", "Rent payment"),
      explanation: bi(
        `Skulden på ${this.options.apAccount} minskar i debet och banken minskar i kredit, ${m.sv}. Ingen ny moms bokförs vid betalningen.`,
        `The liability on ${this.options.apAccount} is debited and the bank is credited, ${m.en}. No new tax is recorded when the invoice is paid.`,
      ),
      role: "payment",
      lines: [
        { side: "debet", account: this.options.apAccount, amount },
        { side: "kredit", account: this.options.cashAccount, amount },
      ],
      kind: "bank",
      docTitle: bi("Utbetalning hyra", "Rent payment"),
      rows: [{ text: bi(`Hyresfaktura ${number}`, `Rent invoice ${number}`), net: amount, rate: null, tax: 0 }],
      total: amount,
    });
  }

  cardSales(
    date: string,
    parts: { text: Bi; net: number; rate: number; income: string; vat: string }[],
  ) {
    let net = 0;
    let tax = 0;
    const rows: DocRow[] = [];
    const lines: JournalLine[] = [];
    for (const part of parts) {
      const rowTax = (part.net * part.rate) / 100;
      if (!Number.isInteger(rowTax)) throw new Error(`Kortmoms ${part.net} ${part.rate}`);
      net += part.net;
      tax += rowTax;
      rows.push({ text: part.text, net: part.net, rate: part.rate, tax: rowTax });
      lines.push({ side: "kredit", account: part.income, amount: part.net });
      lines.push({ side: "kredit", account: part.vat, amount: rowTax });
    }
    const total = net + tax;
    lines.unshift({ side: "debet", account: this.options.cashAccount, amount: total });
    const month = MONTHS[Number(date.slice(5, 7)) - 1];
    this.entry({
      date,
      title: { sv: `Kortförsäljning ${month.sv}`, en: `Card sales ${month.en}` },
      explanation:
        this.options.region === "se"
          ? bi(
              `Sammanställningen är betald med kort och sätts i exemplet in på ${this.options.cashAccount} samma dag, utan ett kortavräkningskonto. Det är en förenkling. Nettobeloppen krediteras intäktskontona och momsen krediteras 2611, 2621 eller 2631 beroende på sats. Caféförsäljningen är en restaurangtjänst, 12 procent. Böckerna är 6 procent. Varorna är 25 procent.`,
              `The summary was paid by card and, in this example, is deposited to ${this.options.cashAccount} the same day, with no card-clearing account. That is a simplification. The net amounts are credited to the revenue accounts and the VAT is credited to 2611, 2621 or 2631 depending on the rate. Café sales are a restaurant service at 12 percent. Books are 6 percent. Goods are 25 percent.`,
            )
          : bi(
              `Kortförsäljningen sätts in på banken samma dag. Sales tax är inte en intäkt. Priset krediteras 4000 och skatten, ${parts[0]?.rate ?? 0} procent i det här exemplet, krediteras ${this.options.salesTax}. Satsen är påhittad för Eastbridge, inte en riktig delstatsskatt.`,
              `Card sales are deposited to the bank the same day. Sales tax is not revenue. The price is credited to 4000 and the tax, ${parts[0]?.rate ?? 0} percent in this example, is credited to ${this.options.salesTax}. The rate is invented for Eastbridge, not a real state tax.`,
            ),
      role: "sale",
      lines,
      kind: "receipt",
      from: this.options.company,
      docTitle: { sv: `Kortterminal ${month.sv}`, en: `Card terminal ${month.en}` },
      rows,
      net,
      tax,
      total,
      footer: bi("Månadens kortköp i en gemensam verifikation.", "The month's card sales in one voucher."),
    });
  }

  purchase(args: {
    date: string;
    due: string;
    supplier: Party;
    expense: string;
    rows: { text: Bi; net: number; rate: number | null }[];
    title: Bi;
    explanation: Bi;
  }) {
    let net = 0;
    let tax = 0;
    const rows: DocRow[] = args.rows.map((item) => {
      const itemTax = item.rate === null ? 0 : (item.net * item.rate) / 100;
      if (!Number.isInteger(itemTax)) throw new Error(`Inköpsmoms ${item.net}`);
      net += item.net;
      tax += itemTax;
      return { ...item, tax: itemTax };
    });
    const total = net + tax;
    const lines: JournalLine[] = [{ side: "debet", account: args.expense, amount: net }];
    if (tax > 0) {
      if (!this.options.vatInput) throw new Error("Ingående moms saknar konto");
      lines.push({ side: "debet", account: this.options.vatInput, amount: tax });
    }
    lines.push({ side: "kredit", account: this.options.apAccount, amount: total });
    const number = this.nextDoc(args.supplier.name.slice(0, 2).toUpperCase());
    this.purchases.push({ number, name: args.supplier.name, total, due: args.due, text: args.title });
    this.entry({
      date: args.date,
      title: args.title,
      explanation: args.explanation,
      role: "purchase",
      lines,
      kind: "invoice-in",
      from: args.supplier,
      to: this.options.company,
      number,
      due: args.due,
      rows,
      net,
      tax,
      total,
    });
  }

  payDuePurchases(date: string) {
    const due = this.purchases.filter((item) => item.due === date);
    if (due.length === 0) return;
    const total = due.reduce((sum, item) => sum + item.total, 0);
    this.purchases = this.purchases.filter((item) => item.due !== date);
    const m = both(total, this.options.currency);
    this.entry({
      date,
      title: bi("Betalar leverantörsfakturor", "Supplier payments"),
      explanation: bi(
        `Fakturorna är redan bokförda. Betalningen debiterar ${this.options.apAccount} och krediterar banken med ${m.sv}. Momsen eller sales tax rörs inte igen.`,
        `The invoices are already recorded. The payment debits ${this.options.apAccount} and credits the bank with ${m.en}. VAT or sales tax is not recorded again.`,
      ),
      role: "payment",
      lines: [
        { side: "debet", account: this.options.apAccount, amount: total },
        { side: "kredit", account: this.options.cashAccount, amount: total },
      ],
      kind: "bank",
      docTitle: bi("Utbetalningar", "Payments"),
      rows: due.map((item) => ({
        text: { sv: `${item.number} ${item.name}`, en: `${item.number} ${item.name}` },
        net: item.total,
        rate: null,
        tax: 0,
      })),
      total,
    });
  }

  swedishPayroll(date: string, gross: number, preliminary: number) {
    const employer = (gross * 3142) / 10000;
    if (!Number.isInteger(employer)) throw new Error(`Arbetsgivaravgift inte hel för ${gross}`);
    const netPay = gross - preliminary;
    if (netPay <= 0) throw new Error("Nettolön");
    if (this.pendingSe) throw new Error("Förra löneskatten är inte betald");
    this.pendingSe = { preliminary, employer };
    const month = MONTHS[Number(date.slice(5, 7)) - 1];
    this.entry({
      date,
      title: { sv: `Lön ${month.sv}`, en: `Payroll ${month.en}` },
      explanation: bi(
        `Bruttolönen ${both(gross, "SEK").sv} debiteras 7010. Preliminärskatten ${both(preliminary, "SEK").sv} är ett förenklat belopp, inte en skattetabell, och krediteras 2710. Nettot ${both(netPay, "SEK").sv} betalas från 1930. Arbetsgivaravgiften är 31,42 procent av bruttolönen, ${both(employer, "SEK").sv}. Den debiteras 7510 och krediteras 2731. Maja Holm är född 1990 i exemplet, så den allmänna satsen används.`,
        `Gross pay ${both(gross, "SEK").en} is debited to 7010. Preliminary tax ${both(preliminary, "SEK").en} is a simplified amount, not a tax table, and is credited to 2710. Net pay ${both(netPay, "SEK").en} is paid from 1930. The employer contribution is 31.42 percent of gross pay, ${both(employer, "SEK").en}. Debit 7510 and credit 2731. In this example Maja Holm was born in 1990, so the general rate applies.`,
      ),
      role: "payroll",
      lines: [
        { side: "debet", account: "7010", amount: gross },
        { side: "kredit", account: "2710", amount: preliminary },
        { side: "kredit", account: "1930", amount: netPay },
        { side: "debet", account: "7510", amount: employer },
        { side: "kredit", account: "2731", amount: employer },
      ],
      kind: "payslip",
      docTitle: { sv: `Lönespecifikation ${month.sv}`, en: `Payslip ${month.en}` },
      facts: [
        { label: bi("Anställd", "Employee"), value: bi("Maja Holm", "Maja Holm") },
        { label: bi("Bruttolön", "Gross pay"), value: both(gross, "SEK") },
        { label: bi("Preliminärskatt, förenklad", "Preliminary tax, simplified"), value: both(preliminary, "SEK") },
        { label: bi("Nettolön", "Net pay"), value: both(netPay, "SEK") },
        { label: bi("Arbetsgivaravgift 31,42 %", "Employer contribution 31.42%"), value: both(employer, "SEK") },
      ],
      total: gross + employer,
      audit: { kind: "payroll-se", gross, preliminary, employer },
    });
  }

  americanPayroll(date: string, gross: number) {
    const fit = (gross * 12) / 100;
    const ss = (gross * 62) / 1000;
    const med = (gross * 145) / 10000;
    if (![fit, ss, med].every(Number.isInteger)) throw new Error("US payroll not integer");
    const employeeFica = ss + med;
    const netPay = gross - fit - employeeFica;
    const futaRoom = Math.max(0, 7000 - this.ytdWages);
    const sutaRoom = Math.max(0, 12000 - this.ytdWages);
    const futaWages = Math.min(gross, futaRoom);
    const sutaWages = Math.min(gross, sutaRoom);
    const futa = (futaWages * 6) / 1000;
    const suta = (sutaWages * 2) / 100;
    if (!Number.isInteger(futa) || !Number.isInteger(suta)) throw new Error("FUTA/SUTA");
    this.ytdWages += gross;
    const employerFica = employeeFica;
    const unemployment = futa + suta;
    if (this.pendingUs) throw new Error("Prior US payroll tax unpaid");
    this.pendingUs = { fit, fica: employeeFica + employerFica, unemployment };
    const lines: JournalLine[] = [
      { side: "debet", account: "6200", amount: gross },
      { side: "kredit", account: "2210", amount: fit },
      { side: "kredit", account: "2220", amount: employeeFica },
      { side: "kredit", account: "1000", amount: netPay },
      { side: "debet", account: "6210", amount: employerFica + unemployment },
      { side: "kredit", account: "2220", amount: employerFica },
    ];
    if (unemployment > 0) lines.push({ side: "kredit", account: "2230", amount: unemployment });
    const month = MONTHS[Number(date.slice(5, 7)) - 1];
    this.entry({
      date,
      title: { sv: `Lön ${month.sv}`, en: `Payroll ${month.en}` },
      explanation: bi(
        `Bruttolönen ${both(gross, "USD").sv} debiteras 6200. Innehållen federal skatt är förenklade 12 procent, ${both(fit, "USD").sv}, inte tabellen i IRS Publication 15, och krediteras 2210. Socialförsäkring 6,2 procent (${both(ss, "USD").sv}) och Medicare 1,45 procent (${both(med, "USD").sv}) krediteras 2220 tillsammans med arbetsgivarens lika stora del. Nettot ${both(netPay, "USD").sv} betalas från banken. Arbetsgivarens FICA är ${both(employerFica, "USD").sv}. FUTA är 0,6 procent på årets första 7 000 USD efter full delstatskredit, här ${both(futa, "USD").sv}. Exempel-SUTA är 2 procent på årets första 12 000 USD, här ${both(suta, "USD").sv}. Båda krediteras 2230 när de inte är noll. Lönebasen för socialförsäkring 2025 är 176 100 USD. Den här lönen når den inte, och inte heller gränsen för Additional Medicare Tax.`,
        `Gross pay ${both(gross, "USD").en} is debited to 6200. Federal income tax withheld is a simplified 12 percent, ${both(fit, "USD").en}, not the IRS Publication 15 tables, and is credited to 2210. Social Security at 6.2 percent (${both(ss, "USD").en}) and Medicare at 1.45 percent (${both(med, "USD").en}) are credited to 2220, together with the employer's matching share. Net pay ${both(netPay, "USD").en} is paid from the bank. Employer FICA is ${both(employerFica, "USD").en}. FUTA is 0.6 percent on the first 7,000 USD of the year after the full state credit, here ${both(futa, "USD").en}. Example SUTA is 2 percent on the first 12,000 USD of the year, here ${both(suta, "USD").en}. Both are credited to 2230 when they are not zero. The 2025 Social Security wage base is 176,100 USD. This salary stays under it, and under the Additional Medicare Tax threshold.`,
      ),
      role: "payroll",
      lines,
      kind: "payslip",
      docTitle: { sv: `Lönespecifikation ${month.sv}`, en: `Payslip ${month.en}` },
      facts: [
        { label: bi("Anställd", "Employee"), value: bi("Noah Hale", "Noah Hale") },
        { label: bi("Bruttolön", "Gross pay"), value: both(gross, "USD") },
        { label: bi("Federal skatt, exempel 12 %", "Federal withholding, example 12%"), value: both(fit, "USD") },
        { label: bi("Socialförsäkring 6,2 %", "Social Security 6.2%"), value: both(ss, "USD") },
        { label: bi("Medicare 1,45 %", "Medicare 1.45%"), value: both(med, "USD") },
        { label: bi("Nettolön", "Net pay"), value: both(netPay, "USD") },
        { label: bi("Arbetsgivarens FICA", "Employer FICA"), value: both(employerFica, "USD") },
        { label: bi("FUTA 0,6 %", "FUTA 0.6%"), value: both(futa, "USD") },
        { label: bi("SUTA, exempel 2 %", "SUTA, example 2%"), value: both(suta, "USD") },
      ],
      total: gross + employerFica + unemployment,
      audit: { kind: "payroll-us", gross, fit, employeeFica, employerFica, futa, suta },
    });
  }

  loan(date: string, principal: number, interest: number, loanAccount: string, interestAccount: string, openingPrincipal: number) {
    const monthIndex = Number(date.slice(5, 7)) - 1;
    const paidBefore = principal * monthIndex;
    const remainingBefore = openingPrincipal - paidBefore;
    const remainingAfter = remainingBefore - principal;
    const total = principal + interest;
    const month = MONTHS[monthIndex];
    this.entry({
      date,
      title: { sv: `Lån ${month.sv}`, en: `Loan ${month.en}` },
      explanation: bi(
        `Amorteringen ${both(principal, this.options.currency).sv} debiterar ${loanAccount} och minskar skulden. Räntan ${both(interest, this.options.currency).sv} debiterar ${interestAccount}. Banken krediteras med ${both(total, this.options.currency).sv}. Räntan är samma belopp varje månad, 6 procent av den ingående skulden på ett år. På ett riktigt lån sjunker räntan när skulden amorteras. Det är förenklat här.`,
        `The principal payment ${both(principal, this.options.currency).en} debits ${loanAccount} and reduces the liability. Interest ${both(interest, this.options.currency).en} debits ${interestAccount}. The bank is credited with ${both(total, this.options.currency).en}. Interest is the same amount every month, 6 percent of the opening principal for a year. On a real loan the interest falls as the principal is repaid. That is simplified here.`,
      ),
      role: "loan",
      lines: [
        { side: "debet", account: loanAccount, amount: principal },
        { side: "debet", account: interestAccount, amount: interest },
        { side: "kredit", account: this.options.cashAccount, amount: total },
      ],
      kind: "loan",
      docTitle: bi("Låneavi", "Loan notice"),
      facts: [
        { label: bi("Skuld före betalning", "Balance before payment"), value: both(remainingBefore, this.options.currency) },
        { label: bi("Ränta", "Interest"), value: both(interest, this.options.currency) },
        { label: bi("Amortering", "Principal"), value: both(principal, this.options.currency) },
        { label: bi("Att betala", "Amount due"), value: both(total, this.options.currency) },
        { label: bi("Skuld efter betalning", "Balance after payment"), value: both(remainingAfter, this.options.currency) },
      ],
      total,
    });
  }

  creditSale(args: {
    date: string;
    due: string;
    customer: Party;
    holdId: string;
    rows: { text: Bi; net: number; rate: number; income: string; vat: string; qty?: number; unit?: number }[];
  }) {
    let net = 0;
    let tax = 0;
    const docRows: DocRow[] = [];
    const lines: JournalLine[] = [];
    let vatAccount = "";
    for (const item of args.rows) {
      const itemTax = (item.net * item.rate) / 100;
      if (!Number.isInteger(itemTax)) throw new Error("Fakturamoms");
      if (item.qty !== undefined && item.unit !== undefined && item.qty * item.unit !== item.net) {
        throw new Error(`Antal gånger à-pris är inte netto på ${item.text.sv}`);
      }
      net += item.net;
      tax += itemTax;
      vatAccount = item.vat;
      docRows.push({ text: item.text, net: item.net, rate: item.rate, tax: itemTax, qty: item.qty, unit: item.unit });
    }
    const total = net + tax;
    lines.push({ side: "debet", account: this.options.arAccount, amount: total });
    for (const item of args.rows) {
      const itemTax = (item.net * item.rate) / 100;
      lines.push({ side: "kredit", account: item.income, amount: item.net });
      lines.push({ side: "kredit", account: item.vat, amount: itemTax });
    }
    const number = this.nextDoc("F");
    this.held.set(args.holdId, { id: args.holdId, number, total, net, tax, vatAccount, customer: args.customer.name });
    const m = both(total, this.options.currency);
    this.entry({
      date: args.date,
      due: args.due,
      title: bi(`Faktura till ${args.customer.name}`, `Invoice to ${args.customer.name}`),
      explanation:
        this.options.region === "se"
          ? bi(
              `Försäljning på kredit bokförs när fakturan ställs ut, faktureringsmetoden. ${this.options.arAccount} debiteras med ${m.sv}. Intäkten är nettot och utgående moms krediteras det momskonto som hör till satsen. Betalningen är en senare verifikation.`,
              `A credit sale is recorded when the invoice is issued, the invoice method (faktureringsmetoden). Debit ${this.options.arAccount} with ${m.en}. Revenue is the net and output VAT is credited to the VAT account for that rate. The receipt is a later voucher.`,
            )
          : bi(
              `Försäljningen bokförs när fakturan ställs ut. ${this.options.arAccount} debiteras med pris plus sales tax, ${m.sv}. Intäkten är bara priset. Sales tax krediteras ${vatAccount} och är en skuld, inte en intäkt.`,
              `The sale is recorded when the invoice is issued. Debit ${this.options.arAccount} with the price plus sales tax, ${m.en}. Revenue is only the price. Sales tax is credited to ${vatAccount} and is a liability, not revenue.`,
            ),
      role: "sale",
      lines,
      kind: "invoice-out",
      from: this.options.company,
      to: args.customer,
      number,
      rows: docRows,
      net,
      tax,
      total,
      footer:
        this.options.region === "se"
          ? bi("Bankgiro 590-1842. Påhittat.", "Bankgiro 590-1842. Fictional.")
          : bi("Betalas till Harbor Bank, konto 0001234567. Påhittat.", "Payable to Harbor Bank, account 0001234567. Fictional."),
    });
  }

  collectHeld(date: string, holdId: string) {
    const held = this.held.get(holdId);
    if (!held) throw new Error(`Saknar faktura ${holdId}`);
    this.held.delete(holdId);
    const m = both(held.total, this.options.currency);
    this.entry({
      date,
      title: bi(`Inbetalning ${held.customer}`, `Receipt ${held.customer}`),
      explanation: bi(
        `Kunden betalar ${m.sv}. Banken debiteras och ${this.options.arAccount} krediteras. Intäkten är redan bokförd.`,
        `The customer pays ${m.en}. Debit the bank and credit ${this.options.arAccount}. The revenue is already recorded.`,
      ),
      role: "payment",
      lines: [
        { side: "debet", account: this.options.cashAccount, amount: held.total },
        { side: "kredit", account: this.options.arAccount, amount: held.total },
      ],
      kind: "bank",
      docTitle: bi("Inbetalning", "Customer receipt"),
      rows: [{ text: bi(`${held.number} ${held.customer}`, `${held.number} ${held.customer}`), net: held.total, rate: null, tax: 0 }],
      total: held.total,
    });
  }

  writeOff(date: string, holdId: string, expense: string) {
    const held = this.held.get(holdId);
    if (!held) throw new Error(`Saknar förlustfaktura ${holdId}`);
    this.held.delete(holdId);
    this.entry({
      date,
      title: bi(`Kundförlust ${held.customer}`, `Bad debt ${held.customer}`),
      explanation:
        this.options.region === "se"
          ? bi(
              `Förlusten är konstaterad. ${expense} debiteras med nettot ${both(held.net, "SEK").sv}, utgående moms minskas genom debet på ${held.vatAccount} med ${both(held.tax, "SEK").sv}, och ${this.options.arAccount} krediteras med ${both(held.total, "SEK").sv}. Ingen befarad förlust bokfördes tidigare. Momsen justeras i den period förlusten konstateras. Hur rutorna i momsdeklarationen fylls i följer Skatteverkets anvisning. Intäkten från fakturan ligger kvar. Förlusten är kostnaden.`,
              `The loss is confirmed. Debit ${expense} with the net ${both(held.net, "SEK").en}, reduce output VAT by debiting ${held.vatAccount} with ${both(held.tax, "SEK").en}, and credit ${this.options.arAccount} with ${both(held.total, "SEK").en}. No allowance was recorded earlier. The VAT is adjusted in the period the loss is confirmed. The VAT return boxes follow the Swedish Tax Agency's instructions. The original revenue stays. The loss is the expense.`,
            )
          : bi(
              `Fordran skrivs bort när förlusten är känd. ${expense} debiteras med priset ${both(held.net, "USD").sv}. Sales tax ${both(held.tax, "USD").sv} debiteras på ${held.vatAccount} och minskar skulden, eftersom skatten i exemplet ännu inte är betald för den perioden. ${this.options.arAccount} krediteras med ${both(held.total, "USD").sv}. Delstater hanterar sales tax på kundförluster olika. US GAAP använder normalt en reservering för osäkra fordringar, inte direkt nedskrivning. Här används direkt nedskrivning så att händelsen syns när den blir känd.`,
              `The receivable is written off when the loss is known. Debit ${expense} with the price ${both(held.net, "USD").en}. Sales tax ${both(held.tax, "USD").en} is debited to ${held.vatAccount} and reduces the liability, because in this example that tax has not yet been remitted. Credit ${this.options.arAccount} with ${both(held.total, "USD").en}. States treat sales tax on bad debts differently. US GAAP normally uses an allowance for doubtful accounts, not a direct write-off. The direct write-off is used here so the event is visible when it becomes known.`,
            ),
      role: "bad-debt",
      lines: [
        { side: "debet", account: expense, amount: held.net },
        { side: "debet", account: held.vatAccount, amount: held.tax },
        { side: "kredit", account: this.options.arAccount, amount: held.total },
      ],
      kind: "memo",
      docTitle: bi("Konstaterad kundförlust", "Confirmed bad debt"),
      facts: [
        { label: bi("Kund", "Customer"), value: { sv: held.customer, en: held.customer } },
        { label: bi("Faktura", "Invoice"), value: { sv: held.number, en: held.number } },
        { label: bi("Netto", "Net"), value: both(held.net, this.options.currency) },
        { label: bi("Skatt", "Tax"), value: both(held.tax, this.options.currency) },
        { label: bi("Fordran", "Receivable"), value: both(held.total, this.options.currency) },
      ],
      total: held.total,
    });
  }

  cashSale(date: string, parts: { text: Bi; net: number; rate: number; income: string; vat: string }[], pocket: string) {
    let net = 0;
    let tax = 0;
    const rows: DocRow[] = [];
    const lines: JournalLine[] = [];
    for (const part of parts) {
      const rowTax = (part.net * part.rate) / 100;
      if (!Number.isInteger(rowTax)) throw new Error("Kassamoms");
      net += part.net;
      tax += rowTax;
      rows.push({ text: part.text, net: part.net, rate: part.rate, tax: rowTax });
      lines.push({ side: "kredit", account: part.income, amount: part.net });
      lines.push({ side: "kredit", account: part.vat, amount: rowTax });
    }
    const total = net + tax;
    lines.unshift({ side: "debet", account: pocket, amount: total });
    this.entry({
      date,
      title: bi("Kontantförsäljning", "Cash sale"),
      explanation: bi(
        `Dagens kassa ${both(total, this.options.currency).sv} debiteras ${pocket}. Intäkt och skatt bokförs som vid kortförsäljningen. Pengarna ligger i kassan tills de sätts in.`,
        `Today's cash ${both(total, this.options.currency).en} is debited to ${pocket}. Revenue and tax are recorded as for card sales. The money stays in the till until it is deposited.`,
      ),
      role: "sale",
      lines,
      kind: "receipt",
      from: this.options.company,
      docTitle: bi("Kassakvitto, dagsavslut", "Till receipt, end of day"),
      rows,
      net,
      tax,
      total,
    });
  }

  deposit(date: string, amount: number, pocket: string) {
    this.entry({
      date,
      title: bi("Insättning av kassa", "Cash deposit"),
      explanation: bi(
        `Kassan sätts in på banken. ${this.options.cashAccount} debiteras och ${pocket} krediteras med ${both(amount, this.options.currency).sv}. Ingen intäkt den här gången.`,
        `The till is deposited at the bank. Debit ${this.options.cashAccount} and credit ${pocket} with ${both(amount, this.options.currency).en}. No revenue on this voucher.`,
      ),
      role: "payment",
      lines: [
        { side: "debet", account: this.options.cashAccount, amount },
        { side: "kredit", account: pocket, amount },
      ],
      kind: "bank",
      docTitle: bi("Insättning", "Deposit"),
      rows: [{ text: bi("Dagens kassa", "The day's cash"), net: amount, rate: null, tax: 0 }],
      total: amount,
    });
  }

  paidExpense(args: {
    date: string;
    title: Bi;
    explanation: Bi;
    role: SimRole;
    rows: DocRow[];
    lines: JournalLine[];
    kind?: DocKind;
    from?: Party;
    facts?: SimDocument["facts"];
  }) {
    const net = args.rows.reduce((sum, item) => sum + item.net, 0);
    const tax = args.rows.reduce((sum, item) => sum + item.tax, 0);
    this.entry({
      date: args.date,
      title: args.title,
      explanation: args.explanation,
      role: args.role,
      lines: args.lines,
      kind: args.kind ?? "receipt",
      from: args.from,
      to: this.options.company,
      rows: args.rows,
      facts: args.facts,
      net,
      tax,
      total: net + tax,
    });
  }

  swedishVatSettle(date: string) {
    const outputs = [
      { account: "2611", rate: "25" },
      { account: "2621", rate: "12" },
      { account: "2631", rate: "6" },
    ];
    const input = this.need(this.options.vatInput, "ingående moms");
    const settle = this.need(this.options.vatSettle, "2650");
    const lines: JournalLine[] = [];
    let output = 0;
    let inputAmount = 0;
    const facts: SimDocument["facts"] = [];
    for (const item of outputs) {
      const credit = -this.net(item.account);
      if (credit < 0) throw new Error(`${item.account} har debetsaldo vid momsavstämning`);
      if (credit === 0) continue;
      output += credit;
      lines.push({ side: "debet", account: item.account, amount: credit });
      facts.push({ label: bi(`Utgående moms ${item.rate} %`, `Output VAT ${item.rate}%`), value: both(credit, "SEK") });
    }
    const inputNet = this.net(input);
    if (inputNet < 0) throw new Error("Ingående moms har kreditsaldo");
    if (inputNet > 0) {
      inputAmount = inputNet;
      lines.push({ side: "kredit", account: input, amount: inputNet });
      facts.push({ label: bi("Ingående moms", "Input VAT"), value: both(inputNet, "SEK") });
    }
    const payable = output - inputAmount;
    if (payable === 0) throw new Error("Momsen är noll");
    if (payable > 0) lines.push({ side: "kredit", account: settle, amount: payable });
    else lines.push({ side: "debet", account: settle, amount: -payable });
    facts.push({ label: bi("Att betala", "Payable"), value: both(payable, "SEK") });
    const quarter = Math.ceil(Number(date.slice(5, 7)) / 3);
    this.entry({
      date,
      title: bi(`Momsavstämning kvartal ${quarter}`, `VAT reconciliation quarter ${quarter}`),
      explanation: bi(
        `Utgående moms på 2611, 2621 och 2631 och ingående moms på 2641 förs till ${settle}. Kvar på ${settle} är ${both(payable, "SEK").sv} att betala. Betalningen är ett senare steg och går via skattekontot. Stäm kontona mot deklarationen innan de nollställs. Hur ofta momsen deklareras beror på omsättningen. Kvartal är valt för det här exemplet.`,
        `Output VAT on 2611, 2621 and 2631 and input VAT on 2641 are transferred to ${settle}. ${settle} then shows ${both(payable, "SEK").en} to pay. The payment is a later step and goes through the tax account. Reconcile the accounts to the return before clearing them. How often VAT is filed depends on turnover. Quarterly is the choice in this example.`,
      ),
      role: "vat",
      lines,
      kind: "tax",
      docTitle: bi("Momsunderlag", "VAT working paper"),
      facts,
      total: payable > 0 ? payable : -payable,
    });
  }

  paySwedishVat(date: string) {
    const settle = this.need(this.options.vatSettle, "2650");
    const clearing = this.need(this.options.taxClearing, "1630");
    const due = -this.net(settle);
    if (due <= 0) throw new Error("Ingen moms att betala");
    const m = both(due, "SEK");
    this.entry({
      date,
      title: bi("Betalar moms", "VAT payment"),
      explanation: bi(
        `${settle} debiteras med ${m.sv}. Beloppet förs till skattekontot ${clearing} och betalas samma dag från 1930. ${clearing} debiteras och krediteras med samma belopp. Omföringen till ${settle} är redan gjord.`,
        `Debit ${settle} with ${m.en}. The amount is moved to the tax account ${clearing} and paid the same day from 1930. ${clearing} is debited and credited with the same amount. The transfer onto ${settle} is already done.`,
      ),
      role: "vat",
      lines: [
        { side: "debet", account: settle, amount: due },
        { side: "kredit", account: clearing, amount: due },
        { side: "debet", account: clearing, amount: due },
        { side: "kredit", account: this.options.cashAccount, amount: due },
      ],
      kind: "tax",
      docTitle: bi("Momsbetalning", "VAT payment"),
      facts: [{ label: bi("Moms att betala", "VAT payable"), value: m }],
      total: due,
    });
  }

  paySalesTax(date: string) {
    const account = this.need(this.options.salesTax, "sales tax");
    const due = -this.net(account);
    if (due <= 0) throw new Error("No sales tax to remit");
    const quarter = Math.ceil((Number(date.slice(5, 7)) - 1) / 3);
    const m = both(due, "USD");
    this.entry({
      date,
      title: bi(`Sales tax kvartal ${quarter}`, `Sales tax quarter ${quarter}`),
      explanation: bi(
        `Innestående sales tax ${m.sv} betalas till den påhittade skattemyndigheten i Eastbridge. ${account} debiteras och banken krediteras. Skatten bokfördes redan vid försäljningen och är inte en kostnad. Satsen 8 procent och myndigheten är exempel, inte en riktig delstat.`,
        `Sales tax on hand ${m.en} is remitted to the fictional Eastbridge revenue department. Debit ${account} and credit the bank. The tax was recorded when the sale was made and it is not an expense. The 8 percent rate and the agency are examples, not a real state.`,
      ),
      role: "vat",
      lines: [
        { side: "debet", account, amount: due },
        { side: "kredit", account: this.options.cashAccount, amount: due },
      ],
      kind: "tax",
      docTitle: bi("Sales tax-betalning", "Sales tax remittance"),
      facts: [
        { label: bi("Period", "Period"), value: bi(`Kvartal ${quarter}`, `Quarter ${quarter}`) },
        { label: bi("Att betala", "Amount remitted"), value: m },
      ],
      total: due,
    });
  }

  depreciation(date: string, amount: number, expense: string, contra: string, explanation: Bi, facts: SimDocument["facts"]) {
    this.entry({
      date,
      title: bi("Avskrivning", "Depreciation"),
      explanation,
      role: "depreciation",
      lines: [
        { side: "debet", account: expense, amount },
        { side: "kredit", account: contra, amount },
      ],
      kind: "memo",
      docTitle: bi("Avskrivningsunderlag", "Depreciation working paper"),
      facts,
      rows: [{ text: bi("Årets avskrivning", "Depreciation for the year"), net: amount, rate: null, tax: 0 }],
      total: amount,
      audit: { kind: "depreciation", amount },
    });
  }

  accrue(date: string, amount: number, expense: string, liability: string, title: Bi, explanation: Bi, memo: Bi) {
    this.entry({
      date,
      title,
      explanation,
      role: "accrual",
      lines: [
        { side: "debet", account: expense, amount },
        { side: "kredit", account: liability, amount },
      ],
      kind: "memo",
      docTitle: title,
      rows: [{ text: memo, net: amount, rate: null, tax: 0 }],
      total: amount,
    });
  }

  inventory(date: string, narration: (info: { opening: number; closing: number; diff: number }) => { title: Bi; explanation: Bi }) {
    const opening = this.net(this.options.inventory.asset);
    const before = this.profit(false);
    const closing = snapInventory(opening, before, this.options.inventory.modulus);
    const diff = closing - opening;
    if (diff === 0) throw new Error("Lagerförändringen är noll");
    const lines: JournalLine[] =
      diff > 0
        ? [
            { side: "debet", account: this.options.inventory.asset, amount: diff },
            { side: "kredit", account: this.options.inventory.change, amount: diff },
          ]
        : [
            { side: "debet", account: this.options.inventory.change, amount: -diff },
            { side: "kredit", account: this.options.inventory.asset, amount: -diff },
          ];
    const text = narration({ opening, closing, diff });
    this.entry({
      date,
      title: text.title,
      explanation: text.explanation,
      role: "inventory",
      lines,
      kind: "memo",
      docTitle: bi("Inventering", "Inventory count"),
      facts: [
        { label: bi("Ingående lager", "Opening inventory"), value: both(opening, this.options.currency) },
        { label: bi("Räknat lager, anskaffningsvärde", "Counted inventory, at cost"), value: both(closing, this.options.currency) },
        { label: bi("Förändring", "Change"), value: both(diff, this.options.currency) },
      ],
      total: Math.abs(diff),
      audit: { kind: "inventory", opening, closing },
    });
  }

  incomeTax(date: string, narration: (info: { profitBeforeTax: number; tax: number }) => { title: Bi; explanation: Bi }) {
    const profitBeforeTax = this.profit(false);
    const tax = this.options.incomeTax.of(profitBeforeTax);
    if (!Number.isInteger(tax) || tax <= 0) throw new Error(`Skatt ${tax} på ${profitBeforeTax}`);
    const text = narration({ profitBeforeTax, tax });
    this.entry({
      date,
      title: text.title,
      explanation: text.explanation,
      role: "tax",
      lines: [
        { side: "debet", account: this.options.incomeTax.expense, amount: tax },
        { side: "kredit", account: this.options.incomeTax.liability, amount: tax },
      ],
      kind: "tax",
      docTitle: bi("Skatteberäkning", "Tax calculation"),
      facts: [
        { label: bi("Resultat före skatt", "Profit before tax"), value: both(profitBeforeTax, this.options.currency) },
        { label: bi("Skatt", "Tax"), value: both(tax, this.options.currency) },
      ],
      total: tax,
      audit: { kind: "tax", profitBeforeTax, tax },
    });
  }

  close(date: string, narration: (info: { profit: number }) => { title: Bi; explanation: Bi }) {
    const lines: JournalLine[] = [];
    const facts: SimDocument["facts"] = [];
    let result = 0;
    const ordered = [...this.options.accounts].sort((a, b) => a.id.localeCompare(b.id));
    for (const account of ordered) {
      if (account.report !== "income" && account.report !== "expense") continue;
      const net = this.net(account.id);
      if (net === 0) continue;
      const naturalCredit = net < 0;
      facts.push({
        label: this.accountBi(account.id),
        value: naturalCredit
          ? bi(`kreditsaldo ${both(-net, this.options.currency).sv}`, `credit balance ${both(-net, this.options.currency).en}`)
          : bi(`debetsaldo ${both(net, this.options.currency).sv}`, `debit balance ${both(net, this.options.currency).en}`),
      });
      if (net > 0) lines.push({ side: "kredit", account: account.id, amount: net });
      else lines.push({ side: "debet", account: account.id, amount: -net });
      result -= net;
    }
    if (result === 0) throw new Error("Inget resultat att omföra");
    if (result > 0) lines.push({ side: "kredit", account: this.options.resultAccount, amount: result });
    else lines.push({ side: "debet", account: this.options.resultAccount, amount: -result });
    const text = narration({ profit: result });
    this.entry({
      date,
      title: text.title,
      explanation: text.explanation,
      role: "close",
      lines,
      kind: "memo",
      docTitle: bi("Saldon före omföring", "Balances before closing"),
      facts,
      total: Math.abs(result),
      footer: bi(
        "Saldot i listan är sidan före omföringen. Omföringen går åt andra hållet, så att kontot blir noll.",
        "The balance in the list is the side before closing. The closing entry goes the other way, so the account ends at zero.",
      ),
    });
    for (const account of this.options.accounts) {
      if ((account.report === "income" || account.report === "expense") && this.net(account.id) !== 0) {
        throw new Error(`${account.id} kvar efter omföring`);
      }
    }
  }

  private profit(includeTax: boolean): number {
    let profit = 0;
    for (const account of this.options.accounts) {
      if (account.report !== "income" && account.report !== "expense") continue;
      if (!includeTax && account.pnl === "tax") continue;
      profit -= this.net(account.id);
    }
    return profit;
  }

  private entry(args: EntryArgs) {
    if (this.lastDate && args.date < this.lastDate) {
      throw new Error(`Datum ${args.date} före ${this.lastDate} (${args.title.sv})`);
    }
    this.lastDate = args.date;
    const lines = present(args.lines);
    if (lines.length === 0) throw new Error(`Tom verifikation ${args.title.sv}`);
    let debit = 0;
    let credit = 0;
    for (const line of lines) {
      if (!this.byId.has(line.account)) throw new Error(`Okänt konto ${line.account}`);
      if (!Number.isInteger(line.amount) || line.amount <= 0) throw new Error(`Belopp ${line.amount} på ${line.account}`);
      if (line.side === "debet") debit += line.amount;
      else credit += line.amount;
    }
    if (debit !== credit) throw new Error(`${args.title.sv} obalans ${debit}/${credit}`);
    for (const line of lines) {
      const sign = line.side === "debet" ? line.amount : -line.amount;
      this.bal.set(line.account, (this.bal.get(line.account) ?? 0) + sign);
    }
    for (const watched of [this.options.cashAccount, this.options.pocketAccount].filter(Boolean) as string[]) {
      if (this.net(watched) < 0) {
        throw new Error(`${watched} under noll (${this.net(watched)}) vid ${args.date} ${args.title.sv}`);
      }
    }
    this.seq += 1;
    const month = Number(args.date.slice(5, 7));
    const rows = args.rows ?? [];
    const net = args.net ?? rows.reduce((sum, item) => sum + item.net, 0);
    const tax = args.tax ?? rows.reduce((sum, item) => sum + item.tax, 0);
    const total = args.total ?? net + tax;
    const event: SimEvent = {
      id: `${this.options.id}-${String(this.seq).padStart(3, "0")}`,
      voucher: `V${String(this.seq).padStart(3, "0")}`,
      month,
      date: args.date,
      title: args.title,
      explanation: args.explanation,
      role: args.role,
      lines,
      audit: args.audit,
      document: {
        kind: args.kind,
        title: args.docTitle ?? args.title,
        number: args.number ?? this.nextDoc("U"),
        date: args.date,
        due: args.due,
        from: args.from ?? this.options.company,
        to: args.to,
        rows,
        net,
        tax,
        total,
        footer: args.footer,
        facts: args.facts,
      },
    };
    this.events.push(event);
  }

  private nextDoc(prefix: string): string {
    this.docSeq += 1;
    return `${prefix}-${this.options.year}-${String(this.docSeq).padStart(3, "0")}`;
  }

  private need(value: string | undefined, label: string): string {
    if (!value) throw new Error(`Saknar ${label}`);
    return value;
  }

  private named(account: string, side: Bi): Bi {
    const name = this.accountBi(account);
    return { sv: `${name.sv}, ${side.sv}`, en: `${name.en}, ${side.en}` };
  }

  private accountBi(account: string): Bi {
    const found = this.byId.get(account);
    if (!found) throw new Error(account);
    return { sv: `${account} ${found.name.sv}`, en: `${account} ${found.name.en}` };
  }
}

function present(lines: JournalLine[]): JournalLine[] {
  const map = new Map<string, JournalLine>();
  for (const line of lines) {
    const key = `${line.side}|${line.account}`;
    const prev = map.get(key);
    if (prev) prev.amount += line.amount;
    else map.set(key, { ...line });
  }
  return [...map.values()]
    .filter((line) => line.amount > 0)
    .sort((a, b) => (a.side === b.side ? a.account.localeCompare(b.account) : a.side === "debet" ? -1 : 1));
}

export function snapInventory(opening: number, profitBefore: number, modulus: number): number {
  const base = (((opening - profitBefore) % modulus) + modulus) % modulus;
  let best = -1;
  let bestDistance = Infinity;
  for (let closing = base === 0 ? modulus : base; closing < opening * 2.5; closing += modulus) {
    const profit = profitBefore + (closing - opening);
    if (profit <= 0 || closing < opening * 0.45) continue;
    const distance = Math.abs(closing - opening);
    if (distance < bestDistance) {
      bestDistance = distance;
      best = closing;
    }
  }
  if (best < 0) throw new Error(`Hittar inget lager nära ${opening}`);
  return best;
}
