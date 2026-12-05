import type { ReactNode } from "react";
import type { Block } from "./content/types";
import type { Cell } from "./lib/sqlGrade";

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

export function formatCell(value: Cell): string {
  if (value === null) return "NULL";
  if (typeof value === "number") {
    return new Intl.NumberFormat("sv-SE", { maximumFractionDigits: 2 }).format(value);
  }
  return value;
}

export function kronor(amount: number): string {
  return `${new Intl.NumberFormat("sv-SE").format(amount)} kr`;
}

export function ResultTable({ columns, rows }: { columns: string[]; rows: Cell[][] }) {
  if (columns.length === 0) return <p className="muted">Frågan gav inga kolumner.</p>;
  return (
    <div className="table-wrap">
      <p className="caption">{rows.length} rader. Dra i sidled om tabellen är bredare än skärmen.</p>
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
                  {formatCell(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {rows.length > 40 ? <p className="caption">Visar 40 av {rows.length} rader.</p> : null}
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
