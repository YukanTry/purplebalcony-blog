// Reusable table of the general IRS marginal rates for one tax year (src/content/irs.js), server-rendered.
// `highlightPct` marks the bracket a guide's example uses, never a recommended one. Year, region, review date,
// source and review status always visible: a 2026 table is not a rule for later years.
const eur = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 0, useGrouping: 'always' });
const amount = (n) => `${eur.format(n)} €`;
const pct = (n) => `${String(n).replace('.', ',')} %`;
const date = (iso) => new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso));

const bracketLabel = (upper, lower) => {
  if (lower == null) return `Hasta ${amount(upper)}`;
  if (upper == null) return `Más de ${amount(lower)}`;
  return `Más de ${amount(lower)} y hasta ${amount(upper)}`;
};

export const IncomeTaxBrackets = ({ irs, highlightPct, data }) => (
  <section className="desglose tramos" aria-labelledby="tramos-titulo">
    <p className="desglose-titulo" id="tramos-titulo">{data.title}</p>
    <p className="tramos-sub">Ejercicio {irs.taxYear} · {irs.taxRegion}</p>
    <div className="tabela-scroll">
      <table className="tabela" aria-describedby="tramos-nota">
        <caption>{data.caption}</caption>
        <thead><tr><th scope="col">Rendimiento sujeto a tributación</th><th scope="col">Tipo marginal</th></tr></thead>
        <tbody>
          {irs.marginalRates.map(([upper, rate], i) => (
            <tr key={rate} className={rate === highlightPct ? 'is-destaque' : undefined}>
              <th scope="row">{bracketLabel(upper, irs.marginalRates[i - 1]?.[0])}</th>
              <td>{pct(rate)}{rate === highlightPct ? ' · ejemplo de la guía' : ''}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <p className="desglose-aviso" id="tramos-nota">{data.note}</p>
    <p className="desglose-aviso">
      {data.solidarityIntro}{' '}
      {irs.solidarityRates.map(([from, to, rate]) => (to ? `${pct(rate)} sobre la parte superior a ${amount(from)} y hasta ${amount(to)}` : `${pct(rate)} sobre la parte que exceda de ${amount(from)}`)).join('; ')}.
    </p>
    <p className="decl-oficial">
      Fuente: {data.source}. Revisión normativa: {date(irs.referenceDate)}. {irs.professionalReview === 'pending' ? 'Revisión profesional pendiente.' : ''}
    </p>
  </section>
);
