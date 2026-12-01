import { formatEuros } from '@/lib/format';
import { HTML_LANG } from '@/i18n/config';
import { GUIDE_UI, formatPct } from '@/i18n/messages/guideUi';

// Reusable view of the general IRC rates per tax year (src/content/irc.js), server-rendered. The reference year is
// highlighted with the reduced rate for eligible companies; later years are shown as legislated, not as fixed.

export const CorporateTaxRates = ({ irc, data, locale = 'es' }) => {
  const t = GUIDE_UI[locale].irc;
  const pct = (n) => formatPct(locale, n);
  const bt = GUIDE_UI[locale].brackets;
  const date = new Intl.DateTimeFormat(HTML_LANG[locale], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(irc.referenceDate));
  const reference = irc.generalRates.find(([year]) => year === irc.referenceYear);
  return (
    <section className="desglose tramos" aria-labelledby="irc-titulo">
      <p className="desglose-titulo" id="irc-titulo">{data.title}</p>
      <p className="tramos-sub">{GUIDE_UI[locale].region ?? irc.taxRegion} · {t.regime}</p>
      <dl className="desglose-top">
        <div><dt>{t.general(irc.referenceYear)}</dt><dd>{pct(reference[1])}</dd></div>
        <div><dt>{t.reduced}</dt><dd>{pct(irc.reducedRate.ratePct)}</dd></div>
      </dl>
      <p className="desglose-aviso">{t.reducedNote(formatEuros(locale, irc.reducedRate.upToTaxableBase))}</p>
      <div className="tabela-scroll">
        <table className="tabela" aria-describedby="irc-nota">
          <caption>{data.caption}</caption>
          <thead><tr><th scope="col">{t.start}</th><th scope="col">{t.rate}</th></tr></thead>
          <tbody>
            {irc.generalRates.map(([year, rate, status]) => (
              <tr key={year} className={year === irc.referenceYear ? 'is-destaque' : undefined}>
                <th scope="row">{status === 'legislated-from' ? t.onwards(year) : year}</th>
                <td>{pct(rate)} · {t.status[status]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="desglose-aviso" id="irc-nota">{data.note}</p>
      <p className="decl-oficial">
        {bt.source}: {data.source}. {bt.reviewed}: {date}. {irc.professionalReview === 'pending' ? bt.pending : ''}
      </p>
    </section>
  );
};
