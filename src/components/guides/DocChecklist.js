'use client';

import { useState } from 'react';
import { track } from '@/lib/track';
import { TrackedLink } from '@/components/guides/TrackedLink';

// Orientative checklist: the reader only ticks what they have. Nothing is asked, stored or sent beyond
// the tick events themselves.
export const DocChecklist = ({ data, context }) => {
  const [checked, setChecked] = useState(() => data.items.map(() => false));
  const count = checked.filter(Boolean).length;
  const complete = count === data.items.length;

  const toggle = (i) => {
    const next = checked.map((v, j) => (j === i ? !v : v));
    setChecked(next);
    track('investment_checklist_interaction', { ...context, item: i + 1, checked: next[i] });
    if (next.every(Boolean)) track('investment_checklist_complete', context);
  };

  return (
    <div className="checklist" role="group" aria-labelledby="checklist-title">
      <p className="checklist-titulo" id="checklist-title">{data.title}</p>
      <p className="checklist-sub">{data.subtitle}</p>
      <ul>
        {data.items.map((item, i) => (
          <li key={item}>
            <label>
              <input type="checkbox" checked={checked[i]} onChange={() => toggle(i)} />
              <span>{item}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="checklist-progreso" aria-live="polite">
        <span className="barra"><i style={{ width: `${(count / data.items.length) * 100}%` }} /></span>
        <span>{count}/{data.items.length}</span>
      </div>
      {complete && <p className="checklist-ok">{data.done}</p>}
      <TrackedLink className="btn btn-gold" href={data.cta.href} event="investment_registration_cta_click" position="checklist" context={context}>
        {data.cta.label}
      </TrackedLink>
    </div>
  );
};
