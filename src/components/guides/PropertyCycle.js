'use client';

import { track } from '@/lib/track';
import { useTrackView } from '@/hooks/useTrackView';

// Numbered stages of a Purple Balcony operation (guides 12 and 18, commercial article 01): explains the cycle,
// never a simulator. A stage may carry a schematic formula (third item, no amounts). No durations per stage
// (none confirmed by the client); claim and notice are optional, and the notice stays visible when given.
export const PropertyCycle = ({ data, context }) => {
  const ref = useTrackView('property_cycle_component_view', context);
  return (
    <section className="ciclo" aria-labelledby="ciclo-titulo" ref={ref}>
      <p className="ciclo-titulo" id="ciclo-titulo">{data.title}</p>
      <ol>
        {data.stages.map(([h, text, formula]) => (
          <li key={h}>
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
