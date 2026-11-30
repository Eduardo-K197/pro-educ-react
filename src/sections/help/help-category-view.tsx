'use client';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';

import { Iconify } from 'src/components/iconify';

import { HelpShell } from './help-shell';
import { articlesOf, articleHref, getCategory } from './help-content';

// ----------------------------------------------------------------------

export function HelpCategoryView({ slug }: { slug: string }) {
  const category = getCategory(slug)!;
  const articles = articlesOf(slug);

  return (
    <HelpShell crumbs={[{ label: 'Central de Ajuda', href: '/ajuda' }, { label: category.title }]}>
      <Container maxWidth="md" sx={{ py: { xs: 4, md: 6 } }}>
        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
          <Box sx={{ width: 56, height: 56, borderRadius: 2, display: 'grid', placeItems: 'center', bgcolor: `${category.color}1F` }}>
            <Iconify icon={category.icon} width={30} sx={{ color: category.color }} />
          </Box>
          <Typography variant="h3" component="h1" sx={{ fontWeight: 800, fontSize: { xs: '1.8rem', md: '2.4rem' } }}>
            {category.title}
          </Typography>
        </Stack>
        <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>
          {category.description}
        </Typography>

        <Stack spacing={1.5}>
          {articles.map((a) => (
            <Card key={a.slug} variant="outlined" sx={{ borderRadius: 2 }}>
              <CardActionArea href={articleHref(a)} sx={{ p: 2.5 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Iconify
                    icon={a.video ? 'solar:play-circle-bold-duotone' : 'solar:document-text-bold-duotone'}
                    width={32}
                    sx={{ color: a.video ? 'primary.main' : 'text.secondary', flexShrink: 0 }}
                  />
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography variant="subtitle1" component="h2">
                      {a.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {a.summary}
                    </Typography>
                    <Stack direction="row" spacing={1} sx={{ mt: 1 }} flexWrap="wrap" useFlexGap>
                      <Chip size="small" variant="soft" label={a.perfil} />
                      <Chip size="small" variant="soft" label={a.module} />
                      {a.video && <Chip size="small" color="primary" variant="soft" label="Vídeo" />}
                      <Chip size="small" variant="outlined" label={`${a.minutes} min`} />
                    </Stack>
                  </Box>
                  <Iconify icon="eva:arrow-ios-forward-fill" sx={{ color: 'text.disabled' }} />
                </Stack>
              </CardActionArea>
            </Card>
          ))}
        </Stack>
      </Container>
    </HelpShell>
  );
}
