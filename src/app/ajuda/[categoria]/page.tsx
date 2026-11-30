import type { Metadata } from 'next';

import { notFound } from 'next/navigation';

import { SITE } from 'src/components/site-footer';

import { HelpCategoryView } from 'src/sections/help/help-category-view';
import { articlesOf, getCategory, HELP_CATEGORIES } from 'src/sections/help/help-content';

// ----------------------------------------------------------------------

type Props = { params: { categoria: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return HELP_CATEGORIES.map((c) => ({ categoria: c.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const c = getCategory(params.categoria);
  if (!c) return {};
  return {
    title: `${c.title} — Central de Ajuda`,
    description: `${c.description} ${articlesOf(c.slug).length} guias do ProEduc.`,
    alternates: { canonical: `/ajuda/${c.slug}` },
    openGraph: { title: `${c.title} | Central de Ajuda ProEduc`, url: `${SITE.url}/ajuda/${c.slug}`, type: 'website' },
  };
}

export default function Page({ params }: Props) {
  const c = getCategory(params.categoria);
  if (!c) notFound();
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Central de Ajuda', item: `${SITE.url}/ajuda` },
      { '@type': 'ListItem', position: 2, name: c.title, item: `${SITE.url}/ajuda/${c.slug}` },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <HelpCategoryView slug={c.slug} />
    </>
  );
}
