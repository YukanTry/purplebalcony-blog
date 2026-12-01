'use client';

import { useState } from 'react';
import { ILLUSTRATIVE_TAX_RATE_PCT as RATE, calculateIllustrativeLiquidation } from '@/lib/liquidation';
import { track } from '@/lib/track';
import { useTrackView } from '@/hooks/useTrackView';

// Illustrative settlement, no inputs and no simulator. Two modes with one presentation:
// - static (guide 14): one fixed example (`contributedCapital`, `grossIncome`) with its breakdown table;
// - presets (guide 15): `examples` + `initial`, a selector that only switches which fixed example is shown, and a
//   table with every example, always in the server HTML (crawlable, readable without JS).
// The figures come from the shared calculation (cents, central 28% rate), never typed per page or per language.
const eur = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0, useGrouping: 'always' });
const money = (cents) => eur.format(cents / 100);
// `ratePct` and `taxLabel` give the corporate variant (guide 20: 25 % IRC withholding on account); by default the
// individual one (central 28 % IRS rate).
export const SettlementBreakdown = ({ data, context }) => {
  const ref = useTrackView(data.viewEvent ?? 'settlement_breakdown_view', context);
  const rate = data.ratePct ?? RATE;
  const taxLabel = data.taxLabel ?? 'Retención IRS';
  const settle = (e) => calculateIllustrativeLiquidation({ capital: e.contributedCapital, result: e.grossIncome, unit: 'eur', ratePct: rate });
  const examples = data.examples ?? [{ id: 'static', contributedCapital: data.contributedCapital, grossIncome: data.grossIncome }];
  const [selected, setSelected] = useState(data.initial ?? examples[0].id);
  const r = settle(examples.find((e) => e.id === selected) ?? examples[0]);
  const presets = examples.length > 1;
  const netPct = 100 - rate;

  const select = (id) => {
    setSelected(id);
    // Only the editorial example id: never read as the visitor's budget or investment intent.
    track('settlement_example_selected', { ...context, example_id: id });
  };

  return (
    <section className="desglose" aria-labelledby="desglose-titulo" ref={ref}>
      <p className="desglose-etiqueta">{data.label}</p>
      <p className="desglose-titulo" id="desglose-titulo">{data.title}</p>
      {presets && (
        <div className="desglose-selector" role="group" aria-label="Ejemplo de aportación">
          <span>Ejemplo de aportación</span>
          {examples.map((e) => (
            <button key={e.id} type="button" aria-pressed={e.id === selected} onClick={() => select(e.id)}>
              {money(settle(e).capital)}
            </button>
          ))}
        </div>
      )}
      <dl className="desglose-top" aria-live={presets ? 'polite' : undefined}>
        <div><dt>Capital aportado</dt><dd>{money(r.capital)}</dd></div>
        <div><dt>Rendimiento bruto hipotético</dt><dd>{money(r.gross)}</dd></div>
      </dl>
      {/* Distribution of the gross income only (not of the capital), with text labels so colour is not needed. */}
      <div className="desglose-barra" aria-hidden="true">
        <i className="b-net" style={{ width: `${netPct}%` }} />
        <i className="b-ret" style={{ width: `${rate}%` }} />
      </div>
      <ul className="desglose-legenda">
        <li><span className="dot b-net" />Rendimiento después de retención: {money(r.net)}</li>
        <li><span className="dot b-ret" />{taxLabel}: {money(r.tax)}</li>
      </ul>
      {presets ? (
        <dl className="desglose-filas">
          <div><dt>Restitución íntegra del capital</dt><dd>{money(r.recovered)}</dd></div>
          <div><dt>Rendimiento después de retención</dt><dd>{money(r.net)}</dd></div>
        </dl>
      ) : (
        <div className="tabela-scroll">
          <table className="tabela">
            <caption>Desglose de la liquidación</caption>
            <tbody>
              <tr><th scope="row">Capital aportado</th><td>{money(r.capital)}</td></tr>
              <tr><th scope="row">Rendimiento bruto hipotético</th><td>{money(r.gross)}</td></tr>
              <tr><th scope="row">{taxLabel} del {rate} %</th><td>−{money(r.tax)}</td></tr>
              <tr><th scope="row">Rendimiento después de retención</th><td>{money(r.net)}</td></tr>
              <tr><th scope="row">Restitución íntegra del capital</th><td>{money(r.recovered)}</td></tr>
              <tr><th scope="row">Importe total recibido</th><td>{money(r.liquidation)}</td></tr>
            </tbody>
          </table>
        </div>
      )}
      <p className="desglose-total">
        <span>Importe recibido en este ejemplo</span>
        <strong>{money(r.liquidation)}</strong>
        <small>Incluye la restitución del capital ({money(r.recovered)}) y el rendimiento después de retención ({money(r.net)}).</small>
      </p>
      {data.explanation && <p className="decl-nota">{data.explanation}</p>}
      <p className="desglose-aviso">{data.disclaimer}</p>
      <a
        className="btn btn-gold"
        href={data.cta.href}
        onClick={() => track('settlement_breakdown_cta_click', { ...context, cta_position: 'settlement_breakdown', cta_destination: data.cta.href })}
      >
        {data.cta.label}
      </a>
      {presets && (
        <div className="tabela-scroll desglose-comparativa">
          <table className="tabela" aria-describedby="desglose-nota">
            <caption>Los tres ejemplos de liquidación</caption>
            <thead>
              <tr>
                <th scope="col">Capital aportado</th>
                <th scope="col">Rendimiento bruto hipotético</th>
                <th scope="col">Retención IRS</th>
                <th scope="col">Rendimiento después de retención</th>
                <th scope="col">Importe recibido</th>
              </tr>
            </thead>
            <tbody>
              {examples.map((e) => {
                const x = settle(e);
                return (
                  <tr key={e.id}>
                    <th scope="row">{money(x.capital)}</th>
                    <td>{money(x.gross)}</td>
                    <td>{money(x.tax)}</td>
                    <td>{money(x.net)}</td>
                    <td>{money(x.liquidation)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="desglose-aviso" id="desglose-nota">{data.tableNote}</p>
        </div>
      )}
    </section>
  );
};
