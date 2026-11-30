import type { MetadataRoute } from 'next';

import { SITE } from 'src/components/site-footer';

import { articleHref, HELP_ARTICLES, HELP_CATEGORIES } from 'src/sections/help/help-content';

// ----------------------------------------------------------------------

/** sitemap.xml: só as páginas públicas (as áreas logadas não entram). */
export default function sitemap(): MetadataRoute.Sitemap {
  const legal = new Date('2026-11-30');
  return [
    { url: `${SITE.url}/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE.url}/privacidade`, lastModified: legal, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE.url}/termos`, lastModified: legal, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE.url}/ajuda`, lastModified: legal, changeFrequency: 'weekly', priority: 0.8 },
    ...HELP_CATEGORIES.map((c) => ({ url: `${SITE.url}/ajuda/${c.slug}`, lastModified: legal, changeFrequency: 'monthly' as const, priority: 0.6 })),
    ...HELP_ARTICLES.map((a) => ({ url: `${SITE.url}${articleHref(a)}`, lastModified: legal, changeFrequency: 'monthly' as const, priority: 0.6 })),
  ];
}
