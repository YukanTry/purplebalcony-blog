'use client';

import { ILLUSTRATIVE_TAX_RATE_PCT as RATE, calculateIllustrativeLiquidation } from '@/lib/liquidation';
import { track } from '@/lib/track';
import { useTrackView } from '@/hooks/useTrackView';

// Static, illustrative settlement (guide 14, reusable in later tax guides): no inputs, no simulator. The figures
// come from the shared calculation (cents, central 28% rate), never typed per page or per language.
const eur = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0, useGrouping: 'always' });
const money = (cents) => eur.format(cents / 100);

export const SettlementBreakdown = ({ data, context }) => {
  const ref = useTrackView('settlement_breakdown_view', context);
  const r = calculateIllustrativeLiquidation({ capital: data.contributedCapital, result: data.grossIncome, unit: 'eur' });
  const netPct = 100 - RATE;

  return (
    <section className="desglose" aria-labelledby="desglose-titulo" ref={ref}>
      <p className="desglose-etiqueta">{data.label}</p>
      <p className="desglose-titulo" id="desglose-titulo">{data.title}</p>
      <dl className="desglose-top">
        <div><dt>Capital aportado</dt><dd>{money(r.capital)}</dd></div>
        <div><dt>Rendimiento bruto hipotético</dt><dd>{money(r.gross)}</dd></div>
      </dl>
      {/* Distribution of the gross income only (not of the capital), with text labels so colour is not needed. */}
      <div className="desglose-barra" aria-hidden="true">
        <i className="b-net" style={{ width: `${netPct}%` }} />
        <i className="b-ret" style={{ width: `${RATE}%` }} />
      </div>
      <ul className="desglose-legenda">
        <li><span className="dot b-net" />Rendimiento después de retención: {money(r.net)}</li>
        <li><span className="dot b-ret" />Retención IRS: {money(r.tax)}</li>
      </ul>
      <div className="tabela-scroll">
        <table className="tabela">
          <caption>Desglose de la liquidación</caption>
          <tbody>
            <tr><th scope="row">Capital aportado</th><td>{money(r.capital)}</td></tr>
            <tr><th scope="row">Rendimiento bruto hipotético</th><td>{money(r.gross)}</td></tr>
            <tr><th scope="row">Retención IRS del {RATE} %</th><td>−{money(r.tax)}</td></tr>
            <tr><th scope="row">Rendimiento después de retención</th><td>{money(r.net)}</td></tr>
            <tr><th scope="row">Restitución íntegra del capital</th><td>{money(r.recovered)}</td></tr>
            <tr><th scope="row">Importe total recibido</th><td>{money(r.liquidation)}</td></tr>
          </tbody>
        </table>
      </div>
      <p className="desglose-total">
        <span>Importe recibido en este ejemplo</span>
        <strong>{money(r.liquidation)}</strong>
        <small>Incluye la restitución del capital ({money(r.recovered)}) y el rendimiento después de retención ({money(r.net)}).</small>
      </p>
      <p className="desglose-aviso">{data.disclaimer}</p>
      <a
        className="btn btn-gold"
        href={data.cta.href}
        onClick={() => track('settlement_breakdown_cta_click', { ...context, cta_position: 'settlement_breakdown', cta_destination: data.cta.href })}
      >
        {data.cta.label}
      </a>
    </section>
  );
};
