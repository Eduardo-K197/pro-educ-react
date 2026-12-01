'use client';

import type { CrmMessage } from 'src/types/services/crm';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

type Props = {
  message: CrmMessage;
  onTranscribe: (conversationId: string, messageId: string) => Promise<CrmMessage>;
};

/**
 * Texto do áudio embaixo do player. Os áudios recebidos são transcritos sozinhos
 * pela central de IA; nos antigos ou enviados pela equipe, o atendente pede.
 */
export function CrmAudioTranscript({ message, onTranscribe }: Props) {
  const [text, setText] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const current = message.transcription || text;

  if (message.deleted || !message.media?.key) return null;

  if (current) {
    return (
      <Box sx={{ mt: 0.75, pl: 1, borderLeft: (theme) => `2px solid ${theme.vars.palette.divider}`, maxWidth: 360 }}>
        <Typography variant="caption" sx={{ color: 'text.disabled', display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Iconify icon="solar:soundwave-bold" width={12} /> Transcrição
        </Typography>
        <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', fontStyle: 'italic' }}>
          {current}
        </Typography>
      </Box>
    );
  }

  const run = async () => {
    setLoading(true);
    try {
      const updated = await onTranscribe(message.conversationId, message.id);
      if (updated?.transcription) setText(updated.transcription);
      else toast.info('Não havia fala para transcrever neste áudio.');
    } catch (err: any) {
      toast.error(err?.message || 'Não foi possível transcrever o áudio');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      size="small"
      color="inherit"
      onClick={run}
      disabled={loading}
      startIcon={loading ? <CircularProgress size={12} /> : <Iconify icon="solar:text-field-bold" width={14} />}
      sx={{ mt: 0.5, typography: 'caption', color: 'text.secondary' }}
    >
      {loading ? 'Transcrevendo…' : 'Transcrever áudio'}
    </Button>
  );
}
