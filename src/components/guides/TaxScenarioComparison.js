'use client';

import { illustrativeTaxScenarios } from '@/lib/liquidation';
import { formatEuros } from '@/lib/format';
import { GUIDE_UI } from '@/i18n/messages/guideUi';
import { track } from '@/lib/track';
import { useTrackView } from '@/hooks/useTrackView';

// Guide 17: three fixed fiscal treatments of the same illustrative income, side by side. No inputs and no simulator:
// bars on one common scale from zero, the conditional (art. 40-A) case in the brand colour, and a table with every
// figure in the server HTML. The highlighted difference is theoretical, never a refund.
const pct = (n) => `${String(n).replace('.', ',')} %`;

export const TaxScenarioComparison = ({ data, context, locale = 'es' }) => {
  const t = GUIDE_UI[locale].scenarios;
  const money = (cents) => formatEuros(locale, cents / 100);
  const signed = (cents) => (cents > 0 ? `+${money(cents)}` : cents < 0 ? `−${money(-cents)}` : money(0));
  const ref = useTrackView('tax_scenario_comparison_view', context);
  const rows = illustrativeTaxScenarios(data);
  const max = Math.max(...rows.map((r) => r.tax));
  const conditional = rows.find((r) => r.conditional);
  const [before, gross, middle, withheld] = t.intro(money(rows[0].gross), money(rows[0].withheld));

  return (
    <section className="desglose escenarios" aria-labelledby="escenarios-titulo" ref={ref}>
      <p className="desglose-etiqueta">{data.label}</p>
      <p className="desglose-titulo" id="escenarios-titulo">{data.title}</p>
      <p className="escenarios-datos">{before}<strong>{gross}</strong>{middle}<strong>{withheld}</strong></p>
      <ul className="escenarios-barras">
        {rows.map((r) => (
          <li key={r.id} className={r.conditional ? 'is-cond' : undefined}>
            <div className="escenarios-fila">
              <span><strong>{r.label}</strong><small>{t.over(pct(r.ratePct), money(r.base))}{r.conditional ? ` · ${t.conditional}` : ''}</small></span>
              <b>{money(r.tax)}</b>
            </div>
            {/* Same scale for every bar, starting at zero. */}
            <i aria-hidden="true" style={{ width: `${(r.tax / max) * 100}%` }} />
            <p>{r.description}</p>
          </li>
        ))}
      </ul>
      <p className="desglose-total">
        <strong>{money(-conditional.difference)}</strong>
        <span>{data.highlight.text}</span>
        <small>{data.highlight.note}</small>
      </p>
      <p className="desglose-aviso">{data.disclaimer}</p>
      <p className="desglose-aviso">{data.capitalNotice}</p>
      <a
        className="btn btn-gold"
        href={data.cta.href}
        onClick={() => track('tax_comparison_cta_click', { ...context, cta_position: 'tax_comparison', cta_destination: data.cta.href })}
      >
        {data.cta.label}
      </a>
      <div className="tabela-scroll desglose-comparativa">
        <table className="tabela" aria-describedby="escenarios-nota">
          <caption>{t.caption}</caption>
          <thead>
            <tr><th scope="col">{t.concept}</th>{rows.map((r) => <th key={r.id} scope="col">{r.column}</th>)}</tr>
          </thead>
          <tbody>
            <tr><th scope="row">{t.gross}</th>{rows.map((r) => <td key={r.id}>{money(r.gross)}</td>)}</tr>
            <tr><th scope="row">{t.base}</th>{rows.map((r) => <td key={r.id}>{money(r.base)}</td>)}</tr>
            <tr><th scope="row">{t.tax}</th>{rows.map((r) => <td key={r.id}>{money(r.tax)}</td>)}</tr>
            <tr><th scope="row">{t.difference}</th>{rows.map((r) => <td key={r.id}>{signed(r.difference)}</td>)}</tr>
            <tr><th scope="row">{t.net}</th>{rows.map((r) => <td key={r.id}>{money(r.net)}</td>)}</tr>
          </tbody>
        </table>
        <p className="desglose-aviso" id="escenarios-nota">{data.tableNote} {t.sameWithheld(money(rows[0].withheld))}</p>
      </div>
    </section>
  );
};
