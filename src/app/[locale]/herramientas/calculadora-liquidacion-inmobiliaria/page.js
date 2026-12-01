import '@/styles/pages/article.css';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { HTML_LANG, localePath } from '@/i18n/config';
import { articlesMessages } from '@/i18n/messages/articles';
import { commonMessages } from '@/i18n/messages/common';
import { LIQUIDATION_TOOL as TOOL, toolPath } from '@/content/tools';
import { GUIDES, guidePath, isGuideApproved, isGuideLive } from '@/content/guides';
import { env } from '@/config/env';
import { buildMetadata, absoluteUrl, SITE_URL } from '@/lib/seo';
import { breadcrumbs, wwwUrl, ORGANIZATION_ID } from '@/lib/organization';
import { JsonLd } from '@/components/seo/JsonLd';
import { FixedCta } from '@/components/layout/FixedCta';
import { LiquidationCalculator } from '@/components/tools/LiquidationCalculator';

// Comodín 01: Spanish only for now (/es/herramientas/...). Other locales, and production while the page is
// pending approval, get src/app/global-not-found.js.
const LOCALE = 'es';
const t = TOOL.es;
const PATH = toolPath(TOOL);
const url = absoluteUrl(LOCALE, PATH);
const isServed = (locale) => locale === LOCALE && isGuideLive(TOOL, env.VERCEL_ENV);

export const generateMetadata = async ({ params }) => {
  const { locale } = await params;
  if (!isServed(locale)) return {};
  const metadata = buildMetadata({ locale: LOCALE, path: PATH, title: t.title, description: t.description, index: isGuideApproved(TOOL) });
  return { ...metadata, alternates: { canonical: url, languages: { [HTML_LANG[LOCALE]]: url, 'x-default': url } } };
};

const faqSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

// Only what the page shows: no ratings, prices or user counts.
const appSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: t.h1,
  description: t.description,
  url,
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'Web',
  inLanguage: HTML_LANG[LOCALE],
  isAccessibleForFree: true,
  datePublished: TOOL.published,
  dateModified: TOOL.modified,
  publisher: { '@type': 'Organization', '@id': ORGANIZATION_ID, name: 'Purple Balcony', url: wwwUrl('/') },
};

const CalculatorPage = async ({ params }) => {
  const { locale } = await params;
  if (!isServed(locale)) notFound();
  const shared = articlesMessages[LOCALE];
  const common = commonMessages[LOCALE];
  const guideLinks = t.closing.guideLinks
    .map(({ n, label }) => ({ guide: GUIDES.find((g) => g.n === n), label }))
    .filter(({ guide }) => guide && isGuideLive(guide, env.VERCEL_ENV));

  return (
    <main id="topo">
      <JsonLd data={appSchema} />
      <JsonLd data={faqSchema(t.faqs)} />
      <JsonLd data={breadcrumbs([
        { name: common.home, url: wwwUrl('/') },
        { name: common.blog, url: absoluteUrl(LOCALE, '/') },
        { name: t.h1, url },
      ])} />
      <section className="hero hero-pagina hero-artigo" aria-labelledby="h-hero">
        <div className="wrap hero-texto">
          <p className="pilula-link pilula-texto">Herramientas</p>
          <h1 id="h-hero">{t.h1}</h1>
          <p className="meta-artigo">Purple Balcony · Herramienta ilustrativa</p>
        </div>
      </section>
      {/* The legal note goes once, at the end; the calculator sits right after the intro. */}
      <section className="sec sec-intro" aria-label={shared.articleAria}>
        <div className="wrap">
          <div className="texto">
            <Link className="voltar" href={localePath(LOCALE, '/')}>{shared.backToBlog}</Link>
            {t.intro.map((p, i) => <p key={p} className={i === 0 ? 'lead' : undefined}>{p}</p>)}
          </div>
        </div>
      </section>
      <section className="sec sec-calc" aria-label={t.h1}>
        <div className="wrap">
          <LiquidationCalculator variant="standalone" location="standalone" sourcePage={PATH} cta={t.calculatorCta} />
        </div>
      </section>
      <section className="sec sec-pos" aria-label={t.sections[0].h}>
        <div className="wrap">
          <div className="texto">
            {t.sections.map((s) => (
              <section key={s.h} aria-label={s.h}>
                <h2>{s.h}</h2>
                {s.p.map((p) => <p key={p}>{p}</p>)}
                {s.formulas && (
                  <dl className="formulas">
                    {s.formulas.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                  </dl>
                )}
              </section>
            ))}
            <h2>Preguntas frecuentes</h2>
            <dl className="faq">
              {t.faqs.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}
            </dl>
            <h2 id="fim">{t.closing.h}</h2>
            <p>{t.closing.p}</p>
            <p>{t.closing.p2}</p>
            <ul className="guia-links">
              {t.closing.links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
              {guideLinks.map(({ guide, label }) => <li key={guide.slug}><a href={localePath(LOCALE, guidePath(guide))}>{label}</a></li>)}
            </ul>
            <h2>{t.sourcesTitle}</h2>
            <ul className="fontes">
              {t.sources.map((s) => <li key={s.label}>{s.label}<span>. {s.detail}</span></li>)}
            </ul>
          </div>
          <p className="artigo-aviso">{shared.disclaimer}</p>
        </div>
      </section>
      <FixedCta label={common.investNow} />
    </main>
  );
};

export default CalculatorPage;
