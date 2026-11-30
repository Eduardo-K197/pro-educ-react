'use client';

import ReactMarkdown from 'react-markdown';
import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Collapse from '@mui/material/Collapse';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';

import { ApiService } from 'src/services/api/api';

import { Iconify } from 'src/components/iconify';
import { EmptyContent } from 'src/components/empty-content';

// ----------------------------------------------------------------------

type TutorQuestion = {
  id: string;
  lessonId: string;
  lessonTitle: string;
  question: string;
  answer: string;
  sources: { title: string; url: string }[];
  searched: boolean;
  hits: number;
  updatedAt: string;
};

/** O que os alunos perguntam ao Tutor IA (mais repetidas primeiro): mostra onde a turma trava. */
export function LearningTutorTab({ courseId }: { courseId: string }) {
  const [items, setItems] = useState<TutorQuestion[] | null>(null);
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    ApiService.get<TutorQuestion[]>(`/learning/courses/${courseId}/tutor-questions`)
      .then(setItems)
      .catch(() => setItems([]));
  }, [courseId]);

  if (items === null) {
    return (
      <Box sx={{ py: 6, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!items.length) {
    return <EmptyContent filled title="Os alunos ainda não perguntaram ao Tutor IA neste curso" sx={{ py: 6 }} />;
  }

  return (
    <Stack spacing={1.5}>
      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        Perguntas feitas ao Tutor IA nas aulas. As mais repetidas aparecem primeiro e mostram onde a turma tem mais dúvida.
      </Typography>
      {items.map((q) => (
        <Card key={q.id} sx={{ p: 2, cursor: 'pointer' }} onClick={() => setOpen(open === q.id ? null : q.id)}>
          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
            <Iconify icon="solar:stars-bold-duotone" sx={{ color: 'primary.main' }} />
            <Typography variant="subtitle2" sx={{ flex: 1, minWidth: 200 }}>
              {q.question}
            </Typography>
            {q.hits > 1 && <Chip size="small" color="warning" variant="soft" label={`${q.hits}x`} />}
            {q.searched && <Chip size="small" color="success" variant="soft" label="Conferido na internet" />}
          </Stack>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {q.lessonTitle} · {new Date(q.updatedAt).toLocaleDateString('pt-BR')}
          </Typography>
          <Collapse in={open === q.id} unmountOnExit>
            <Box sx={{ mt: 1.5, p: 1.5, borderRadius: 1, bgcolor: 'background.neutral', typography: 'body2', '& p': { my: 0.75 }, '& ul, & ol': { pl: 2.5 } }}>
              <ReactMarkdown components={{ img: () => null }}>{q.answer}</ReactMarkdown>
              {!!q.sources.length && (
                <Stack direction="row" flexWrap="wrap" gap={0.75} sx={{ mt: 1 }}>
                  {q.sources.map((s) => (
                    <Chip
                      key={s.url}
                      size="small"
                      clickable
                      component="a"
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      label={s.title}
                      onClick={(e: React.MouseEvent) => e.stopPropagation()}
                    />
                  ))}
                </Stack>
              )}
            </Box>
          </Collapse>
        </Card>
      ))}
    </Stack>
  );
}
