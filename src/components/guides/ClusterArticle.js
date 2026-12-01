import { notFound } from 'next/navigation';
import { HTML_LANG, localePath } from '@/i18n/config';
import { articlesMessages } from '@/i18n/messages/articles';
import { commonMessages } from '@/i18n/messages/common';
import { GUIDE_UI } from '@/i18n/messages/guideUi';
import { GUIDES, GUIDE_LOCALES, findGuide, guidePath, isGuideApproved, isGuideLive, slugOf } from '@/content/guides';
import { COMMERCIAL_ARTICLES, commercialPath, findCommercial } from '@/content/commercial';
import { LIQUIDATION_TOOL, toolPath } from '@/content/tools';
import { env } from '@/config/env';
import { buildMetadata, absoluteUrl, SITE_URL } from '@/lib/seo';
import { breadcrumbs, wwwUrl, ORGANIZATION_ID } from '@/lib/organization';
import { JsonLd } from '@/components/seo/JsonLd';
import { FixedCta } from '@/components/layout/FixedCta';
import { GuideBody } from '@/components/guides/GuideBody';

// Shared page for the editorial pages in Spanish and European Portuguese: cluster 1 guides (/es/contrato/<slug>,
// /contrato/<slug>) and the commercial articles (/es/inversion-inmobiliaria/<slug>, /investimento-imobiliario/<slug>).
// Same publication gate for every language (see isGuideLive).
const PILLAR_PATH = '/artigo-contrato-associacao-participacao';
const hasLocale = (entry, locale) => locale === 'es' || Boolean(entry[locale]);

// Path of a page (guide number, or commercial article id such as 'C01') in this language, only while it is live
// and translated; null otherwise, so no link ever points to an unpublished or missing page.
export const liveClusterHref = (locale) => (key) => {
  const isGuide = typeof key === 'number';
  const target = isGuide ? GUIDES.find((g) => g.n === key) : COMMERCIAL_ARTICLES.find((a) => a.id === key);
  if (!target || !hasLocale(target, locale) || !isGuideLive(target, env.VERCEL_ENV)) return null;
  return localePath(locale, isGuide ? guidePath(target, locale) : commercialPath(target, locale));
};

// The language versions of an entry, as absolute URLs (hreflang); x-default is Portuguese when it exists.
const versions = (entry, pathOf) => {
  const urls = Object.fromEntries(GUIDE_LOCALES.filter((l) => hasLocale(entry, l)).map((l) => [l, absoluteUrl(l, pathOf(entry, l))]));
  return { urls, languages: { ...Object.fromEntries(Object.entries(urls).map(([l, u]) => [HTML_LANG[l], u])), 'x-default': urls.pt ?? urls.es } };
};

export const clusterMetadata = (entry, locale, pathOf) => {
  const t = entry[locale];
  const path = pathOf(entry, locale);
  const metadata = buildMetadata({ locale, path, type: 'article', title: t.title, description: t.description, index: isGuideApproved(entry) });
  return {
    ...metadata,
    // hreflang only for the versions that exist.
    alternates: { canonical: absoluteUrl(locale, path), languages: versions(entry, pathOf).languages },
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
export const ClusterArticle = ({ entry, id, locale, pathOf, kicker, label, cluster, withPillar }) => {
  const t = entry[locale];
  const shared = articlesMessages[locale];
  const common = commonMessages[locale];
  const path = pathOf(entry, locale);
  const url = absoluteUrl(locale, path);

  const posting = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: t.h1,
    description: t.description,
    url,
    mainEntityOfPage: url,
    image: `${SITE_URL}/og-image.jpg`,
    inLanguage: HTML_LANG[locale],
    datePublished: entry.published,
    dateModified: entry.modified,
    isPartOf: { '@type': 'Blog', '@id': `${SITE_URL}/#blog`, url: absoluteUrl(locale, '/') },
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
        { name: common.blog, url: absoluteUrl(locale, '/') },
        ...(withPillar ? [{ name: shared.cards.contract.title, url: absoluteUrl(locale, PILLAR_PATH) }] : []),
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
        locale={locale}
        shared={shared}
        t={t}
        n={id}
        path={path}
        cluster={cluster}
        // The calculator page exists in Spanish only for now.
        toolHref={locale === 'es' && isGuideLive(LIQUIDATION_TOOL, env.VERCEL_ENV) ? localePath(locale, toolPath(LIQUIDATION_TOOL)) : null}
        guideHref={liveClusterHref(locale)}
      />
      <FixedCta label={common.investNow} />
    </main>
  );
};

// Guide route for the languages served by one folder (/contrato: es and pt; /agreement: en).
export const guideRoute = (locales) => ({
  generateStaticParams: () => GUIDES
    .filter((g) => isGuideLive(g, env.VERCEL_ENV))
    .flatMap((g) => locales.filter((l) => slugOf(g, l)).map((locale) => ({ locale, guide: slugOf(g, locale) }))),
  generateMetadata: async ({ params }) => {
    const { locale, guide: slug } = await params;
    const guide = locales.includes(locale) ? findGuide(slug, locale) : null;
    return guide ? clusterMetadata(guide, locale, guidePath) : {};
  },
  Page: async ({ params }) => {
    const { locale, guide: slug } = await params;
    const guide = locales.includes(locale) ? findGuide(slug, locale) : null;
    if (!guide) notFound();
    return (
      <ClusterArticle
        entry={guide}
        id={guide.n}
        locale={locale}
        pathOf={guidePath}
        kicker={GUIDE_UI[locale].contractKicker}
        label={`Purple Balcony · ${GUIDE_UI[locale].guide} ${guide.n}`}
        withPillar
      />
    );
  },
});

// Commercial article route for one language (each language has its own folder name).
export const commercialRoute = (locale) => ({
  generateStaticParams: () => COMMERCIAL_ARTICLES
    .filter((a) => hasLocale(a, locale) && isGuideLive(a, env.VERCEL_ENV))
    .map((a) => ({ locale, article: locale === 'es' ? a.slug : a[locale].slug })),
  generateMetadata: async ({ params }) => {
    const article = findCommercial((await params).article, locale);
    return article ? clusterMetadata(article, locale, commercialPath) : {};
  },
  Page: async ({ params }) => {
    const article = findCommercial((await params).article, locale);
    if (!article) notFound();
    return (
      <ClusterArticle
        entry={article}
        id={article.id}
        locale={locale}
        pathOf={commercialPath}
        kicker={GUIDE_UI[locale].commercialKicker}
        label="Purple Balcony"
        cluster="inversion-inmobiliaria"
      />
    );
  },
});
