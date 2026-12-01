import { HTML_LANG, localePath } from '@/i18n/config';
import { articlesMessages } from '@/i18n/messages/articles';
import { commonMessages } from '@/i18n/messages/common';
import { GUIDES, guidePath, isGuideApproved, isGuideLive } from '@/content/guides';
import { COMMERCIAL_ARTICLES, commercialPath } from '@/content/commercial';
import { LIQUIDATION_TOOL, toolPath } from '@/content/tools';
import { env } from '@/config/env';
import { buildMetadata, absoluteUrl, SITE_URL } from '@/lib/seo';
import { breadcrumbs, wwwUrl, ORGANIZATION_ID } from '@/lib/organization';
import { JsonLd } from '@/components/seo/JsonLd';
import { FixedCta } from '@/components/layout/FixedCta';
import { GuideBody } from '@/components/guides/GuideBody';

// Shared page for the Spanish editorial pages: cluster 1 guides (/es/contrato/<slug>) and the commercial
// articles (/es/inversion-inmobiliaria/<slug>). Same publication gate for both (see isGuideLive).
const LOCALE = 'es';
const PILLAR_PATH = '/artigo-contrato-associacao-participacao';

// Path of a page (guide number, or commercial article id such as 'C01') only while it is live here; null
// otherwise, so no link ever points to an unpublished page.
export const liveClusterHref = (key) => {
  const isGuide = typeof key === 'number';
  const target = isGuide ? GUIDES.find((g) => g.n === key) : COMMERCIAL_ARTICLES.find((a) => a.id === key);
  if (!target || !isGuideLive(target, env.VERCEL_ENV)) return null;
  return localePath(LOCALE, isGuide ? guidePath(target) : commercialPath(target));
};

export const clusterMetadata = (entry, path) => {
  const t = entry[LOCALE];
  const metadata = buildMetadata({ locale: LOCALE, path, type: 'article', title: t.title, description: t.description, index: isGuideApproved(entry) });
  const url = absoluteUrl(LOCALE, path);
  return {
    ...metadata,
    // hreflang only for the versions that exist.
    alternates: { canonical: url, languages: { [HTML_LANG[LOCALE]]: url, 'x-default': url } },
    openGraph: { ...metadata.openGraph, publishedTime: entry.published, modifiedTime: entry.modified },
  };
};

const faqSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

// `kicker` and `label` go in the hero; `withPillar` adds the contract pillar to the breadcrumbs (guides only);
// `id` is the guide number or article id used for links and tracking.
export const ClusterArticle = ({ entry, id, path, kicker, label, cluster, withPillar }) => {
  const t = entry[LOCALE];
  const shared = articlesMessages[LOCALE];
  const common = commonMessages[LOCALE];
  const url = absoluteUrl(LOCALE, path);

  const posting = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: t.h1,
    description: t.description,
    url,
    mainEntityOfPage: url,
    image: `${SITE_URL}/og-image.jpg`,
    inLanguage: HTML_LANG[LOCALE],
    datePublished: entry.published,
    dateModified: entry.modified,
    isPartOf: { '@type': 'Blog', '@id': `${SITE_URL}/#blog`, url: absoluteUrl(LOCALE, '/') },
    author: { '@type': 'Organization', '@id': ORGANIZATION_ID, name: 'Purple Balcony', url: wwwUrl('/') },
    publisher: { '@type': 'Organization', '@id': ORGANIZATION_ID, name: 'Purple Balcony', url: wwwUrl('/') },
    ...(t.sources.length ? { citation: t.sources.map((s) => s.label) } : {}),
  };

  return (
    <main id="topo">
      <JsonLd data={posting} />
      {t.faqs.length > 0 && <JsonLd data={faqSchema(t.faqs)} />}
      <JsonLd data={breadcrumbs([
        { name: common.home, url: wwwUrl('/') },
        { name: common.blog, url: absoluteUrl(LOCALE, '/') },
        ...(withPillar ? [{ name: shared.cards.contract.title, url: absoluteUrl(LOCALE, PILLAR_PATH) }] : []),
        { name: t.h1, url },
      ])} />
      <section className="hero hero-pagina hero-artigo" aria-labelledby="h-hero">
        <div className="wrap hero-texto">
          <p className="pilula-link pilula-texto">{kicker}</p>
          <h1 id="h-hero">{t.h1}</h1>
          <p className="meta-artigo">{label}</p>
        </div>
      </section>
      <GuideBody
        locale={LOCALE}
        shared={shared}
        t={t}
        n={id}
        path={path}
        cluster={cluster}
        toolHref={isGuideLive(LIQUIDATION_TOOL, env.VERCEL_ENV) ? localePath(LOCALE, toolPath(LIQUIDATION_TOOL)) : null}
        guideHref={liveClusterHref}
      />
      <FixedCta label={common.investNow} />
    </main>
  );
};
