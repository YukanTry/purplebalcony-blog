import '@/styles/pages/article.css';
import { commercialRoute } from '@/components/guides/ClusterArticle';

// Commercial articles in European Portuguese (/investimento-imobiliario/<slug>, served from /pt). The Spanish ones
// live in /es/inversion-inmobiliaria/. Unknown slugs and, in production, articles still under review get the 404.
const route = commercialRoute('pt');

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
