'use client';

import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Dialog from '@mui/material/Dialog';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import FormControlLabel from '@mui/material/FormControlLabel';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

const VIDEO = '/docs/videos/proeduc-apresentacao-web.mp4';
const POSTER = '/docs/videos/proeduc-apresentacao.jpg';
const HIDE_KEY = 'proeduc-intro-video-oculto';
/** Dias úteis em que o vídeo aparece, a partir do lançamento. */
const BUSINESS_DAYS = 3;
/** Data do lançamento (AAAA-MM-DD); muda por ambiente via NEXT_PUBLIC_INTRO_VIDEO_START. */
const START = process.env.NEXT_PUBLIC_INTRO_VIDEO_START || '2026-12-01';

/** Fim da campanha: início + N dias úteis (sábado e domingo não contam). */
export function introVideoEnd(start: string, businessDays = BUSINESS_DAYS): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(start);
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  let counted = 0;
  while (counted < businessDays) {
    const wd = d.getDay();
    if (wd !== 0 && wd !== 6) counted += 1;
    d.setDate(d.getDate() + 1);
  }
  return d; // meia-noite do dia seguinte ao último dia útil
}

function active(now = new Date()) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(START);
  if (!m) return false;
  const begin = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  const end = introVideoEnd(START);
  return !!end && now >= begin && now < end;
}

/**
 * Vídeo de apresentação do ProEduc ao abrir o painel, nos primeiros dias úteis
 * do lançamento. Aparece a cada carregamento até a pessoa marcar "não mostrar mais".
 */
export function IntroVideoDialog() {
  const [open, setOpen] = useState(false);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_INTRO_VIDEO === 'off' || !active()) return;
    try {
      if (localStorage.getItem(HIDE_KEY) === '1') return;
    } catch {
      // sem storage: mostra mesmo assim
    }
    setOpen(true);
  }, []);

  const close = () => {
    if (hide) {
      try {
        localStorage.setItem(HIDE_KEY, '1');
      } catch {
        // ignora
      }
    }
    setOpen(false);
  };

  if (!open) return null;

  return (
    <Dialog open={open} onClose={close} maxWidth="md" fullWidth PaperProps={{ sx: { overflow: 'hidden' } }}>
      <Stack direction="row" alignItems="center" sx={{ px: 2.5, pt: 2, pb: 1.5 }}>
        <Box sx={{ flex: 1 }}>
          <Typography variant="h6">Conheça o novo ProEduc</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Gestão, financeiro, atendimento pelo WhatsApp, ensino a distância e IA, em menos de 2 minutos.
          </Typography>
        </Box>
        <IconButton onClick={close} aria-label="Fechar">
          <Iconify icon="mingcute:close-line" />
        </IconButton>
      </Stack>
      <Box
        component="video"
        src={VIDEO}
        poster={POSTER}
        controls
        autoPlay
        playsInline
        preload="metadata"
        sx={{ display: 'block', width: 1, aspectRatio: '16 / 9', bgcolor: 'common.black' }}
      />
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2, py: 1 }}>
        <FormControlLabel
          control={<Checkbox size="small" checked={hide} onChange={(e) => setHide(e.target.checked)} />}
          label={<Typography variant="body2">Não mostrar mais</Typography>}
        />
        <Button variant="contained" onClick={close}>
          Fechar
        </Button>
      </Stack>
    </Dialog>
  );
}
