import type { ReactNode } from "react";
import type { Block } from "./content/types";
import { useLang } from "./i18n";
import type { Cell } from "./lib/sqlGrade";
import { say, ui } from "./ui";

export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
        if (part.startsWith("`") && part.endsWith("`")) return <code key={index}>{part.slice(1, -1)}</code>;
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose">
      {blocks.map((block, index) => {
        if (block.t === "h") return <h2 key={index}>{block.text}</h2>;
        if (block.t === "p")
          return (
            <p key={index}>
              <Rich text={block.text} />
            </p>
          );
        if (block.t === "note")
          return (
            <aside key={index} className="note">
              <Rich text={block.text} />
            </aside>
          );
        if (block.t === "ul")
          return (
            <ul key={index}>
              {block.items.map((item) => (
                <li key={item}>
                  <Rich text={item} />
                </li>
              ))}
            </ul>
          );
        if (block.t === "code")
          return (
            <pre key={index} className="sample">
              {block.text}
            </pre>
          );
        return (
          <div key={index} className="table-wrap">
            {block.caption ? <p className="caption">{block.caption}</p> : null}
            <table>
              <thead>
                <tr>
                  {block.headers.map((header) => (
                    <th key={header}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}

export function formatCell(value: Cell, lang: "sv" | "en"): string {
  if (value === null) return "NULL";
  if (typeof value === "number") {
    return new Intl.NumberFormat(lang === "en" ? "en-GB" : "sv-SE", { maximumFractionDigits: 2 }).format(value);
  }
  return value;
}

export function money(amount: number, lang: "sv" | "en", currency: "kr" | "usd" = "kr"): string {
  const formatted = new Intl.NumberFormat(lang === "en" ? "en-GB" : "sv-SE").format(amount);
  if (currency === "usd") return lang === "en" ? `$${formatted}` : `${formatted} dollar`;
  return `${formatted} kr`;
}

export function kronor(amount: number, lang: "sv" | "en"): string {
  return money(amount, lang, "kr");
}

export function ResultTable({ columns, rows }: { columns: string[]; rows: Cell[][] }) {
  const lang = useLang();
  if (columns.length === 0) return <p className="muted">{say(lang, ui.noColumns)}</p>;
  const caption = say(lang, rows.length === 1 ? ui.oneRow : ui.manyRows, { count: rows.length });
  return (
    <div className="table-wrap">
      <p className="caption">{caption}</p>
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.slice(0, 40).map((row, index) => (
            <tr key={index}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className={cell === null ? "null" : undefined}>
                  {formatCell(cell, lang)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length > 40 ? <p className="caption">{say(lang, ui.showingRows, { count: rows.length })}</p> : null}
    </div>
  );
}

export function Status({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <p className={ok ? "status ok" : "status bad"} role="status">
      {children}
    </p>
  );
}
