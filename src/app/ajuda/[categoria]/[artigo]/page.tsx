import type { Metadata } from 'next';

import { notFound } from 'next/navigation';

import { SITE } from 'src/components/site-footer';

import { HelpArticleView } from 'src/sections/help/help-article-view';
import { videoUrls, getArticle, getCategory, articleHref, HELP_ARTICLES } from 'src/sections/help/help-content';

// ----------------------------------------------------------------------

type Props = { params: { categoria: string; artigo: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return HELP_ARTICLES.map((a) => ({ categoria: a.category, artigo: a.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const a = getArticle(params.categoria, params.artigo);
  if (!a) return {};
  const url = `${SITE.url}${articleHref(a)}`;
  const poster = a.video ? `${SITE.url}${videoUrls(a.video.slug).poster}` : undefined;
  return {
    title: a.title,
    description: a.summary,
    alternates: { canonical: articleHref(a) },
    openGraph: {
      title: `${a.title} | Central de Ajuda ProEduc`,
      description: a.summary,
      url,
      type: 'article',
      ...(poster ? { images: [{ url: poster, width: 1280, height: 720, alt: a.title }] } : {}),
      ...(a.video ? { videos: [{ url: `${SITE.url}${videoUrls(a.video.slug).src}`, type: 'video/mp4', width: 1280, height: 720 }] } : {}),
    },
  };
}

export default function Page({ params }: Props) {
  const a = getArticle(params.categoria, params.artigo);
  const c = getCategory(params.categoria);
  if (!a || !c) notFound();
  const url = `${SITE.url}${articleHref(a)}`;

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Central de Ajuda', item: `${SITE.url}/ajuda` },
        { '@type': 'ListItem', position: 2, name: c.title, item: `${SITE.url}/ajuda/${c.slug}` },
        { '@type': 'ListItem', position: 3, name: a.title, item: url },
      ],
    },
  ];
  if (a.steps?.length) {
    graph.push({
      '@type': 'HowTo',
      name: a.title,
      description: a.summary,
      totalTime: `PT${a.minutes}M`,
      step: a.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.text, url: `${url}#passo-a-passo` })),
    });
  }
  if (a.video) {
    const v = videoUrls(a.video.slug);
    graph.push({
      '@type': 'VideoObject',
      name: a.title,
      description: a.summary,
      thumbnailUrl: `${SITE.url}${v.poster}`,
      contentUrl: `${SITE.url}${v.src}`,
      uploadDate: '2026-11-30',
      inLanguage: 'pt-BR',
    });
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }} />
      <HelpArticleView category={c.slug} slug={a.slug} />
    </>
  );
}
