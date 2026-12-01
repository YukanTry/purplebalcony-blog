'use client';

import { track } from '@/lib/track';

// A plain, crawlable link that also reports the click (event name and position come from the caller).
export const TrackedLink = ({ href, event, position, context, className, children }) => (
  <a
    href={href}
    className={className}
    onClick={() => track(event, { ...context, cta_position: position, cta_destination: href })}
  >
    {children}
  </a>
);
