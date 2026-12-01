import '@/styles/pages/article.css';
import { commercialRoute } from '@/components/guides/ClusterArticle';

// Commercial articles in English (/en/real-estate-investment/<slug>). Unknown slugs and, in production, articles
// still under review get the 404.
const route = commercialRoute('en');

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
