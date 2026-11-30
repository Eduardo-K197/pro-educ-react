import type { Metadata } from 'next';

import { SITE } from 'src/components/site-footer';

import { FAQ } from 'src/sections/landing/landing-faq';
import { LandingView } from 'src/sections/landing/landing-view';

// ----------------------------------------------------------------------

export const metadata: Metadata = {
  title: { absolute: 'ProEduc — Sistema de gestão escolar com financeiro, WhatsApp, EAD e IA' },
  description:
    'Sistema de gestão escolar completo: matrículas, turmas, notas, financeiro escolar com boletos e Pix, CRM e atendimento pelo WhatsApp, EAD com área do aluno e inteligência artificial. Conforme a LGPD.',
  keywords: [
    'gestão escolar',
    'sistema de gestão escolar',
    'software escolar',
    'financeiro escolar',
    'boleto escolar',
    'CRM para escolas',
    'WhatsApp para escolas',
    'EAD',
    'plataforma EAD',
    'área do aluno',
    'inteligência artificial na educação',
    'tutor com IA',
    'LGPD escolas',
  ],
  alternates: { canonical: '/' },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/logo/logo-full.png`,
      email: SITE.supportEmail,
    },
    {
      '@type': 'SoftwareApplication',
      name: SITE.name,
      url: SITE.url,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web, Android, iOS',
      inLanguage: 'pt-BR',
      description: SITE.description,
      publisher: { '@id': `${SITE.url}/#organization` },
      author: { '@type': 'Person', name: SITE.developer.name, url: SITE.developer.url },
      featureList: ['Gestão escolar', 'Financeiro escolar', 'Atendimento pelo WhatsApp', 'Inteligência artificial', 'EAD e área do aluno', 'Captação e retenção'],
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
};

export default function RootPage() {
  return (
    <>
      {/* eslint-disable-next-line react/no-danger -- JSON-LD estático (SEO) */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <LandingView />
    </>
  );
}
