'use client';

import { track } from '@/lib/track';
import { useTrackView } from '@/hooks/useTrackView';

// Numbered stages (guides 12, 18 and 19, commercial article 01): explains a sequence, never a simulator or a
// private area. A stage is [title, text, formula?, moment?]: an optional schematic formula (no amounts) and an
// optional "when" label. Subtitle, claim and notice are optional; the notice stays visible when given.
export const PropertyCycle = ({ data, context }) => {
  const ref = useTrackView(data.viewEvent ?? 'property_cycle_component_view', context);
  return (
    <section className="ciclo" aria-labelledby="ciclo-titulo" ref={ref}>
      <p className="ciclo-titulo" id="ciclo-titulo">{data.title}</p>
      {data.subtitle && <p className="ciclo-sub">{data.subtitle}</p>}
      <ol>
        {data.stages.map(([h, text, formula, moment]) => (
          <li key={h}>
            {moment && <small className="ciclo-momento">{moment}</small>}
            <strong>{h}</strong>
            {formula && <ul className="ciclo-formula">{formula.map((f) => <li key={f}>{f}</li>)}</ul>}
            <span>{text}</span>
          </li>
        ))}
      </ol>
      <div className="ciclo-cta">
        {data.claim && <p><strong>{data.claim}</strong></p>}
        <a
          className="btn btn-gold"
          href={data.cta.href}
          onClick={() => track('property_cycle_cta_click', { ...context, cta_position: 'cycle', cta_destination: data.cta.href })}
        >
          {data.cta.label}
        </a>
      </div>
      {data.notice && <p className="ciclo-aviso">{data.notice}</p>}
    </section>
  );
};
