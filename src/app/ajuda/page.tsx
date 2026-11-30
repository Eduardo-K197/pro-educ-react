import type { Metadata } from 'next';

import { SITE } from 'src/components/site-footer';

import { HelpHomeView } from 'src/sections/help/help-home-view';

// ----------------------------------------------------------------------

export const metadata: Metadata = {
  title: 'Central de Ajuda',
  description:
    'Tutoriais em vídeo e passo a passo do ProEduc para alunos, professores, secretaria, financeiro, atendimento por WhatsApp, captação e IA.',
  alternates: { canonical: '/ajuda' },
  openGraph: { title: 'Central de Ajuda | ProEduc', url: `${SITE.url}/ajuda`, type: 'website' },
};

export default function Page() {
  return <HelpHomeView />;
}
