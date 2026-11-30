'use client';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Link from '@mui/material/Link';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';
import { SITE, SiteFooter } from 'src/components/site-footer';

import type { LegalDoc } from './legal-content';

// ----------------------------------------------------------------------

/** Página legal pública (Privacidade / Termos): leitura confortável, sumário com âncoras. */
export function LegalPageView({ doc }: { doc: LegalDoc }) {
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
        <Container maxWidth="md" sx={{ py: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
          <Link href="/" underline="none" color="text.primary" sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: 1 }}>
            <Box component="img" src="/logo/logo-single.svg" alt="ProEduc" width={28} height={28} />
            <Typography variant="subtitle1" component="span" sx={{ fontWeight: 800 }}>
              {SITE.name}
            </Typography>
          </Link>
          <Button href={doc.other.href} size="small" color="inherit">
            {doc.other.label}
          </Button>
        </Container>
      </Box>

      <Box component="main" sx={{ flex: 1 }}>
        <Box
          sx={{
            py: { xs: 6, md: 9 },
            background: (t) =>
              `radial-gradient(60% 80% at 50% 0%, rgba(${t.vars.palette.primary.mainChannel} / 0.12), transparent 70%)`,
          }}
        >
          <Container maxWidth="md">
            <Chip size="small" color="primary" variant="soft" label={`Versão ${SITE.legalVersion}`} sx={{ mb: 2 }} />
            <Typography variant="h2" component="h1" sx={{ fontWeight: 800, fontSize: { xs: '2rem', md: '2.75rem' }, letterSpacing: -0.5 }}>
              {doc.title}
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', mt: 2, maxWidth: 640 }}>
              {doc.intro}
            </Typography>
            <Typography variant="caption" sx={{ display: 'block', mt: 2, color: 'text.disabled' }}>
              Última atualização: {SITE.legalUpdatedAt}
            </Typography>
          </Container>
        </Box>

        <Container maxWidth="md" sx={{ pb: { xs: 6, md: 10 } }}>
          <Card variant="outlined" component="nav" aria-label="Sumário" sx={{ p: { xs: 2, sm: 3 }, mb: 5, borderRadius: 2 }}>
            <Typography variant="overline" component="p" sx={{ color: 'text.disabled', mb: 1 }}>
              Sumário
            </Typography>
            <Box component="ol" sx={{ m: 0, pl: 2.5, columns: { sm: 2 }, columnGap: 4, '& li': { mb: 0.75, breakInside: 'avoid' } }}>
              {doc.sections.map((s) => (
                <li key={s.id}>
                  <Link href={`#${s.id}`} underline="hover" color="text.primary" variant="body2">
                    {s.title}
                  </Link>
                </li>
              ))}
            </Box>
          </Card>

          <Stack spacing={5}>
            {doc.sections.map((s, i) => (
              <Box key={s.id} component="section" id={s.id} sx={{ scrollMarginTop: 88 }}>
                <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 1.5 }}>
                  {i + 1}. {s.title}
                </Typography>
                <Stack spacing={1.5} sx={{ typography: 'body1', color: 'text.primary', lineHeight: 1.75 }}>
                  {s.blocks.map((b, j) =>
                    typeof b === 'string' ? (
                      <Typography key={j} variant="body1" sx={{ lineHeight: 1.75 }}>
                        {b}
                      </Typography>
                    ) : (
                      <Box key={j} component="ul" sx={{ m: 0, pl: 3, '& li': { mb: 0.75, lineHeight: 1.7 } }}>
                        {b.list.map((item) => (
                          <li key={item}>
                            <Typography variant="body1" component="span" sx={{ lineHeight: 1.7 }}>
                              {item}
                            </Typography>
                          </li>
                        ))}
                      </Box>
                    )
                  )}
                </Stack>
              </Box>
            ))}
          </Stack>

          <Card sx={{ mt: 6, p: { xs: 2.5, sm: 3 }, borderRadius: 2, bgcolor: 'background.neutral', boxShadow: 'none' }}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ sm: 'center' }}>
              <Iconify icon="solar:shield-check-bold-duotone" width={40} sx={{ color: 'primary.main', flexShrink: 0 }} />
              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle1">Dúvidas sobre seus dados?</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Fale com a sua instituição de ensino ou com o encarregado de dados do ProEduc.
                </Typography>
              </Box>
              <Button variant="contained" href={`mailto:${SITE.supportEmail}`} startIcon={<Iconify icon="solar:letter-bold" />}>
                {SITE.supportEmail}
              </Button>
            </Stack>
          </Card>
        </Container>
      </Box>

      <SiteFooter />
    </Box>
  );
}
