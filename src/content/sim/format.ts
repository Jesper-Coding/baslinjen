import type { Bi, Currency } from "./types";

export function bi(sv: string, en: string): Bi {
  return { sv, en };
}

export function money(amount: number, currency: Currency, lang: "sv" | "en"): string {
  const format = new Intl.NumberFormat(lang === "sv" ? "sv-SE" : "en-GB", { maximumFractionDigits: 0 }).format(amount);
  if (currency === "SEK") return `${format} kr`;
  return lang === "sv" ? `${format} USD` : `$${format}`;
}

export function both(amount: number, currency: Currency): Bi {
  return { sv: money(amount, currency, "sv"), en: money(amount, currency, "en") };
}

export function formatDay(isoDate: string, lang: "sv" | "en"): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Intl.DateTimeFormat(lang === "sv" ? "sv-SE" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export function formatMonth(year: number, month: number, lang: "sv" | "en"): string {
  return new Intl.DateTimeFormat(lang === "sv" ? "sv-SE" : "en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}

export function iso(year: number, month: number, day: number): string {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function lastDay(year: number, month: number): string {
  return iso(year, month, new Date(Date.UTC(year, month, 0)).getUTCDate());
}

export function nextFifteenth(year: number, month: number): string {
  if (month === 12) return iso(year + 1, 1, 15);
  return iso(year, month + 1, 15);
}

export const MONTHS: Bi[] = [
  bi("januari", "January"),
  bi("februari", "February"),
  bi("mars", "March"),
  bi("april", "April"),
  bi("maj", "May"),
  bi("juni", "June"),
  bi("juli", "July"),
  bi("augusti", "August"),
  bi("september", "September"),
  bi("oktober", "October"),
  bi("november", "November"),
  bi("december", "December"),
];

export function row(text: Bi, net: number, rate: number | null, qty?: number, unit?: number): import("./types").DocRow {
  if (qty !== undefined && unit !== undefined && qty * unit !== net) {
    throw new Error(`Rad ${text.sv} har ${qty} × ${unit} men netto ${net}`);
  }
  if (rate === null) return { text, qty, unit, net, rate, tax: 0 };
  const tax = (net * rate) / 100;
  if (!Number.isInteger(tax)) throw new Error(`Skatten blir inte hel för ${net} och ${rate} %`);
  return { text, qty, unit, net, rate, tax };
}

export function splitNet(net: number): [number, number] {
  const first = Math.round((net * 0.6) / 100) * 100;
  if (first <= 0 || first >= net) return [net, 0];
  return [first, net - first];
}
