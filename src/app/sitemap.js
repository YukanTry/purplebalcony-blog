import { LOCALES } from '@/i18n/config';
import { ARTICLES } from '@/content/articles';
import { GUIDES, guidePath, isGuideApproved } from '@/content/guides';
import { COMMERCIAL_ARTICLES, commercialPath } from '@/content/commercial';
import { LIQUIDATION_TOOL, toolPath } from '@/content/tools';
import { absoluteUrl, languageAlternates } from '@/lib/seo';

// Indexable pages only: the blog index and its articles (the 404 is noindex and stays out).
const PAGES = [
  { path: '/', changeFrequency: 'weekly', priority: 1 },
  ...ARTICLES.map((a) => ({ path: `/${a.slug}`, changeFrequency: 'monthly', priority: 0.8, lastModified: a.modified })),
];

// Cluster 1 guides and the Comodín 01 calculator: Spanish only, and only once approved.
const spanishEntry = (path, modified) => {
  const url = absoluteUrl('es', path);
  return { url, changeFrequency: 'monthly', priority: 0.7, lastModified: modified, alternates: { languages: { es: url } } };
};
const guideEntries = () => [
  ...GUIDES.filter(isGuideApproved).map((g) => spanishEntry(guidePath(g), g.modified)),
  ...COMMERCIAL_ARTICLES.filter(isGuideApproved).map((a) => spanishEntry(commercialPath(a), a.modified)),
  ...(isGuideApproved(LIQUIDATION_TOOL) ? [spanishEntry(toolPath(LIQUIDATION_TOOL), LIQUIDATION_TOOL.modified)] : []),
];

// One <url> per locale, each listing every language version (hreflang) plus x-default.
const sitemap = () => [
  ...PAGES.flatMap(({ path, ...entry }) => LOCALES.map((locale) => ({
    url: absoluteUrl(locale, path),
    ...entry,
    alternates: { languages: languageAlternates(path) },
  }))),
  ...guideEntries(),
];

export default sitemap;
