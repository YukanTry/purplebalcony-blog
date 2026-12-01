'use client';

import { calculateIllustrativeLiquidation } from '@/lib/liquidation';
import { formatEuros } from '@/lib/format';
import { GUIDE_UI } from '@/i18n/messages/guideUi';
import { useTrackView } from '@/hooks/useTrackView';

// Guide 19: the same illustrative settlement (the 5.000 € example of guides 15 and 16) next to the two figures a tax
// certificate carries. Conceptual only: no NIF, signature, seal, certificate number or personal data, and no
// claim that one document is generated from the other. Figures from the shared calculation.
export const SettlementToCertificate = ({ data, context, locale = 'es' }) => {
  const t = GUIDE_UI[locale].certificate;
  const money = (cents) => formatEuros(locale, cents / 100);
  const ref = useTrackView('settlement_certificate_comparison_view', context);
  const r = calculateIllustrativeLiquidation({ capital: data.example.capital, result: data.example.grossIncome, unit: 'eur' });
  return (
    <section className="desglose declaracion" aria-labelledby="certificado-titulo" ref={ref}>
      <p className="desglose-etiqueta">{data.label}</p>
      <p className="desglose-titulo" id="certificado-titulo">{data.title}</p>
      <p className="tramos-sub">{data.subtitle}</p>

      <div className="decl-bloque">
        <p className="decl-sub">{t.settlement}</p>
        <dl className="desglose-filas">
          <div><dt>{t.returned}</dt><dd>{money(r.recovered)}</dd></div>
          <div><dt>{t.gross}</dt><dd>{money(r.gross)}</dd></div>
          <div><dt>{t.tax}</dt><dd>−{money(r.tax)}</dd></div>
          <div><dt>{t.net}</dt><dd>{money(r.net)}</dd></div>
        </dl>
        <p className="desglose-total"><span>{t.received}</span><strong>{money(r.liquidation)}</strong></p>
      </div>

      <p className="decl-flecha" aria-hidden="true">↓</p>

      <div className="decl-form">
        <header><span><strong>{t.title}</strong><small>{t.conceptual}</small></span></header>
        <dl>
          <div><dt>{t.gross}</dt><dd>{money(r.gross)}</dd></div>
          <div><dt>{t.withheld}</dt><dd>{money(r.tax)}</dd></div>
        </dl>
        <p className="decl-nota">{data.certificateNote}</p>
      </div>

      <p className="desglose-aviso">{data.disclaimer}</p>
    </section>
  );
};
