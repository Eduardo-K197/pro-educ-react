'use client';

import type { StaffTranscript } from 'src/services/learning';

import { useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Collapse from '@mui/material/Collapse';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import CircularProgress from '@mui/material/CircularProgress';

import { LearningService } from 'src/services/learning';

import { Label } from 'src/components/label';
import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

const STATUS: Record<string, { label: string; color: 'default' | 'info' | 'success' | 'error' | 'warning' }> = {
  pending: { label: 'Na fila', color: 'info' },
  processing: { label: 'Transcrevendo…', color: 'info' },
  ready: { label: 'Pronta', color: 'success' },
  failed: { label: 'Falhou', color: 'error' },
};

/**
 * Transcrição do vídeo da aula (central de IA). Vídeos enviados são transcritos
 * sozinhos; link do YouTube é sob pedido. Vira legenda e busca para o aluno e
 * contexto do Tutor IA.
 */
export function LessonTranscriptPanel({ lessonId }: { lessonId: string }) {
  const [data, setData] = useState<StaffTranscript | null>(null);
  const [asking, setAsking] = useState(false);
  const [open, setOpen] = useState(false);

  const load = useCallback(() => {
    LearningService.lessonTranscript(lessonId)
      .then(setData)
      .catch(() => setData(null));
  }, [lessonId]);

  useEffect(() => {
    load();
  }, [load]);

  // Atualiza enquanto está na fila/transcrevendo.
  useEffect(() => {
    if (data?.status !== 'pending' && data?.status !== 'processing') return undefined;
    const t = setInterval(load, 8000);
    return () => clearInterval(t);
  }, [data?.status, load]);

  if (!data || !data.available || !data.configured) return null;

  const request = async () => {
    setAsking(true);
    try {
      setData(await LearningService.requestTranscript(lessonId));
      toast.success('Transcrição pedida. Leva alguns minutos, dependendo do tamanho do vídeo.');
    } catch (err: any) {
      toast.error(err?.message || 'Não foi possível pedir a transcrição');
    } finally {
      setAsking(false);
    }
  };

  const st = data.status ? STATUS[data.status] : null;
  const busy = data.status === 'pending' || data.status === 'processing';

  return (
    <Box sx={{ p: 1.5, borderRadius: 1, border: (theme) => `1px dashed ${theme.vars.palette.divider}` }}>
      <Stack direction="row" alignItems="center" spacing={1} flexWrap="wrap" useFlexGap>
        <Iconify icon="solar:subtitles-bold-duotone" width={22} sx={{ color: 'primary.main' }} />
        <Typography variant="subtitle2" sx={{ flex: 1 }}>
          Transcrição e legenda (IA)
        </Typography>
        {st && (
          <Label color={st.color} startIcon={busy ? <CircularProgress size={10} color="inherit" /> : undefined}>
            {st.label}
          </Label>
        )}
        {data.status === 'ready' && (
          <Button size="small" onClick={() => setOpen((v) => !v)}>
            {open ? 'Ocultar texto' : 'Ver texto'}
          </Button>
        )}
        {!busy && (
          <LoadingButton size="small" variant="soft" loading={asking} onClick={request}>
            {data.status === 'ready' || data.status === 'failed' ? 'Refazer' : 'Transcrever'}
          </LoadingButton>
        )}
      </Stack>
      <Typography variant="caption" component="div" sx={{ color: 'text.secondary', mt: 0.5 }}>
        {data.status === 'failed' && data.error
          ? data.error
          : data.stale
            ? 'O vídeo mudou desde a última transcrição.'
            : 'Vira legenda e texto pesquisável para o aluno, e o Tutor IA passa a responder com base no que você fala no vídeo.'}
      </Typography>
      <Collapse in={open} unmountOnExit>
        <Typography variant="body2" sx={{ mt: 1.5, maxHeight: 240, overflowY: 'auto', whiteSpace: 'pre-wrap', color: 'text.secondary' }}>
          {data.text}
        </Typography>
      </Collapse>
    </Box>
  );
}
