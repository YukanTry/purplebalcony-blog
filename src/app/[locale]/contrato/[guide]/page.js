import '@/styles/pages/article.css';
import { guideRoute } from '@/components/guides/ClusterArticle';

// Cluster 1 guides in Spanish (/es/contrato/<slug>) and European Portuguese (/contrato/<slug>, served from /pt).
// English lives in /en/agreement/. Unknown slugs, other locales and, in production, guides still under review
// get src/app/global-not-found.js.
const route = guideRoute(['es', 'pt']);

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
