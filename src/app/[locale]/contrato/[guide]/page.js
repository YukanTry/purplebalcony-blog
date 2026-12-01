import '@/styles/pages/article.css';
import { notFound } from 'next/navigation';
import { GUIDES, GUIDE_LOCALES, findGuide, guidePath, isGuideLive, slugOf } from '@/content/guides';
import { GUIDE_UI } from '@/i18n/messages/guideUi';
import { env } from '@/config/env';
import { ClusterArticle, clusterMetadata } from '@/components/guides/ClusterArticle';

// Cluster 1 guides in Spanish (/es/contrato/<slug>) and European Portuguese (/contrato/<slug>, served from /pt).
// Unknown slugs, other locales and, in production, guides still under review get src/app/global-not-found.js.
export const dynamicParams = false;
// Both segments from here: only Spanish and Portuguese have guides, each with its own slug.
export const generateStaticParams = () => GUIDES
  .filter((g) => isGuideLive(g, env.VERCEL_ENV))
  .flatMap((g) => GUIDE_LOCALES.filter((l) => slugOf(g, l)).map((locale) => ({ locale, guide: slugOf(g, locale) })));

export const generateMetadata = async ({ params }) => {
  const { locale, guide: slug } = await params;
  const guide = findGuide(slug, locale);
  return guide ? clusterMetadata(guide, locale, guidePath) : {};
};

const GuidePage = async ({ params }) => {
  const { locale, guide: slug } = await params;
  const guide = findGuide(slug, locale);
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
};

export default GuidePage;
