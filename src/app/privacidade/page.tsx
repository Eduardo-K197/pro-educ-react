import type { Metadata } from 'next';

import { SITE } from 'src/components/site-footer';

import { PRIVACY } from 'src/sections/legal/legal-content';
import { LegalPageView } from 'src/sections/legal/legal-page-view';

// ----------------------------------------------------------------------

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description:
    'Como o ProEduc e as instituições de ensino tratam dados de alunos, responsáveis e professores conforme a LGPD: finalidades, IA, segurança e direitos do titular.',
  alternates: { canonical: '/privacidade' },
  openGraph: { title: 'Política de Privacidade | ProEduc', url: `${SITE.url}/privacidade`, type: 'article' },
};

export default function Page() {
  return <LegalPageView doc={PRIVACY} />;
}
