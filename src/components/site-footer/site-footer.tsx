import type { Theme, SxProps } from '@mui/material/styles';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { SITE } from './site-config';

// ----------------------------------------------------------------------

type Props = {
  /** compact: uma linha discreta para as áreas do sistema (aluno, login). */
  variant?: 'full' | 'compact';
  sx?: SxProps<Theme>;
};

const LEGAL_LINKS = [
  { label: 'Política de Privacidade', href: '/privacidade' },
  { label: 'Termos de Uso', href: '/termos' },
];

function DeveloperCredit() {
  return (
    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
      Desenvolvido por{' '}
      <Link
        href={SITE.developer.url}
        target="_blank"
        rel="noopener noreferrer"
        underline="hover"
        sx={{ fontWeight: 600, color: 'text.primary' }}
      >
        {SITE.developer.name}
      </Link>
    </Typography>
  );
}

export function SiteFooter({ variant = 'full', sx }: Props) {
  const year = new Date().getFullYear();

  if (variant === 'compact') {
    return (
      <Box component="footer" sx={{ py: 2.5, px: 2, ...sx }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={{ xs: 1, sm: 2 }}
          alignItems="center"
          justifyContent="center"
          divider={<Box component="span" sx={{ display: { xs: 'none', sm: 'block' }, color: 'text.disabled' }}>·</Box>}
          sx={{ textAlign: 'center' }}
        >
          <Typography variant="caption" sx={{ color: 'text.disabled' }}>
            © {year} {SITE.name}
          </Typography>
          <Stack direction="row" spacing={2}>
            {LEGAL_LINKS.map((l) => (
              <Link key={l.href} href={l.href} variant="caption" color="text.secondary" underline="hover">
                {l.label}
              </Link>
            ))}
          </Stack>
          <DeveloperCredit />
        </Stack>
      </Box>
    );
  }

  return (
    <Box component="footer" sx={{ borderTop: 1, borderColor: 'divider', bgcolor: 'background.default', ...sx }}>
      <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={{ xs: 4, md: 8 }} justifyContent="space-between">
          <Stack spacing={1.5} sx={{ maxWidth: 360 }}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Box component="img" src="/logo/logo-single.svg" alt="ProEduc" width={32} height={32} />
              <Typography variant="h6" component="p" sx={{ fontWeight: 800 }}>
                {SITE.name}
              </Typography>
            </Stack>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Plataforma de gestão escolar com financeiro, atendimento por WhatsApp, EAD e inteligência artificial em um só lugar.
            </Typography>
          </Stack>

          <Stack direction="row" spacing={{ xs: 6, md: 10 }}>
            <Stack spacing={1.25}>
              <Typography variant="overline" component="p" sx={{ color: 'text.disabled' }}>
                Acesso
              </Typography>
              <Link href="/auth/jwt/sign-in" color="text.primary" underline="hover" variant="body2">
                Painel da escola
              </Link>
              <Link href="/aluno/entrar" color="text.primary" underline="hover" variant="body2">
                Área do aluno
              </Link>
            </Stack>
            <Stack spacing={1.25}>
              <Typography variant="overline" component="p" sx={{ color: 'text.disabled' }}>
                Legal
              </Typography>
              {LEGAL_LINKS.map((l) => (
                <Link key={l.href} href={l.href} color="text.primary" underline="hover" variant="body2">
                  {l.label}
                </Link>
              ))}
              <Link href={`mailto:${SITE.supportEmail}`} color="text.primary" underline="hover" variant="body2">
                {SITE.supportEmail}
              </Link>
            </Stack>
          </Stack>
        </Stack>

        <Divider sx={{ my: 4, borderStyle: 'dashed' }} />

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }}>
          <Typography variant="caption" sx={{ color: 'text.disabled' }}>
            © {year} {SITE.name}. Todos os direitos reservados. Tratamento de dados conforme a LGPD (Lei 13.709/2018).
          </Typography>
          <DeveloperCredit />
        </Stack>
      </Container>
    </Box>
  );
}
