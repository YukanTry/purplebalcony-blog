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

// Cluster 1 guides, commercial articles and the Comodín 01 calculator, only once approved: one <url> per language
// version that exists (Spanish, and Portuguese where translated), each listing the others (hreflang).
const clusterEntries = (entry, pathOf) => {
  const urls = Object.fromEntries(['es', 'pt', 'en'].filter((l) => l === 'es' || entry[l]).map((l) => [l, absoluteUrl(l, pathOf(entry, l))]));
  return Object.values(urls).map((url) => ({ url, changeFrequency: 'monthly', priority: 0.7, lastModified: entry.modified, alternates: { languages: urls } }));
};
const guideEntries = () => [
  ...GUIDES.filter(isGuideApproved).flatMap((g) => clusterEntries(g, guidePath)),
  ...COMMERCIAL_ARTICLES.filter(isGuideApproved).flatMap((a) => clusterEntries(a, commercialPath)),
  ...(isGuideApproved(LIQUIDATION_TOOL) ? clusterEntries(LIQUIDATION_TOOL, toolPath) : []),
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
