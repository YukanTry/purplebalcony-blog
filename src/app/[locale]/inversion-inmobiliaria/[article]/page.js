import '@/styles/pages/article.css';
import { COMMERCIAL_ARTICLES, commercialPath, findCommercial } from '@/content/commercial';
import { isGuideLive } from '@/content/guides';
import { env } from '@/config/env';
import { ClusterArticle, clusterMetadata } from '@/components/guides/ClusterArticle';

// Commercial articles: Spanish only for now (/es/inversion-inmobiliaria/<slug>). Unknown slugs, other locales and,
// in production, articles still under review get src/app/global-not-found.js.
export const dynamicParams = false;
export const generateStaticParams = () => COMMERCIAL_ARTICLES
  .filter((a) => isGuideLive(a, env.VERCEL_ENV))
  .map((a) => ({ locale: 'es', article: a.slug }));

export const generateMetadata = async ({ params }) => {
  const article = findCommercial((await params).article);
  return article ? clusterMetadata(article, commercialPath(article)) : {};
};

const CommercialArticlePage = async ({ params }) => {
  const article = findCommercial((await params).article);
  return (
    <ClusterArticle
      entry={article}
      id={article.id}
      path={commercialPath(article)}
      kicker="Inversión inmobiliaria"
      label="Purple Balcony"
      cluster="inversion-inmobiliaria"
    />
  );
};

export default CommercialArticlePage;
