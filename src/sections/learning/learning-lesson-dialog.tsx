'use client';

import type { LessonType, LessonInput, LearningLesson, LearningMediaConfig } from 'src/services/learning';

import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Switch from '@mui/material/Switch';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import ToggleButton from '@mui/material/ToggleButton';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import LinearProgress from '@mui/material/LinearProgress';
import FormControlLabel from '@mui/material/FormControlLabel';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

import { useResponsive } from 'src/hooks/use-responsive';

import { VIDEO_ACCEPT, isAcceptedVideo } from 'src/utils/direct-upload';

import { Editor } from 'src/components/editor';
import { Iconify } from 'src/components/iconify';

import { fBytes, LESSON_TYPE_LABEL } from './utils';
import { LessonTranscriptPanel } from './learning-transcript-panel';

// ----------------------------------------------------------------------

export type LessonVideoUpload = { file: File; onProgress: (percent: number) => void };

type Props = {
  open: boolean;
  lesson?: LearningLesson | null;
  /** Opções de mídia da API: com `storage` o vídeo MP4 é enviado direto pelo formulário. */
  media?: LearningMediaConfig | null;
  onClose: () => void;
  /** Salva os dados; se houver arquivo ou vídeo, o chamador envia depois de criar/editar a aula. */
  onSubmit: (input: LessonInput, file: File | null, video: LessonVideoUpload | null) => Promise<void>;
};

type VideoSource = 'upload' | 'link';

export function LearningLessonDialog({ open, lesson, media, onClose, onSubmit }: Props) {
  const [type, setType] = useState<LessonType>('video');
  const [title, setTitle] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [body, setBody] = useState('');
  const [minutes, setMinutes] = useState('');
  const [required, setRequired] = useState(true);
  const [published, setPublished] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const mobile = useResponsive('down', 'sm');
  const canUploadVideo = !!media?.storage;
  const [videoSource, setVideoSource] = useState<VideoSource>('link');
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [progress, setProgress] = useState<number | null>(null);

  useEffect(() => {
    if (!open) return;
    setType(lesson?.type ?? 'video');
    setTitle(lesson?.title ?? '');
    setVideoUrl(lesson?.videoUrl ?? '');
    setBody(lesson?.body ?? '');
    setMinutes(lesson?.durationSec ? String(Math.round(lesson.durationSec / 60)) : '');
    setRequired(lesson?.required ?? true);
    setPublished(lesson?.published ?? false);
    setFile(null);
    setVideoFile(null);
    setProgress(null);
    // Aula nova ou com vídeo próprio abre no envio de arquivo; aula com link abre no link.
    setVideoSource(canUploadVideo && !lesson?.videoUrl ? 'upload' : 'link');
  }, [open, lesson, canUploadVideo]);

  const hasFile = !!file || !!lesson?.file;
  const ownVideo = lesson?.videoProvider === 'bunny' || lesson?.videoProvider === 'storage';
  const uploading = type === 'video' && videoSource === 'upload';
  const hasVideo = uploading ? !!videoFile || ownVideo : !!videoUrl.trim() || ownVideo;
  const videoTooBig = !!videoFile && !!media?.videoMaxBytes && videoFile.size > media.videoMaxBytes;
  const videoNotMp4 = !!videoFile && !isAcceptedVideo(videoFile);
  const videoInvalid = uploading && (videoTooBig || videoNotMp4);
  const canPublish = type === 'video' ? hasVideo : type === 'file' ? hasFile : !!body.replace(/<[^>]*>/g, '').trim();

  const submit = async () => {
    setSaving(true);
    try {
      const durationSec = minutes ? Math.max(0, Math.round(Number(minutes) * 60)) : null;
      await onSubmit(
        {
          type,
          title: title.trim(),
          body: body || null,
          // Aula com vídeo próprio: link vazio mantém o vídeo enviado; preencher troca por link externo.
          videoUrl:
            type !== 'video'
              ? lesson?.videoUrl
                ? null
                : undefined
              : uploading
                ? ownVideo || videoFile
                  ? undefined
                  : null
                : videoUrl.trim() || (ownVideo ? undefined : null),
          durationSec,
          required,
          published: published && canPublish,
        },
        type === 'file' ? file : null,
        uploading && videoFile ? { file: videoFile, onProgress: setProgress } : null
      );
      onClose();
    } finally {
      setSaving(false);
      setProgress(null);
    }
  };

  return (
    <Dialog open={open} onClose={saving ? undefined : onClose} fullWidth maxWidth="md" fullScreen={mobile}>
      <DialogTitle>{lesson ? 'Editar aula' : 'Nova aula'}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ pt: 1 }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField select label="Tipo" value={type} onChange={(e) => setType(e.target.value as LessonType)} sx={{ minWidth: 160 }}>
              {(Object.keys(LESSON_TYPE_LABEL) as LessonType[]).map((t) => (
                <MenuItem key={t} value={t}>
                  {LESSON_TYPE_LABEL[t]}
                </MenuItem>
              ))}
            </TextField>
            <TextField label="Título" value={title} onChange={(e) => setTitle(e.target.value)} inputProps={{ maxLength: 200 }} fullWidth />
          </Stack>

          {type === 'video' && canUploadVideo && (
            <ToggleButtonGroup
              exclusive
              size="small"
              value={videoSource}
              disabled={saving}
              onChange={(_, v) => v && setVideoSource(v)}
            >
              <ToggleButton value="upload">
                <Iconify icon="eva:cloud-upload-fill" sx={{ mr: 1 }} />
                Enviar vídeo
              </ToggleButton>
              <ToggleButton value="link">
                <Iconify icon="eva:link-2-fill" sx={{ mr: 1 }} />
                Link (YouTube/Vimeo)
              </ToggleButton>
            </ToggleButtonGroup>
          )}

          {uploading && (
            <Box>
              <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
                <Button component="label" variant="outlined" disabled={saving} startIcon={<Iconify icon="eva:video-fill" />}>
                  {ownVideo || videoFile ? 'Trocar vídeo' : 'Escolher vídeo'}
                  <input hidden type="file" accept={VIDEO_ACCEPT} onChange={(e) => setVideoFile(e.target.files?.[0] ?? null)} />
                </Button>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {videoFile
                    ? `${videoFile.name} (${fBytes(videoFile.size)})`
                    : ownVideo
                      ? 'Vídeo já enviado. Escolha outro só se quiser trocar.'
                      : 'Nenhum vídeo'}
                </Typography>
              </Stack>
              <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 1 }}>
                MP4 ou MOV (vídeo do celular){media?.videoMaxBytes ? ` até ${fBytes(media.videoMaxBytes)}` : ''}. O vídeo fica no armazenamento da escola e toca direto na área do
                aluno.
              </Typography>
              {videoNotMp4 && (
                <Alert severity="warning" sx={{ mt: 1 }}>
                  Envie o vídeo em MP4 ou MOV.
                </Alert>
              )}
              {videoTooBig && (
                <Alert severity="warning" sx={{ mt: 1 }}>
                  Arquivo maior que o limite de {fBytes(media?.videoMaxBytes)}.
                </Alert>
              )}
              {progress !== null && (
                <Stack spacing={0.5} sx={{ mt: 1.5 }}>
                  <LinearProgress variant="determinate" value={progress} />
                  <Typography variant="caption">{progress}% enviado — não feche esta janela.</Typography>
                </Stack>
              )}
            </Box>
          )}

          {type === 'video' && !uploading && (
            <TextField
              label="Link do vídeo (YouTube ou Vimeo)"
              placeholder="https://www.youtube.com/watch?v=..."
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              helperText={
                ownVideo
                  ? 'Esta aula usa vídeo próprio. Preencha só se quiser trocar por um link externo.'
                  : 'Use vídeos públicos ou não listados.'
              }
            />
          )}

          {type === 'file' && (
            <Box>
              <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
                <Button component="label" variant="outlined" startIcon={<Iconify icon="eva:cloud-upload-fill" />}>
                  {hasFile ? 'Trocar arquivo' : 'Escolher arquivo'}
                  <input
                    hidden
                    type="file"
                    onChange={(e) => {
                      const picked = e.target.files?.[0] ?? null;
                      // Vídeo escolhido como "Arquivo": vira aula de vídeo (toca no player em vez de baixar).
                      if (picked && canUploadVideo && isAcceptedVideo(picked)) {
                        setType('video');
                        setVideoSource('upload');
                        setVideoFile(picked);
                        setFile(null);
                        return;
                      }
                      setFile(picked);
                    }}
                  />
                </Button>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {file ? `${file.name} (${fBytes(file.size)})` : lesson?.file ? `${lesson.file.name} ${fBytes(lesson.file.size)}` : 'Nenhum arquivo'}
                </Typography>
              </Stack>
              <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 1 }}>
                PDF, apostila, planilha... O aluno baixa por um link temporário.
              </Typography>
            </Box>
          )}

          <Box>
            <Typography variant="subtitle2" sx={{ mb: 1 }}>
              {type === 'text' ? 'Conteúdo da aula' : 'Texto de apoio (opcional)'}
            </Typography>
            <Editor value={body} onChange={setBody} placeholder="Escreva aqui..." sx={{ maxHeight: 420 }} />
          </Box>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ sm: 'center' }}>
            <TextField
              label="Duração (min)"
              type="number"
              value={minutes}
              onChange={(e) => setMinutes(e.target.value)}
              inputProps={{ min: 0, max: 1440 }}
              sx={{ width: 160 }}
            />
            <FormControlLabel control={<Switch checked={required} onChange={(e) => setRequired(e.target.checked)} />} label="Obrigatória" />
            <FormControlLabel
              control={<Switch checked={published && canPublish} disabled={!canPublish} onChange={(e) => setPublished(e.target.checked)} />}
              label="Publicada"
            />
          </Stack>
          {lesson?.id && (lesson.type === 'video' || lesson.type === 'file') && <LessonTranscriptPanel lessonId={lesson.id} />}
          {!canPublish && (
            <Alert severity="info">
              {type === 'video' ? (uploading ? 'Escolha o vídeo para publicar.' : 'Informe o link do vídeo para publicar.') : type === 'file' ? 'Envie o arquivo para publicar.' : 'Escreva o conteúdo para publicar.'}
            </Alert>
          )}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={saving}>
          Cancelar
        </Button>
        <LoadingButton variant="contained" loading={saving} disabled={!title.trim() || videoInvalid} onClick={submit}>
          Salvar
        </LoadingButton>
      </DialogActions>
    </Dialog>
  );
}
