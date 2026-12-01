'use client';

import { track } from '@/lib/track';
import { useTrackView } from '@/hooks/useTrackView';

// Reusable institutional block: four pillars, a CTA and a visible notice. `content` is one language's texts
// (src/content/pillars.js); `links` maps a guide number to its path, only for guides live in this environment.
// Deliberately plain: no seals, shields or scores that could read as a guarantee.
export const InvestmentModelPillars = ({ content, links = {}, context }) => {
  const ref = useTrackView('investment_model_pillars_view', context);
  return (
    <section className="pilares" aria-labelledby="pilares-titulo" ref={ref}>
      <p className="pilares-titulo" id="pilares-titulo">{content.title}</p>
      <p className="pilares-sub">{content.subtitle}</p>
      <ul>
        {content.pillars.map((p) => (
          <li key={p.key}>
            <strong>{p.title}</strong>
            <span>{p.text}</span>
            {p.guide && links[p.guide] && (
              <a href={links[p.guide]} onClick={() => track('investment_pillar_related_article_click', { ...context, cta_position: `pillar_${p.key}`, cta_destination: links[p.guide] })}>
                {p.linkLabel}
              </a>
            )}
          </li>
        ))}
      </ul>
      <a
        className="btn btn-gold"
        href={content.cta.href}
        onClick={() => track('investment_model_pillars_cta_click', { ...context, cta_position: 'pillars', cta_destination: content.cta.href })}
      >
        {content.cta.label}
      </a>
      <p className="pilares-aviso">{content.notice}</p>
    </section>
  );
};
