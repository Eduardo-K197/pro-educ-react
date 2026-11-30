import type { Metadata } from 'next';

import { SITE } from 'src/components/site-footer';

import { TERMS } from 'src/sections/legal/legal-content';
import { LegalPageView } from 'src/sections/legal/legal-page-view';

// ----------------------------------------------------------------------

export const metadata: Metadata = {
  title: 'Termos de Uso',
  description:
    'Regras de uso do ProEduc: conta, conduta e respeito nos comentários, conteúdo das aulas, uso do Tutor IA, responsabilidades e foro.',
  alternates: { canonical: '/termos' },
  openGraph: { title: 'Termos de Uso | ProEduc', url: `${SITE.url}/termos`, type: 'article' },
};

export default function Page() {
  return <LegalPageView doc={TERMS} />;
}
