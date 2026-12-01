'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { track } from '@/lib/track';

// Before/after visual (guide 11). The disclaimers are part of the visible content, under each image and under
// the whole component, never only in alt text. Reports one view when it scrolls into sight, and the CTA click.
export const RenovationShowcase = ({ data, context }) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      track('renovation_visual_component_view', context);
      io.disconnect();
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="transformacao" aria-labelledby="transformacao-titulo" ref={ref}>
      <p className="transformacao-titulo" id="transformacao-titulo">{data.title}</p>
      <div className="transformacao-grid">
        {data.images.map((img) => (
          <figure key={img.src}>
            <Image src={img.src} alt={img.alt} width={1200} height={900} sizes="(max-width: 720px) 100vw, 340px" />
            <figcaption><strong>{img.caption}</strong><span>{data.imageNote}</span></figcaption>
          </figure>
        ))}
      </div>
      <p className="transformacao-aviso">{data.disclaimer}</p>
      <div className="transformacao-cta">
        <p><strong>{data.ctaTitle}</strong> {data.ctaText}</p>
        <a
          className="btn btn-gold"
          href={data.cta.href}
          onClick={() => track('renovation_visual_cta_click', { ...context, cta_position: 'showcase', cta_destination: data.cta.href })}
        >
          {data.cta.label}
        </a>
      </div>
    </section>
  );
};
