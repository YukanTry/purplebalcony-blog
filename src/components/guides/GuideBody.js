import { ArticleBodyFrame } from '@/components/articles/ArticleBodyFrame';

// The approved text of a cluster guide, as plain strings: intro, H2 sections (with an optional table),
// visible FAQs, the closing with its links, and the sources (named, never linked: no authority to other
// sites). The shared legal note comes from the frame.
export const GuideBody = ({ locale, shared, t }) => (
  <ArticleBodyFrame locale={locale} shared={shared}>
    {t.intro.map((p, i) => <p key={p} className={i === 0 ? 'lead' : undefined}>{p}</p>)}

    {t.sections.map((s) => (
      <section key={s.h} aria-label={s.h}>
        <h2>{s.h}</h2>
        {s.p.map((p) => <p key={p}>{p}</p>)}
        {s.table && (
          <div className="tabela-scroll">
            <table className="tabela">
              <caption>{s.table.caption}</caption>
              <thead><tr>{s.table.head.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
              <tbody>
                {s.table.rows.map(([first, ...rest]) => (
                  <tr key={first}><th scope="row">{first}</th>{rest.map((c, i) => <td key={i}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {s.card && (
          <figure className="informe">
            <header><strong>{s.card.title}</strong><span>{s.card.subtitle}</span></header>
            <dl>{s.card.blocks.map(([h, text]) => <div key={h}><dt>{h}</dt><dd>{text}</dd></div>)}</dl>
            <ul>{s.card.foot.map((f) => <li key={f}>{f}</li>)}</ul>
            <figcaption>{s.card.note}</figcaption>
          </figure>
        )}
        {s.steps && <ol className="fases">{s.steps.map((step) => <li key={step}>{step}</li>)}</ol>}
      </section>
    ))}

    <h2>Preguntas frecuentes</h2>
    <dl className="faq">
      {t.faqs.map(([q, a]) => (
        <div key={q}><dt>{q}</dt><dd>{a}</dd></div>
      ))}
    </dl>

    <h2 id="fim">{t.closing.h}</h2>
    <p>{t.closing.p}</p>
    {t.closing.p2 && <p>{t.closing.p2}</p>}
    <ul className="guia-links">
      {t.closing.links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
    </ul>

    <h2>{t.sourcesTitle}</h2>
    <ul className="fontes">
      {t.sources.map((s) => (
        <li key={s.label + (s.detail ?? '')}>{s.label}{s.detail && <span>. {s.detail}</span>}</li>
      ))}
    </ul>
  </ArticleBodyFrame>
);
