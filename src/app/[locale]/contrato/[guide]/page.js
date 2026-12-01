import '@/styles/pages/article.css';
import { HTML_LANG, localePath } from '@/i18n/config';
import { articlesMessages } from '@/i18n/messages/articles';
import { commonMessages } from '@/i18n/messages/common';
import { GUIDES, findGuide, guidePath, isGuideApproved, isGuideLive } from '@/content/guides';
import { LIQUIDATION_TOOL, toolPath } from '@/content/tools';
import { env } from '@/config/env';
import { buildMetadata, absoluteUrl, SITE_URL } from '@/lib/seo';
import { breadcrumbs, wwwUrl, ORGANIZATION_ID } from '@/lib/organization';
import { JsonLd } from '@/components/seo/JsonLd';
import { FixedCta } from '@/components/layout/FixedCta';
import { GuideBody } from '@/components/guides/GuideBody';

// Cluster 1 guides: Spanish only for now (/es/contrato/<slug>). Unknown slugs, other locales and,
// in production, guides still under legal review get src/app/global-not-found.js.
const LOCALE = 'es';
const PILLAR_PATH = '/artigo-contrato-associacao-participacao';

export const dynamicParams = false;
// Both segments from here: only the Spanish locale has guides.
export const generateStaticParams = () => GUIDES
  .filter((g) => isGuideLive(g, env.VERCEL_ENV))
  .map((g) => ({ locale: LOCALE, guide: g.slug }));

const guideUrl = (guide) => absoluteUrl(LOCALE, guidePath(guide));

// Path of guide n only while it is live here; null otherwise (no links to unpublished guides).
const liveGuideHref = (n) => {
  const target = GUIDES.find((g) => g.n === n);
  return target && isGuideLive(target, env.VERCEL_ENV) ? localePath(LOCALE, guidePath(target)) : null;
};

export const generateMetadata = async ({ params }) => {
  const { guide: slug } = await params;
  const guide = findGuide(slug);
  if (!guide) return {};
  const t = guide[LOCALE];
  const metadata = buildMetadata({
    locale: LOCALE,
    path: guidePath(guide),
    type: 'article',
    title: t.title,
    description: t.description,
    index: isGuideApproved(guide),
  });
  const url = guideUrl(guide);
  return {
    ...metadata,
    // hreflang only for the versions that exist.
    alternates: { canonical: url, languages: { [HTML_LANG[LOCALE]]: url, 'x-default': url } },
    openGraph: { ...metadata.openGraph, publishedTime: guide.published, modifiedTime: guide.modified },
  };
};

const faqSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

const GuidePage = async ({ params }) => {
  const { guide: slug } = await params;
  const guide = findGuide(slug);
  const t = guide[LOCALE];
  const shared = articlesMessages[LOCALE];
  const common = commonMessages[LOCALE];
  const url = guideUrl(guide);

  const posting = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: t.h1,
    description: t.description,
    url,
    mainEntityOfPage: url,
    image: `${SITE_URL}/og-image.jpg`,
    inLanguage: HTML_LANG[LOCALE],
    datePublished: guide.published,
    dateModified: guide.modified,
    isPartOf: { '@type': 'Blog', '@id': `${SITE_URL}/#blog`, url: absoluteUrl(LOCALE, '/') },
    author: { '@type': 'Organization', '@id': ORGANIZATION_ID, name: 'Purple Balcony', url: wwwUrl('/') },
    publisher: { '@type': 'Organization', '@id': ORGANIZATION_ID, name: 'Purple Balcony', url: wwwUrl('/') },
    citation: t.sources.map((s) => s.label),
  };

  return (
    <main id="topo">
      <JsonLd data={posting} />
      <JsonLd data={faqSchema(t.faqs)} />
      <JsonLd data={breadcrumbs([
        { name: common.home, url: wwwUrl('/') },
        { name: common.blog, url: absoluteUrl(LOCALE, '/') },
        { name: shared.cards.contract.title, url: absoluteUrl(LOCALE, PILLAR_PATH) },
        { name: t.h1, url },
      ])} />
      <section className="hero hero-pagina hero-artigo" aria-labelledby="h-hero">
        <div className="wrap hero-texto">
          <p className="pilula-link pilula-texto">El contrato y sus impuestos</p>
          <h1 id="h-hero">{t.h1}</h1>
          <p className="meta-artigo">Purple Balcony · Guía {guide.n}</p>
        </div>
      </section>
      <GuideBody
        locale={LOCALE}
        shared={shared}
        t={t}
        n={guide.n}
        path={guidePath(guide)}
        toolHref={isGuideLive(LIQUIDATION_TOOL, env.VERCEL_ENV) ? localePath(LOCALE, toolPath(LIQUIDATION_TOOL)) : null}
        guideHref={liveGuideHref}
      />
      <FixedCta label={common.investNow} />
    </main>
  );
};

export default GuidePage;
