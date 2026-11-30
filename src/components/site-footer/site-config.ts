import { CONFIG } from 'src/config-global';

// ----------------------------------------------------------------------

/** Dados públicos do site (SEO, rodapé e páginas legais). */
export const SITE = {
  name: 'ProEduc',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://proeduc.ellutech.com.br').replace(/\/+$/, ''),
  description:
    'ProEduc é a plataforma de gestão escolar completa: alunos, turmas, notas, financeiro escolar com boletos, atendimento por WhatsApp (CRM), EAD com área do aluno e inteligência artificial.',
  supportEmail: CONFIG.ui.supportEmail,
  /**
   * Indexação no Google só em produção: defina NEXT_PUBLIC_INDEXABLE=true no
   * ambiente de produção. Sem ela (homolog/dev), robots.txt bloqueia tudo e as
   * páginas saem com noindex.
   */
  indexable: process.env.NEXT_PUBLIC_INDEXABLE === 'true',
  developer: {
    name: 'Eduardo Silva',
    url: 'https://www.linkedin.com/in/eduardo-silva-39a86a228/',
  },
  legalVersion: '2026-11-30',
  legalUpdatedAt: '30/11/2026',
};
