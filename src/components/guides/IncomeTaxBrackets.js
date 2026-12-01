import { formatEuros } from '@/lib/format';
import { HTML_LANG } from '@/i18n/config';
import { GUIDE_UI, formatPct } from '@/i18n/messages/guideUi';

// Reusable table of the general IRS marginal rates for one tax year (src/content/irs.js), server-rendered.
// `highlightPct` marks the bracket a guide's example uses, never a recommended one. Year, region, review date,
// source and review status always visible: a 2026 table is not a rule for later years.

export const IncomeTaxBrackets = ({ irs, highlightPct, data, locale = 'es' }) => {
  const t = GUIDE_UI[locale].brackets;
  const pct = (n) => formatPct(locale, n);
  const amount = (n) => formatEuros(locale, n);
  const date = new Intl.DateTimeFormat(HTML_LANG[locale], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(irs.referenceDate));
  const label = (upper, lower) => (lower == null ? t.upTo(amount(upper)) : upper == null ? t.over(amount(lower)) : t.between(amount(lower), amount(upper)));
  return (
    <section className="desglose tramos" aria-labelledby="tramos-titulo">
      <p className="desglose-titulo" id="tramos-titulo">{data.title}</p>
      <p className="tramos-sub">{t.year(irs.taxYear, GUIDE_UI[locale].region ?? irs.taxRegion)}</p>
      <div className="tabela-scroll">
        <table className="tabela" aria-describedby="tramos-nota">
          <caption>{data.caption}</caption>
          <thead><tr><th scope="col">{t.income}</th><th scope="col">{t.rate}</th></tr></thead>
          <tbody>
            {irs.marginalRates.map(([upper, rate], i) => (
              <tr key={rate} className={rate === highlightPct ? 'is-destaque' : undefined}>
                <th scope="row">{label(upper, irs.marginalRates[i - 1]?.[0])}</th>
                <td>{pct(rate)}{rate === highlightPct ? ` · ${t.example}` : ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="desglose-aviso" id="tramos-nota">{data.note}</p>
      <p className="desglose-aviso">
        {data.solidarityIntro}{' '}
        {irs.solidarityRates.map(([from, to, rate]) => (to ? t.solidarityBand(pct(rate), amount(from), amount(to)) : t.solidarityTop(pct(rate), amount(from)))).join('; ')}.
      </p>
      <p className="decl-oficial">
        {t.source}: {data.source}. {t.reviewed}: {date}. {irs.professionalReview === 'pending' ? t.pending : ''}
      </p>
    </section>
  );
};
