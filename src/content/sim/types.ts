export type Bi = { sv: string; en: string };

export type Side = "debet" | "kredit";

export type JournalLine = {
  side: Side;
  account: string;
  amount: number;
};

export type Currency = "SEK" | "USD";

export type Report = "asset" | "contra" | "liability" | "equity" | "income" | "expense";

export type Pnl = "revenue" | "cogs" | "operating" | "financial" | "tax";

export type Account = {
  id: string;
  name: Bi;
  report: Report;
  pnl?: Pnl;
  order: number;
  /** A debit balance is reported as an asset and a credit balance as a liability. */
  flip?: boolean;
};

export type DocRow = {
  text: Bi;
  qty?: number;
  unit?: number;
  net: number;
  rate: number | null;
  tax: number;
};

export type Party = {
  name: string;
  lines: string[];
};

export type DocFact = {
  label: Bi;
  value: Bi;
};

export type DocKind = "invoice-out" | "invoice-in" | "receipt" | "bank" | "payslip" | "loan" | "tax" | "memo";

export type SimDocument = {
  kind: DocKind;
  title: Bi;
  number: string;
  date: string;
  due?: string;
  from: Party;
  to?: Party;
  rows: DocRow[];
  net: number;
  tax: number;
  total: number;
  footer?: Bi;
  facts?: DocFact[];
};

export type SimRole =
  | "opening"
  | "sale"
  | "purchase"
  | "payment"
  | "payroll"
  | "loan"
  | "accrual"
  | "vat"
  | "tax"
  | "asset"
  | "depreciation"
  | "inventory"
  | "bad-debt"
  | "close"
  | "other";

export type Audit =
  | { kind: "payroll-se"; gross: number; preliminary: number; employer: number }
  | {
      kind: "payroll-us";
      gross: number;
      fit: number;
      employeeFica: number;
      employerFica: number;
      futa: number;
      suta: number;
    }
  | { kind: "tax"; profitBeforeTax: number; tax: number }
  | { kind: "inventory"; opening: number; closing: number }
  | { kind: "depreciation"; amount: number };

export type SimEvent = {
  id: string;
  voucher: string;
  month: number;
  date: string;
  title: Bi;
  explanation: Bi;
  role: SimRole;
  document: SimDocument;
  lines: JournalLine[];
  audit?: Audit;
};

export type SimCase = {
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
  events: SimEvent[];
  cashAccount: string;
};
