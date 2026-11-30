'use client';

import type { CourseInfo, CourseRanking, LessonComment, LessonCommentItem } from 'src/services/learning-student';

import { useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import LinearProgress from '@mui/material/LinearProgress';
import CircularProgress from '@mui/material/CircularProgress';

import { StudentLearningApi } from 'src/services/learning-student';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';

import { fDuration } from '../learning/utils';

// ----------------------------------------------------------------------

const ROLE_LABEL: Record<string, string> = { teacher: 'Professor(a)', staff: 'Escola' };

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');
}

function when(date: string) {
  const d = new Date(date);
  const diff = (Date.now() - d.getTime()) / 1000;
  if (diff < 60) return 'agora';
  if (diff < 3600) return `há ${Math.floor(diff / 60)} min`;
  if (diff < 86400) return `há ${Math.floor(diff / 3600)} h`;
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
}

// ---------------------------------------------------------------- comentários da aula

type CommentApi = {
  list: (lessonId: string) => Promise<LessonComment[]>;
  send: (lessonId: string, body: string, parentId?: string | null) => Promise<LessonComment[]>;
  remove: (commentId: string) => Promise<unknown>;
  /** Só na área do aluno: denunciar comentário ofensivo. */
  report?: (commentId: string) => Promise<{ hidden: boolean }>;
};

const studentApi: CommentApi = {
  list: StudentLearningApi.comments,
  send: StudentLearningApi.comment,
  remove: StudentLearningApi.deleteComment,
  report: StudentLearningApi.reportComment,
};

function CommentRow({ item, onReply, onDelete, onReport, dense }: { item: LessonCommentItem; onReply?: () => void; onDelete: () => void; onReport?: () => void; dense?: boolean }) {
  const staff = item.authorType !== 'student';
  return (
    <Stack direction="row" spacing={1.5} alignItems="flex-start">
      <Avatar sx={{ width: dense ? 30 : 36, height: dense ? 30 : 36, fontSize: 14, bgcolor: staff ? 'primary.main' : 'grey.400' }}>
        {initials(item.authorName)}
      </Avatar>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
          <Typography variant="subtitle2">{item.mine ? 'Você' : item.authorName}</Typography>
          {staff && <Chip size="small" color="primary" variant="soft" label={ROLE_LABEL[item.authorType] ?? 'Escola'} />}
          <Typography variant="caption" sx={{ color: 'text.disabled' }}>
            {when(item.createdAt)}
          </Typography>
        </Stack>
        <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', mt: 0.25 }}>
          {item.body}
        </Typography>
        <Stack direction="row" spacing={1} sx={{ mt: 0.25, ml: -1 }}>
          {onReply && (
            <Button size="small" color="inherit" onClick={onReply} sx={{ color: 'text.secondary' }}>
              Responder
            </Button>
          )}
          {item.canDelete && (
            <Button size="small" color="inherit" onClick={onDelete} sx={{ color: 'text.secondary' }}>
              Apagar
            </Button>
          )}
          {onReport && !item.mine && (
            <Button size="small" color="inherit" onClick={onReport} sx={{ color: 'text.disabled' }} startIcon={<Iconify icon="solar:flag-bold" width={14} />}>
              Denunciar
            </Button>
          )}
        </Stack>
      </Box>
    </Stack>
  );
}

function CommentBox({ placeholder, onSend, autoFocus, onCancel }: { placeholder: string; onSend: (body: string) => Promise<void>; autoFocus?: boolean; onCancel?: () => void }) {
  const [body, setBody] = useState('');
  const [sending, setSending] = useState(false);
  const send = async () => {
    if (!body.trim()) return;
    setSending(true);
    try {
      await onSend(body.trim());
      setBody('');
    } catch (err: any) {
      toast.error(err?.message || 'Não foi possível enviar');
    } finally {
      setSending(false);
    }
  };
  return (
    <Stack spacing={1}>
      <TextField
        multiline
        minRows={2}
        maxRows={8}
        fullWidth
        autoFocus={autoFocus}
        placeholder={placeholder}
        value={body}
        onChange={(e) => setBody(e.target.value)}
        inputProps={{ maxLength: 2000 }}
      />
      <Stack direction="row" spacing={1} justifyContent="flex-end">
        {onCancel && (
          <Button size="small" onClick={onCancel}>
            Cancelar
          </Button>
        )}
        <LoadingButton size="small" variant="contained" loading={sending} disabled={!body.trim()} onClick={send} endIcon={<Iconify icon="solar:plain-bold" />}>
          Enviar
        </LoadingButton>
      </Stack>
    </Stack>
  );
}

/** Comentários/dúvidas da aula. O mesmo componente serve ao painel (api do professor). */
export function LessonComments({ lessonId, api = studentApi, title = 'Dúvidas e comentários' }: { lessonId: string; api?: CommentApi; title?: string }) {
  const [items, setItems] = useState<LessonComment[] | null>(null);
  const [replyTo, setReplyTo] = useState<string | null>(null);

  const load = useCallback(() => {
    api
      .list(lessonId)
      .then(setItems)
      .catch(() => setItems([]));
  }, [api, lessonId]);

  useEffect(() => {
    load();
  }, [load]);

  const send = async (body: string, parentId?: string | null) => {
    setItems(await api.send(lessonId, body, parentId));
    setReplyTo(null);
  };

  const report = async (id: string) => {
    if (!api.report) return;
    try {
      const r = await api.report(id);
      toast.success(r.hidden ? 'Comentário escondido após denúncias. Obrigado!' : 'Denúncia enviada. Obrigado por ajudar a manter o respeito!');
      if (r.hidden) load();
    } catch (err: any) {
      toast.error(err?.message || 'Não foi possível denunciar');
    }
  };

  const remove = async (id: string) => {
    try {
      await api.remove(id);
      load();
    } catch (err: any) {
      toast.error(err?.message || 'Não foi possível apagar');
    }
  };

  return (
    <Card sx={{ p: { xs: 2, sm: 3 } }}>
      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
        <Iconify icon="solar:chat-round-dots-bold-duotone" width={24} sx={{ color: 'primary.main' }} />
        <Typography variant="h6" sx={{ flex: 1 }}>
          {title}
        </Typography>
        {!!items?.length && <Chip size="small" label={items.length} />}
      </Stack>

      <CommentBox placeholder="Escreva sua dúvida ou comentário sobre esta aula..." onSend={(b) => send(b)} />
      <Typography variant="caption" sx={{ display: 'block', mt: 1, color: 'text.disabled' }}>
        Seja respeitoso. Ofensas e dados pessoais (CPF, telefone, e-mail) são bloqueados automaticamente.{' '}
        <a href="/termos" target="_blank" rel="noopener">
          Regras de uso
        </a>
      </Typography>

      {items === null && (
        <Box sx={{ py: 3, display: 'flex', justifyContent: 'center' }}>
          <CircularProgress size={24} />
        </Box>
      )}
      {items?.length === 0 && (
        <Typography variant="body2" sx={{ color: 'text.secondary', mt: 2 }}>
          Ainda não há comentários. Seja o primeiro a perguntar!
        </Typography>
      )}

      <Stack spacing={2.5} sx={{ mt: items?.length ? 3 : 0 }} divider={<Divider flexItem sx={{ borderStyle: 'dashed' }} />}>
        {items?.map((c) => (
          <Box key={c.id}>
            <CommentRow
              item={c}
              onReply={() => setReplyTo(replyTo === c.id ? null : c.id)}
              onDelete={() => remove(c.id)}
              onReport={api.report ? () => report(c.id) : undefined}
            />
            {(c.replies.length > 0 || replyTo === c.id) && (
              <Stack spacing={1.5} sx={{ mt: 1.5, pl: { xs: 3, sm: 6 }, borderLeft: (t) => `2px solid ${t.palette.divider}`, ml: 2 }}>
                {c.replies.map((r) => (
                  <CommentRow key={r.id} item={r} onDelete={() => remove(r.id)} onReport={api.report ? () => report(r.id) : undefined} dense />
                ))}
                {replyTo === c.id && (
                  <CommentBox autoFocus placeholder={`Responder a ${c.mine ? 'você' : c.authorName}...`} onSend={(b) => send(b, c.id)} onCancel={() => setReplyTo(null)} />
                )}
              </Stack>
            )}
          </Box>
        ))}
      </Stack>
    </Card>
  );
}

// ---------------------------------------------------------------- ranking

const MEDAL = ['#F5B800', '#9AA5B1', '#C27C3E'];

function RankLine({ row }: { row: CourseRanking['top'][number] }) {
  return (
    <Stack
      direction="row"
      alignItems="center"
      spacing={1.5}
      sx={{ py: 1.25, px: 1.5, borderRadius: 1.5, ...(row.me && { bgcolor: 'primary.lighter' }) }}
    >
      <Box
        sx={{
          width: 32,
          height: 32,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 700,
          fontSize: 14,
          flexShrink: 0,
          color: row.position <= 3 ? 'common.white' : 'text.secondary',
          bgcolor: row.position <= 3 ? MEDAL[row.position - 1] : 'background.neutral',
        }}
      >
        {row.position}
      </Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography variant="subtitle2" noWrap>
          {row.me ? `${row.name} (você)` : row.name}
        </Typography>
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          {row.lessonsDone} aulas
          {row.assessmentsDone ? ` · ${row.assessmentsDone} avaliações` : ''}
          {row.averagePercent !== null ? ` · média ${row.averagePercent}%` : ''}
        </Typography>
      </Box>
      <Typography variant="subtitle1" sx={{ whiteSpace: 'nowrap' }}>
        {row.points} pts
      </Typography>
    </Stack>
  );
}

export function CourseRankingCard({ courseId }: { courseId: string }) {
  const [data, setData] = useState<CourseRanking | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    StudentLearningApi.ranking(courseId)
      .then(setData)
      .catch((err) => setError(err?.message || 'Não foi possível carregar o ranking.'));
  }, [courseId]);

  if (error) return <Alert severity="warning">{error}</Alert>;
  if (!data) {
    return (
      <Box sx={{ py: 6, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  const meInTop = data.top.some((r) => r.me);
  const leader = data.top[0]?.points || 1;

  return (
    <Stack spacing={2}>
      <Card sx={{ p: { xs: 2, sm: 3 }, bgcolor: 'primary.darker', color: 'common.white' }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Iconify icon="solar:cup-star-bold-duotone" width={48} sx={{ color: MEDAL[0] }} />
          <Box sx={{ flex: 1 }}>
            <Typography variant="overline" sx={{ opacity: 0.72 }}>
              Sua posição{data.classroomName ? ` · ${data.classroomName}` : ''}
            </Typography>
            <Typography variant="h3">
              {data.me.position}º <Typography component="span" variant="body2" sx={{ opacity: 0.72 }}>de {data.total}</Typography>
            </Typography>
          </Box>
          <Box sx={{ textAlign: 'right' }}>
            <Typography variant="h4">{data.me.points}</Typography>
            <Typography variant="caption" sx={{ opacity: 0.72 }}>
              pontos
            </Typography>
          </Box>
        </Stack>
        <LinearProgress
          variant="determinate"
          value={Math.min(100, (data.me.points / leader) * 100)}
          sx={{ mt: 2, height: 8, borderRadius: 4, bgcolor: 'rgba(255,255,255,0.16)', '& .MuiLinearProgress-bar': { bgcolor: MEDAL[0] } }}
        />
        <Typography variant="caption" sx={{ display: 'block', mt: 1, opacity: 0.72 }}>
          {data.me.position === 1 ? 'Você está no topo da turma!' : `Faltam ${Math.max(0, leader - data.me.points)} pontos para alcançar o 1º lugar.`}
        </Typography>
      </Card>

      <Card sx={{ p: { xs: 1, sm: 2 } }}>
        <Typography variant="h6" sx={{ px: 1.5, pt: 1, pb: 1 }}>
          Ranking da turma
        </Typography>
        {data.top.map((r) => (
          <RankLine key={`${r.position}-${r.name}`} row={r} />
        ))}
        {!meInTop && (
          <>
            <Typography variant="caption" sx={{ display: 'block', textAlign: 'center', color: 'text.disabled' }}>
              ⋯
            </Typography>
            <RankLine row={data.me} />
          </>
        )}
      </Card>

      <Alert severity="info" icon={<Iconify icon="solar:info-circle-bold" />}>
        Como pontuar: {data.rules.lessonPoints} pontos por aula concluída e até {data.rules.assessmentMaxPoints} pontos por avaliação (pela sua melhor nota).
      </Alert>
    </Stack>
  );
}

// ---------------------------------------------------------------- sobre o curso

function InfoTile({ icon, label, value }: { icon: string; label: string; value: string | number }) {
  return (
    <Card variant="outlined" sx={{ p: 2, flex: '1 1 140px' }}>
      <Iconify icon={icon} width={28} sx={{ color: 'primary.main', mb: 1 }} />
      <Typography variant="h5">{value}</Typography>
      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
        {label}
      </Typography>
    </Card>
  );
}

export function CourseInfoCard({ courseId }: { courseId: string }) {
  const [data, setData] = useState<CourseInfo | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    StudentLearningApi.info(courseId)
      .then(setData)
      .catch((err) => setError(err?.message || 'Não foi possível carregar as informações.'));
  }, [courseId]);

  if (error) return <Alert severity="warning">{error}</Alert>;
  if (!data) {
    return (
      <Box sx={{ py: 6, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  const fmt = (d: string | null) => (d ? new Date(d).toLocaleDateString('pt-BR', { timeZone: 'UTC' }) : null);

  return (
    <Stack spacing={2}>
      <Stack direction="row" flexWrap="wrap" gap={1.5}>
        <InfoTile icon="solar:layers-bold-duotone" label="módulos" value={data.moduleCount} />
        <InfoTile icon="solar:play-circle-bold-duotone" label={`aulas (${data.videoCount} em vídeo)`} value={data.lessonCount} />
        <InfoTile icon="solar:clock-circle-bold-duotone" label="de conteúdo" value={fDuration(data.totalDurationSec) || '—'} />
        <InfoTile icon="solar:chat-round-dots-bold-duotone" label="dúvidas na turma" value={data.commentCount} />
      </Stack>

      <Card sx={{ p: { xs: 2, sm: 3 } }}>
        <Stack spacing={1.5}>
          {data.course.description && <Typography variant="body1">{data.course.description}</Typography>}
          <Divider sx={{ borderStyle: 'dashed' }} />
          {data.classroomName && <InfoLine icon="solar:users-group-rounded-bold-duotone" label="Turma" value={data.classroomName} />}
          {data.course.workload ? <InfoLine icon="solar:hourglass-bold-duotone" label="Carga horária" value={`${data.course.workload} h`} /> : null}
          {data.startAt && (
            <InfoLine
              icon="solar:calendar-bold-duotone"
              label="Período"
              value={data.endAt ? `${fmt(data.startAt)} a ${fmt(data.endAt)}` : `desde ${fmt(data.startAt)}`}
            />
          )}
          {data.teachers.length > 0 && <InfoLine icon="solar:user-speak-bold-duotone" label={data.teachers.length > 1 ? 'Professores' : 'Professor(a)'} value={data.teachers.join(', ')} />}
          {data.fileCount > 0 && <InfoLine icon="solar:file-download-bold-duotone" label="Materiais para baixar" value={String(data.fileCount)} />}
        </Stack>
      </Card>
    </Stack>
  );
}

function InfoLine({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <Stack direction="row" spacing={1.5} alignItems="flex-start">
      <Iconify icon={icon} width={22} sx={{ color: 'text.secondary', mt: 0.25, flexShrink: 0 }} />
      <Box>
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          {label}
        </Typography>
        <Typography variant="body2">{value}</Typography>
      </Box>
    </Stack>
  );
}
