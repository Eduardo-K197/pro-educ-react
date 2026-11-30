'use client';

import type { LessonComment } from 'src/services/learning-student';

import { useMemo, useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';

import { ApiService } from 'src/services/api/api';

import { Iconify } from 'src/components/iconify';
import { EmptyContent } from 'src/components/empty-content';

import { LessonComments } from '../learning-student/student-social';

// ----------------------------------------------------------------------

type Recent = {
  id: string;
  lessonId: string;
  lessonTitle: string;
  authorType: string;
  authorName: string;
  body: string;
  createdAt: string;
  answered: boolean;
};

/** Comentários pelo painel: professor/escola responde e modera. */
const panelApi = {
  list: (lessonId: string) => ApiService.get<LessonComment[]>(`/learning/lessons/${lessonId}/comments`),
  send: (lessonId: string, body: string, parentId?: string | null) =>
    ApiService.post<object, LessonComment[]>(`/learning/lessons/${lessonId}/comments`, { body, parentId }),
  remove: (commentId: string) => ApiService.delete(`/learning/comments/${commentId}`),
};

export function LearningCommentsTab({ courseId }: { courseId: string }) {
  const [items, setItems] = useState<Recent[] | null>(null);
  const [lesson, setLesson] = useState<{ id: string; title: string } | null>(null);
  const [onlyOpen, setOnlyOpen] = useState(false);

  const load = useCallback(() => {
    ApiService.get<Recent[]>(`/learning/courses/${courseId}/comments`)
      .then(setItems)
      .catch(() => setItems([]));
  }, [courseId]);

  useEffect(() => {
    load();
  }, [load]);

  const shown = useMemo(() => (items ?? []).filter((c) => !onlyOpen || !c.answered), [items, onlyOpen]);
  const open = (items ?? []).filter((c) => !c.answered).length;

  if (lesson) {
    return (
      <Stack spacing={2}>
        <Button
          size="small"
          startIcon={<Iconify icon="eva:arrow-ios-back-fill" />}
          onClick={() => {
            setLesson(null);
            load();
          }}
          sx={{ alignSelf: 'flex-start' }}
        >
          Todas as dúvidas
        </Button>
        <LessonComments lessonId={lesson.id} api={panelApi} title={`Aula: ${lesson.title}`} />
      </Stack>
    );
  }

  if (items === null) {
    return (
      <Box sx={{ py: 6, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Stack spacing={2}>
      <Stack direction="row" spacing={1} alignItems="center">
        <Chip label={`Todas (${items.length})`} color={onlyOpen ? 'default' : 'primary'} onClick={() => setOnlyOpen(false)} />
        <Chip label={`Sem resposta (${open})`} color={onlyOpen ? 'warning' : 'default'} onClick={() => setOnlyOpen(true)} />
      </Stack>
      {!shown.length && <EmptyContent filled title={onlyOpen ? 'Nenhuma dúvida sem resposta' : 'Os alunos ainda não comentaram neste curso'} sx={{ py: 6 }} />}
      {shown.map((c) => (
        <Card key={c.id} sx={{ p: 2, cursor: 'pointer' }} onClick={() => setLesson({ id: c.lessonId, title: c.lessonTitle })}>
          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" sx={{ mb: 0.5 }}>
            <Typography variant="subtitle2">{c.authorName}</Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              em {c.lessonTitle} · {new Date(c.createdAt).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}
            </Typography>
            <Box sx={{ flex: 1 }} />
            <Chip size="small" variant="soft" color={c.answered ? 'success' : 'warning'} label={c.answered ? 'Respondida' : 'Aguardando resposta'} />
          </Stack>
          <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
            {c.body}
          </Typography>
        </Card>
      ))}
    </Stack>
  );
}
