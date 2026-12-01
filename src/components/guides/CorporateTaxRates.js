// Reusable view of the general IRC rates per tax year (src/content/irc.js), server-rendered. The reference year is
// highlighted with the reduced rate for eligible companies; later years are shown as legislated, not as fixed.
const pct = (n) => `${String(n).replace('.', ',')} %`;
const amount = (n) => `${new Intl.NumberFormat('es-ES', { maximumFractionDigits: 0, useGrouping: 'always' }).format(n)} €`;
const date = (iso) => new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso));
const STATUS = { historical: 'histórico', reference: 'ejercicio de referencia', legislated: 'previsto', 'legislated-from': 'previsto' };

export const CorporateTaxRates = ({ irc, data }) => {
  const reference = irc.generalRates.find(([year]) => year === irc.referenceYear);
  return (
    <section className="desglose tramos" aria-labelledby="irc-titulo">
      <p className="desglose-titulo" id="irc-titulo">{data.title}</p>
      <p className="tramos-sub">{irc.taxRegion} · régimen general</p>
      <dl className="desglose-top">
        <div><dt>Tipo general · períodos iniciados en {irc.referenceYear}</dt><dd>{pct(reference[1])}</dd></div>
        <div><dt>Tipo reducido para empresas elegibles</dt><dd>{pct(irc.reducedRate.ratePct)}</dd></div>
      </dl>
      <p className="desglose-aviso">
        El tipo reducido se aplica a los primeros {amount(irc.reducedRate.upToTaxableBase)} de materia colectable de las empresas que cumplen las condiciones del artículo 87.2. El excedente queda sujeto al tipo general.
      </p>
      <div className="tabela-scroll">
        <table className="tabela" aria-describedby="irc-nota">
          <caption>{data.caption}</caption>
          <thead><tr><th scope="col">Inicio del período impositivo</th><th scope="col">Tipo general IRC</th></tr></thead>
          <tbody>
            {irc.generalRates.map(([year, rate, status]) => (
              <tr key={year} className={year === irc.referenceYear ? 'is-destaque' : undefined}>
                <th scope="row">{status === 'legislated-from' ? `${year} en adelante` : year}</th>
                <td>{pct(rate)} · {STATUS[status]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="desglose-aviso" id="irc-nota">{data.note}</p>
      <p className="decl-oficial">
        Fuente: {data.source}. Revisión normativa: {date(irc.referenceDate)}. {irc.professionalReview === 'pending' ? 'Revisión profesional pendiente.' : ''}
      </p>
    </section>
  );
};
