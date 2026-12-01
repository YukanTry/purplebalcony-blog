import '@/styles/pages/article.css';
import { commercialRoute } from '@/components/guides/ClusterArticle';

// Commercial articles in Spanish (/es/inversion-inmobiliaria/<slug>). The Portuguese ones live in
// /investimento-imobiliario/. Unknown slugs and, in production, articles still under review get the 404.
const route = commercialRoute('es');

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
