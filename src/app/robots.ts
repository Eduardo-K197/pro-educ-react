import type { MetadataRoute } from 'next';

import { SITE } from 'src/components/site-footer';

// ----------------------------------------------------------------------

/**
 * robots.txt. Só produção indexa (NEXT_PUBLIC_INDEXABLE=true); homolog/dev
 * bloqueiam tudo para o Google não indexar dados de teste.
 */
export default function robots(): MetadataRoute.Robots {
  if (!SITE.indexable) {
    return { rules: { userAgent: '*', disallow: '/' } };
  }
  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/privacidade', '/termos', '/ajuda', '/docs/videos/'],
      disallow: ['/dashboard', '/aluno', '/auth', '/professor', '/api'],
    },
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
