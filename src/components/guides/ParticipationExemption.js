'use client';

import { formatEuros } from '@/lib/format';
import { GUIDE_UI } from '@/i18n/messages/guideUi';
import { useTrackView } from '@/hooks/useTrackView';

// Guide 20: the effect of one eligible illustrative income on taxable profit, without and with art. 51.4 IRC. Both
// bars share one scale; the zero is an empty track, nothing exaggerated. It is never the company's total tax, and
// art. 51.4 never implies the art. 97 withholding dispensation (shown apart).
export const ParticipationExemption = ({ data, context, locale = 'es' }) => {
  const t = GUIDE_UI[locale].exemption;
  const money = (cents) => formatEuros(locale, cents / 100);
  const ref = useTrackView('article_51_explanation_view', context);
  const gross = Math.round(data.grossIncome * 100);
  const rows = [
    { ...data.ordinary, amount: gross },
    { ...data.conditional, amount: 0, details: [[t.eligible, money(gross)], [t.adjustment, `−${money(gross)}`]] },
  ];
  return (
    <section className="desglose escenarios" aria-labelledby="art51-titulo" ref={ref}>
      <p className="desglose-etiqueta">{data.label}</p>
      <p className="desglose-titulo" id="art51-titulo">{data.title}</p>
      <p className="escenarios-datos">{data.subtitle}</p>
      <ul className="escenarios-barras">
        {rows.map((r) => (
          <li key={r.label} className={r.amount === 0 ? 'is-cero' : undefined}>
            <div className="escenarios-fila"><span><strong>{r.label}</strong><small>{r.amountLabel}</small></span><b>{money(r.amount)}</b></div>
            <i aria-hidden="true" style={{ width: `${(r.amount / gross) * 100}%` }} />
            {r.details && <dl className="desglose-filas">{r.details.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
            <p>{r.description}</p>
          </li>
        ))}
      </ul>
      <p className="desglose-aviso">{data.disclaimer}</p>
      <dl className="desglose-filas art51-normas">
        {data.articles.map(([h, text]) => <div key={h}><dt>{h}</dt><dd>{text}</dd></div>)}
      </dl>
      <p className="desglose-aviso">{data.articlesNote}</p>
    </section>
  );
};
