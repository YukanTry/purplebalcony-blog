'use client';

import { track } from '@/lib/track';
import { useTrackView } from '@/hooks/useTrackView';

// The four stages of a Purple Balcony operation (guide 12): explains the real-estate cycle, never a simulator.
// No durations per stage (none confirmed by the client); the notice stays visible.
export const PropertyCycle = ({ data, context }) => {
  const ref = useTrackView('property_cycle_component_view', context);
  return (
    <section className="ciclo" aria-labelledby="ciclo-titulo" ref={ref}>
      <p className="ciclo-titulo" id="ciclo-titulo">{data.title}</p>
      <ol>
        {data.stages.map(([h, text]) => <li key={h}><strong>{h}</strong><span>{text}</span></li>)}
      </ol>
      <div className="ciclo-cta">
        <p><strong>{data.claim}</strong></p>
        <a
          className="btn btn-gold"
          href={data.cta.href}
          onClick={() => track('property_cycle_cta_click', { ...context, cta_position: 'cycle', cta_destination: data.cta.href })}
        >
          {data.cta.label}
        </a>
      </div>
      <p className="ciclo-aviso">{data.notice}</p>
    </section>
  );
};
