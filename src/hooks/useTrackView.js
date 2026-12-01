'use client';

import { useEffect, useRef } from 'react';
import { track } from '@/lib/track';

// Returns a ref; when that element is mostly in view, reports `event` once (with `context`) and stops watching.
export const useTrackView = (event, context) => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      track(event, context);
      io.disconnect();
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return ref;
};
