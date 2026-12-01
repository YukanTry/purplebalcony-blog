import '@/styles/pages/article.css';
import { GUIDES, findGuide, guidePath, isGuideLive } from '@/content/guides';
import { env } from '@/config/env';
import { ClusterArticle, clusterMetadata } from '@/components/guides/ClusterArticle';

// Cluster 1 guides: Spanish only for now (/es/contrato/<slug>). Unknown slugs, other locales and,
// in production, guides still under legal review get src/app/global-not-found.js.
export const dynamicParams = false;
// Both segments from here: only the Spanish locale has guides.
export const generateStaticParams = () => GUIDES
  .filter((g) => isGuideLive(g, env.VERCEL_ENV))
  .map((g) => ({ locale: 'es', guide: g.slug }));

export const generateMetadata = async ({ params }) => {
  const guide = findGuide((await params).guide);
  return guide ? clusterMetadata(guide, guidePath(guide)) : {};
};

const GuidePage = async ({ params }) => {
  const guide = findGuide((await params).guide);
  return (
    <ClusterArticle
      entry={guide}
      id={guide.n}
      path={guidePath(guide)}
      kicker="El contrato y sus impuestos"
      label={`Purple Balcony · Guía ${guide.n}`}
      withPillar
    />
  );
};

export default GuidePage;
