import type { MetadataRoute } from 'next';

import { SITE } from 'src/components/site-footer';

// ----------------------------------------------------------------------

/** sitemap.xml: só as páginas públicas (as áreas logadas não entram). */
export default function sitemap(): MetadataRoute.Sitemap {
  const legal = new Date('2026-11-30');
  return [
    { url: `${SITE.url}/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE.url}/privacidade`, lastModified: legal, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE.url}/termos`, lastModified: legal, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
