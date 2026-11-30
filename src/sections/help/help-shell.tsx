'use client';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { BrandLogo } from 'src/components/brand';
import { Iconify } from 'src/components/iconify';
import { SiteFooter } from 'src/components/site-footer';

// ----------------------------------------------------------------------

export type Crumb = { label: string; href?: string };

/** Moldura pública da Central de Ajuda: cabeçalho fixo, migalhas e rodapé do site. */
export function HelpShell({ children, crumbs }: { children: React.ReactNode; crumbs?: Crumb[] }) {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
      <Box
        component="header"
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          backdropFilter: 'blur(8px)',
          bgcolor: (t) => `rgba(${t.vars.palette.background.defaultChannel} / 0.8)`,
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg" sx={{ py: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
          <Link href="/" underline="none" aria-label="ProEduc, página inicial" sx={{ display: 'flex', alignItems: 'center' }}>
            <BrandLogo size={30} />
          </Link>
          <Typography
            component="a"
            href="/ajuda"
            variant="subtitle2"
            sx={{ color: 'text.secondary', textDecoration: 'none', pl: 1.5, ml: 0.5, borderLeft: 1, borderColor: 'divider', flex: 1 }}
          >
            Central de Ajuda
          </Typography>
          <Button href="/aluno/entrar" size="small" color="inherit" sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>
            Área do aluno
          </Button>
          <Button href="/auth/jwt/sign-in" size="small" variant="contained" startIcon={<Iconify icon="solar:login-3-bold-duotone" />}>
            Entrar
          </Button>
        </Container>
      </Box>

      <Box component="main" sx={{ flex: 1 }}>
        {!!crumbs?.length && (
          <Container maxWidth="lg" sx={{ pt: 3 }}>
            <Stack component="nav" aria-label="Você está em" direction="row" spacing={0.75} alignItems="center" flexWrap="wrap" sx={{ typography: 'body2' }}>
              {crumbs.map((c, i) => (
                <Stack key={c.label} direction="row" spacing={0.75} alignItems="center">
                  {i > 0 && <Iconify icon="eva:arrow-ios-forward-fill" width={14} sx={{ color: 'text.disabled' }} />}
                  {c.href ? (
                    <Link href={c.href} color="text.secondary" underline="hover">
                      {c.label}
                    </Link>
                  ) : (
                    <Typography variant="body2" component="span" sx={{ color: 'text.primary' }} aria-current="page">
                      {c.label}
                    </Typography>
                  )}
                </Stack>
              ))}
            </Stack>
          </Container>
        )}
        {children}
      </Box>

      <SiteFooter />
    </Box>
  );
}
