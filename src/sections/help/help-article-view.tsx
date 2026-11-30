'use client';

import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

import { HelpShell } from './help-shell';
import { HelpVideo } from './help-video';
import { neighbors, getArticle, findArticle, getCategory, articleHref } from './help-content';

// ----------------------------------------------------------------------

function Feedback({ slug }: { slug: string }) {
  const key = `proeduc-help-feedback:${slug}`;
  const [answer, setAnswer] = useState<string | null>(null);

  useEffect(() => {
    try {
      setAnswer(localStorage.getItem(key));
    } catch {
      setAnswer(null);
    }
  }, [key]);

  const vote = (v: 'sim' | 'nao') => {
    setAnswer(v);
    try {
      localStorage.setItem(key, v);
    } catch {
      /* navegador sem armazenamento: só não lembra */
    }
  };

  return (
    <Card variant="outlined" sx={{ p: 2.5, borderRadius: 2, mt: 5 }}>
      {answer ? (
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {answer === 'sim' ? 'Que bom que ajudou! 🎉' : 'Obrigado pelo retorno. Fale com o suporte da sua escola se ainda tiver dúvidas.'}
        </Typography>
      ) : (
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} alignItems={{ sm: 'center' }}>
          <Typography variant="subtitle2" sx={{ flex: 1 }}>
            Este artigo ajudou?
          </Typography>
          <Stack direction="row" spacing={1}>
            <Button size="small" variant="outlined" startIcon={<Iconify icon="solar:like-bold" />} onClick={() => vote('sim')}>
              Sim
            </Button>
            <Button size="small" variant="outlined" color="inherit" startIcon={<Iconify icon="solar:dislike-bold" />} onClick={() => vote('nao')}>
              Não
            </Button>
          </Stack>
        </Stack>
      )}
    </Card>
  );
}

export function HelpArticleView({ category, slug }: { category: string; slug: string }) {
  const article = getArticle(category, slug)!;
  const cat = getCategory(category)!;
  const { prev, next } = neighbors(article);
  const related = (article.related ?? []).map(findArticle).filter(Boolean);

  const toc = [
    ...(article.steps?.length ? [{ id: 'passo-a-passo', label: 'Passo a passo' }] : []),
    ...(article.sections ?? []).map((s, i) => ({ id: `secao-${i + 1}`, label: s.title })),
    ...(article.tips?.length ? [{ id: 'dicas', label: 'Dicas e observações' }] : []),
  ];

  return (
    <HelpShell crumbs={[{ label: 'Central de Ajuda', href: '/ajuda' }, { label: cat.title, href: `/ajuda/${cat.slug}` }, { label: article.title }]}>
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        <Box sx={{ display: 'grid', gap: { xs: 4, md: 6 }, gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) 260px' } }}>
          <Box component="article">
            <Stack direction="row" spacing={1} sx={{ mb: 2 }} flexWrap="wrap" useFlexGap>
              <Chip size="small" variant="soft" icon={<Iconify icon={cat.icon} width={16} />} label={cat.title} />
              <Chip size="small" variant="soft" label={article.perfil} />
              <Chip size="small" variant="outlined" label={`${article.minutes} min`} />
            </Stack>
            <Typography variant="h3" component="h1" sx={{ fontWeight: 800, letterSpacing: -0.5, fontSize: { xs: '1.8rem', md: '2.4rem' } }}>
              {article.title}
            </Typography>
            <Typography variant="body1" sx={{ color: 'text.secondary', mt: 1.5, mb: 3 }}>
              {article.intro ?? article.summary}
            </Typography>

            {article.video && (
              <Box sx={{ mb: 5 }}>
                <HelpVideo slug={article.video.slug} title={article.title} />
              </Box>
            )}

            {!!article.steps?.length && (
              <Box component="section" id="passo-a-passo" sx={{ scrollMarginTop: 88 }}>
                <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 2.5 }}>
                  Passo a passo
                </Typography>
                <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0 }}>
                  {article.steps.map((s, i) => (
                    <Box component="li" key={s.title} sx={{ display: 'flex', gap: 2, pb: 3, position: 'relative' }}>
                      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <Box
                          sx={{
                            width: 34,
                            height: 34,
                            borderRadius: '50%',
                            display: 'grid',
                            placeItems: 'center',
                            fontWeight: 700,
                            bgcolor: 'primary.main',
                            color: 'primary.contrastText',
                            flexShrink: 0,
                          }}
                        >
                          {i + 1}
                        </Box>
                        {i < article.steps!.length - 1 && <Box sx={{ width: 2, flex: 1, bgcolor: 'divider', mt: 1 }} />}
                      </Box>
                      <Box sx={{ pt: 0.5 }}>
                        <Typography variant="subtitle1" component="h3">
                          {s.title}
                        </Typography>
                        <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.7, mt: 0.5 }}>
                          {s.text}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>
            )}

            {(article.sections ?? []).map((s, i) => (
              <Box key={s.title} component="section" id={`secao-${i + 1}`} sx={{ scrollMarginTop: 88, mb: 4 }}>
                <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 1.5 }}>
                  {s.title}
                </Typography>
                {s.paragraphs.map((p) => (
                  <Typography key={p} variant="body1" sx={{ lineHeight: 1.75, mb: 1.5 }}>
                    {p}
                  </Typography>
                ))}
                {s.list && (
                  <Box component="ul" sx={{ m: 0, pl: 3, '& li': { mb: 1, lineHeight: 1.7 } }}>
                    {s.list.map((item) => (
                      <li key={item}>
                        <Typography variant="body1" component="span">
                          {item}
                        </Typography>
                      </li>
                    ))}
                  </Box>
                )}
              </Box>
            ))}

            {!!article.tips?.length && (
              <Card component="section" id="dicas" sx={{ scrollMarginTop: 88, p: 2.5, borderRadius: 2, bgcolor: 'info.lighter', boxShadow: 'none', mt: 1 }}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                  <Iconify icon="solar:lightbulb-bolt-bold-duotone" sx={{ color: 'info.dark' }} />
                  <Typography variant="subtitle1" component="h2" sx={{ color: 'info.darker' }}>
                    Dicas e observações
                  </Typography>
                </Stack>
                <Box component="ul" sx={{ m: 0, pl: 3, color: 'info.darker', '& li': { mb: 0.75, lineHeight: 1.6 } }}>
                  {article.tips.map((t) => (
                    <li key={t}>
                      <Typography variant="body2" component="span">
                        {t}
                      </Typography>
                    </li>
                  ))}
                </Box>
              </Card>
            )}

            <Feedback slug={article.slug} />

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4 }}>
              {prev && (
                <Card variant="outlined" sx={{ flex: 1, borderRadius: 2 }}>
                  <Button href={articleHref(prev)} fullWidth color="inherit" sx={{ p: 2, justifyContent: 'flex-start', textAlign: 'left' }} startIcon={<Iconify icon="eva:arrow-ios-back-fill" />}>
                    <Box>
                      <Typography variant="caption" sx={{ color: 'text.disabled', display: 'block' }}>
                        Anterior
                      </Typography>
                      {prev.title}
                    </Box>
                  </Button>
                </Card>
              )}
              {next && (
                <Card variant="outlined" sx={{ flex: 1, borderRadius: 2 }}>
                  <Button href={articleHref(next)} fullWidth color="inherit" sx={{ p: 2, justifyContent: 'flex-end', textAlign: 'right' }} endIcon={<Iconify icon="eva:arrow-ios-forward-fill" />}>
                    <Box>
                      <Typography variant="caption" sx={{ color: 'text.disabled', display: 'block' }}>
                        Próximo
                      </Typography>
                      {next.title}
                    </Box>
                  </Button>
                </Card>
              )}
            </Stack>
          </Box>

          <Box component="aside" sx={{ display: { xs: 'none', md: 'block' } }}>
            <Box sx={{ position: 'sticky', top: 96 }}>
              {toc.length > 1 && (
                <Box component="nav" aria-label="Neste artigo" sx={{ mb: 4 }}>
                  <Typography variant="overline" component="p" sx={{ color: 'text.disabled', mb: 1 }}>
                    Neste artigo
                  </Typography>
                  <Stack spacing={1}>
                    {toc.map((t) => (
                      <Link key={t.id} href={`#${t.id}`} variant="body2" color="text.secondary" underline="hover">
                        {t.label}
                      </Link>
                    ))}
                  </Stack>
                </Box>
              )}
              {!!related.length && (
                <Box>
                  <Typography variant="overline" component="p" sx={{ color: 'text.disabled', mb: 1 }}>
                    Relacionados
                  </Typography>
                  <Stack spacing={1}>
                    {related.map((r) => (
                      <Link key={r!.slug} href={articleHref(r!)} variant="body2" underline="hover">
                        {r!.title}
                      </Link>
                    ))}
                  </Stack>
                </Box>
              )}
            </Box>
          </Box>
        </Box>
      </Container>
    </HelpShell>
  );
}
