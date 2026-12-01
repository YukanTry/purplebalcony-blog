import '@/styles/pages/article.css';
import { guideRoute } from '@/components/guides/ClusterArticle';

// Cluster 1 guides in English (/en/agreement/<slug>). Spanish and Portuguese live in /contrato/. Unknown slugs,
// other locales and, in production, guides still under review get src/app/global-not-found.js.
const route = guideRoute(['en']);

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
