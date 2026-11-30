'use client';

import { useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import InputAdornment from '@mui/material/InputAdornment';

import { Iconify } from 'src/components/iconify';

import { HelpShell } from './help-shell';
import { videoUrls, articlesOf, articleHref, HELP_ARTICLES, HELP_CATEGORIES } from './help-content';

// ----------------------------------------------------------------------

function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

export function HelpHomeView() {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = normalize(query.trim());
    if (q.length < 2) return [];
    const terms = q.split(/\s+/);
    return HELP_ARTICLES.filter((a) => {
      const hay = normalize([a.title, a.summary, a.perfil, a.module, ...(a.steps ?? []).map((s) => `${s.title} ${s.text}`)].join(' '));
      return terms.every((t) => hay.includes(t));
    }).slice(0, 12);
  }, [query]);

  const popular = HELP_ARTICLES.filter((a) => a.popular && a.video);

  return (
    <HelpShell>
      <Box
        sx={{
          py: { xs: 7, md: 10 },
          textAlign: 'center',
          background: (t) =>
            `radial-gradient(50% 70% at 50% 0%, rgba(${t.vars.palette.primary.mainChannel} / 0.16), transparent 70%), radial-gradient(40% 60% at 85% 20%, rgba(${t.vars.palette.secondary.mainChannel} / 0.12), transparent 70%)`,
        }}
      >
        <Container maxWidth="md">
          <Chip size="small" color="primary" variant="soft" icon={<Iconify icon="solar:play-circle-bold" width={16} />} label="Tutoriais em vídeo e passo a passo" sx={{ mb: 2 }} />
          <Typography variant="h2" component="h1" sx={{ fontWeight: 800, letterSpacing: -1, fontSize: { xs: '2.1rem', md: '3rem' } }}>
            Como podemos ajudar?
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', mt: 1.5, mb: 4 }}>
            Guias do ProEduc para alunos, professores, secretaria, financeiro e gestão.
          </Typography>
          <TextField
            fullWidth
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busque: enviar vídeo, prova, boleto, convite, WhatsApp..."
            inputProps={{ 'aria-label': 'Buscar na Central de Ajuda' }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                </InputAdornment>
              ),
            }}
            sx={{ maxWidth: 640, bgcolor: 'background.paper', borderRadius: 1.5, boxShadow: (t) => t.customShadows?.z8 }}
          />
          {query.trim().length >= 2 && (
            <Card sx={{ maxWidth: 640, mx: 'auto', mt: 1.5, textAlign: 'left' }}>
              {results.length ? (
                results.map((a) => (
                  <CardActionArea key={a.slug} href={articleHref(a)} sx={{ px: 2, py: 1.25 }}>
                    <Typography variant="subtitle2">{a.title}</Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {HELP_CATEGORIES.find((c) => c.slug === a.category)?.title} · {a.summary}
                    </Typography>
                  </CardActionArea>
                ))
              ) : (
                <Typography variant="body2" sx={{ p: 2, color: 'text.secondary' }}>
                  Nada encontrado. Tente outras palavras ou fale com o suporte.
                </Typography>
              )}
            </Card>
          )}
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ pb: { xs: 6, md: 10 } }}>
        <Typography variant="h4" component="h2" sx={{ fontWeight: 700, mb: 3 }}>
          Navegue por tema
        </Typography>
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' } }}>
          {HELP_CATEGORIES.map((c) => (
            <Card key={c.slug} variant="outlined" sx={{ borderRadius: 2, transition: 'transform .2s, box-shadow .2s', '&:hover': { transform: 'translateY(-2px)', boxShadow: (t) => t.customShadows?.z12 } }}>
              <CardActionArea href={`/ajuda/${c.slug}`} sx={{ p: 2.5, height: 1, alignItems: 'flex-start' }}>
                <Stack direction="row" spacing={2}>
                  <Box sx={{ width: 48, height: 48, borderRadius: 1.5, display: 'grid', placeItems: 'center', flexShrink: 0, bgcolor: `${c.color}1F` }}>
                    <Iconify icon={c.icon} width={26} sx={{ color: c.color }} />
                  </Box>
                  <Box>
                    <Typography variant="subtitle1" component="h3">
                      {c.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                      {c.description}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'primary.main', display: 'block', mt: 1 }}>
                      {articlesOf(c.slug).length} artigos
                    </Typography>
                  </Box>
                </Stack>
              </CardActionArea>
            </Card>
          ))}
        </Box>

        <Typography variant="h4" component="h2" sx={{ fontWeight: 700, mt: { xs: 6, md: 8 }, mb: 3 }}>
          Tutoriais em vídeo mais vistos
        </Typography>
        <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' } }}>
          {popular.map((a) => (
            <Card key={a.slug} sx={{ borderRadius: 2 }}>
              <CardActionArea href={articleHref(a)}>
                <Box
                  sx={{
                    position: 'relative',
                    aspectRatio: '16 / 9',
                    background: (t) => `linear-gradient(135deg, rgba(${t.vars.palette.primary.mainChannel} / 0.9), rgba(${t.vars.palette.secondary.mainChannel} / 0.85))`,
                    backgroundImage: `url(${videoUrls(a.video!.slug).poster})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <Box sx={{ width: 52, height: 52, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.92)', display: 'grid', placeItems: 'center' }}>
                    <Iconify icon="solar:play-bold" width={24} sx={{ color: 'primary.main', ml: 0.5 }} />
                  </Box>
                </Box>
                <Box sx={{ p: 2 }}>
                  <Typography variant="subtitle2" component="h3">
                    {a.title}
                  </Typography>
                  <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {a.perfil} · {a.minutes} min
                  </Typography>
                </Box>
              </CardActionArea>
            </Card>
          ))}
        </Box>

        <Card sx={{ mt: { xs: 6, md: 8 }, p: { xs: 3, md: 4 }, borderRadius: 3, bgcolor: 'background.neutral', boxShadow: 'none' }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ sm: 'center' }}>
            <Iconify icon="solar:chat-round-dots-bold-duotone" width={44} sx={{ color: 'primary.main' }} />
            <Box sx={{ flex: 1 }}>
              <Typography variant="h6" component="h2">
                Não encontrou o que procurava?
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Veja as <Link href="/ajuda/primeiros-passos/duvidas-frequentes">dúvidas frequentes</Link> ou fale com o suporte da sua escola.
              </Typography>
            </Box>
          </Stack>
        </Card>
      </Container>
    </HelpShell>
  );
}
