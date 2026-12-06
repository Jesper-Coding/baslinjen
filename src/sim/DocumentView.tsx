import { formatDay, money } from "../content/sim/format";
import type { Currency, DocKind, SimDocument } from "../content/sim/types";
import { useLang } from "../i18n";
import { say, ui } from "../ui";

const kindLabel: Record<DocKind, typeof ui.simInvoice> = {
  "invoice-out": ui.simInvoice,
  "invoice-in": ui.simInvoice,
  receipt: ui.simReceipt,
  bank: ui.simBank,
  payslip: ui.simPayslip,
  loan: ui.simLoanDoc,
  tax: ui.simTaxDoc,
  memo: ui.simMemo,
};

export function DocumentView({ document, currency }: { document: SimDocument; currency: Currency }) {
  const lang = useLang();
  const t = (copy: { sv: string; en: string }, vars?: Record<string, string | number>) => say(lang, copy, vars);
  return (
    <article className={`sim-doc sim-doc-${document.kind}`}>
      <p className="kicker">{t(kindLabel[document.kind])}</p>
      <h2>{document.title[lang]}</h2>
      <p className="sim-doc-meta">
        <span>{document.number}</span>
        <span>{formatDay(document.date, lang)}</span>
        {document.due ? <span>{t(ui.simDue, { date: formatDay(document.due, lang) })}</span> : null}
      </p>
      <div className="sim-parties">
        <Party title={t(ui.simFrom)} name={document.from.name} lines={document.from.lines} />
        {document.to ? <Party title={t(ui.simTo)} name={document.to.name} lines={document.to.lines} /> : null}
      </div>
      {document.rows.length > 0 ? (
        <ul className="sim-lines">
          {document.rows.map((row, index) => (
            <li key={`${row.text.sv}-${index}`}>
              <span>
                <strong>{row.text[lang]}</strong>
                {row.qty && row.unit ? <small>{t(ui.simQty, { qty: row.qty, unit: money(row.unit, currency, lang) })}</small> : null}
                {row.rate !== null ? (
                  <small>
                    {t(ui.simRate, { rate: row.rate })}
                    {row.tax > 0 ? ` · ${money(row.tax, currency, lang)}` : ""}
                  </small>
                ) : null}
              </span>
              <span className="num">{money(row.net, currency, lang)}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {document.facts && document.facts.length > 0 ? (
        <dl className="sim-facts">
          {document.facts.map((fact) => (
            <div key={fact.label.sv}>
              <dt>{fact.label[lang]}</dt>
              <dd>{fact.value[lang]}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      <p className="sim-total">
        <span>{document.tax > 0 ? t(ui.simTax) : t(ui.simTotal)}</span>
        <span>{document.tax > 0 ? money(document.tax, currency, lang) : money(document.total, currency, lang)}</span>
      </p>
      {document.tax > 0 ? (
        <p className="sim-total sim-grand">
          <span>{t(ui.simTotal)}</span>
          <span>{money(document.total, currency, lang)}</span>
        </p>
      ) : null}
      {document.net > 0 && document.tax > 0 ? (
        <p className="meta">
          {t(ui.simNet)} {money(document.net, currency, lang)}
        </p>
      ) : null}
      {document.footer ? <p className="sim-footer">{document.footer[lang]}</p> : null}
    </article>
  );
}

function Party({ title, name, lines }: { title: string; name: string; lines: string[] }) {
  return (
    <p>
      <span className="kicker">{title}</span>
      <strong>{name}</strong>
      {lines.map((line) => (
        <span key={line}>{line}</span>
      ))}
    </p>
  );
}
