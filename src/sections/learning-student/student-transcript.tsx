'use client';

import type { LessonTranscript as Transcript } from 'src/services/learning-student';

import { useMemo, useState, useEffect } from 'react';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Collapse from '@mui/material/Collapse';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import ButtonBase from '@mui/material/ButtonBase';
import InputAdornment from '@mui/material/InputAdornment';

import { StudentLearningApi } from 'src/services/learning-student';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

const fmt = (s: number) => {
  const t = Math.max(0, Math.floor(s));
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const sec = String(t % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
};

const vttTime = (s: number) => {
  const ms = Math.max(0, Math.round(s * 1000));
  const p = (n: number, l = 2) => String(n).padStart(l, '0');
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor((ms % 3600000) / 60000))}:${p(Math.floor((ms % 60000) / 1000))}.${p(ms % 1000, 3)}`;
};

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

/** Transcrição pronta da aula + URL de legenda (WebVTT gerado no navegador). */
export function useLessonTranscript(lessonId: string) {
  const [data, setData] = useState<Transcript | null>(null);
  const [vttUrl, setVttUrl] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    setData(null);
    StudentLearningApi.transcript(lessonId)
      .then((t) => alive && setData(t))
      .catch(() => alive && setData(null));
    return () => {
      alive = false;
    };
  }, [lessonId]);

  useEffect(() => {
    if (!data?.ready || !data.segments.length) {
      setVttUrl(null);
      return undefined;
    }
    const body = `WEBVTT\n\n${data.segments
      .map((s, i) => `${i + 1}\n${vttTime(s.start)} --> ${vttTime(Math.max(s.end, s.start + 0.5))}\n${s.text.replace(/-->/g, '→')}\n`)
      .join('\n')}`;
    const url = URL.createObjectURL(new Blob([body], { type: 'text/vtt' }));
    setVttUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [data]);

  return { transcript: data?.ready ? data : null, vttUrl };
}

type Props = {
  transcript: Transcript;
  /** Leva o vídeo até o trecho (só no player próprio). */
  onSeek?: (seconds: number) => void;
};

/** Texto da aula: busca no que o professor falou e clique no tempo para ir ao trecho. */
export function LessonTranscript({ transcript, onSeek }: Props) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');

  const rows = useMemo(() => {
    const term = norm(q.trim());
    return term ? transcript.segments.filter((s) => norm(s.text).includes(term)) : transcript.segments;
  }, [q, transcript.segments]);

  return (
    <Card sx={{ p: { xs: 2, sm: 2.5 } }}>
      <Stack direction="row" alignItems="center" spacing={1}>
        <Iconify icon="solar:document-text-bold-duotone" width={24} sx={{ color: 'primary.main' }} />
        <Typography variant="subtitle1" sx={{ flex: 1 }}>
          Transcrição da aula
        </Typography>
        <Button size="small" onClick={() => setOpen((v) => !v)} endIcon={<Iconify icon={open ? 'eva:arrow-ios-upward-fill' : 'eva:arrow-ios-downward-fill'} />}>
          {open ? 'Ocultar' : 'Ver texto'}
        </Button>
      </Stack>
      <Collapse in={open} unmountOnExit>
        <TextField
          size="small"
          fullWidth
          placeholder="Buscar no que o professor falou"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          sx={{ mt: 2 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Iconify icon="eva:search-fill" />
              </InputAdornment>
            ),
          }}
        />
        <Stack spacing={0.5} sx={{ mt: 1.5, maxHeight: 360, overflowY: 'auto', pr: 0.5 }}>
          {rows.length === 0 && (
            <Typography variant="body2" sx={{ color: 'text.secondary', py: 2, textAlign: 'center' }}>
              Nada encontrado.
            </Typography>
          )}
          {rows.map((s, i) => (
            <Stack key={`${s.start}-${i}`} direction="row" spacing={1.5} alignItems="flex-start">
              <ButtonBase
                disabled={!onSeek}
                onClick={() => onSeek?.(s.start)}
                sx={{ typography: 'caption', color: onSeek ? 'primary.main' : 'text.disabled', minWidth: 44, justifyContent: 'flex-start', pt: 0.25, fontVariantNumeric: 'tabular-nums' }}
              >
                {fmt(s.start)}
              </ButtonBase>
              <Typography variant="body2">{s.text}</Typography>
            </Stack>
          ))}
        </Stack>
        <Typography variant="caption" component="div" sx={{ color: 'text.disabled', mt: 1 }}>
          Transcrição automática por IA; pode conter pequenos erros.
        </Typography>
      </Collapse>
    </Card>
  );
}
