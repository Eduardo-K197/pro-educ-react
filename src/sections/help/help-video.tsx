'use client';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

import { videoUrls } from './help-content';

// ----------------------------------------------------------------------

/** Vídeo do tutorial; se o arquivo ainda não existe, mostra “Vídeo em produção”. */
export function HelpVideo({ slug, title }: { slug: string; title: string }) {
  const [failed, setFailed] = useState(false);
  const { src, poster } = videoUrls(slug);

  if (failed) {
    return (
      <Stack
        alignItems="center"
        justifyContent="center"
        spacing={1}
        sx={{ aspectRatio: '16 / 9', borderRadius: 2, bgcolor: 'background.neutral', border: 1, borderColor: 'divider', color: 'text.secondary', p: 3, textAlign: 'center' }}
      >
        <Iconify icon="solar:videocamera-record-bold-duotone" width={40} sx={{ color: 'primary.main' }} />
        <Typography variant="subtitle1" sx={{ color: 'text.primary' }}>
          Vídeo em produção
        </Typography>
        <Typography variant="body2">Enquanto isso, siga o passo a passo abaixo.</Typography>
      </Stack>
    );
  }

  return (
    <Box
      component="video"
      controls
      preload="none"
      playsInline
      poster={poster}
      aria-label={`Vídeo: ${title}`}
      onError={() => setFailed(true)}
      sx={{ width: 1, aspectRatio: '16 / 9', borderRadius: 2, bgcolor: 'common.black', display: 'block', boxShadow: (t) => t.customShadows?.z16 }}
    >
      <source src={src} type="video/mp4" onError={() => setFailed(true)} />
    </Box>
  );
}
