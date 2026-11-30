'use client';

import type { TutorAnswer } from 'src/services/learning-student';

import ReactMarkdown from 'react-markdown';
import { useRef, useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import CircularProgress from '@mui/material/CircularProgress';

import { StudentLearningApi } from 'src/services/learning-student';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

type Turn = { role: 'user' | 'assistant'; content: string; meta?: Omit<TutorAnswer, 'answer'>; error?: boolean };

const SUGGESTIONS = ['Explica esta aula de um jeito mais simples', 'Me dá um exemplo prático', 'Faz 3 perguntas para eu treinar'];

/** Markdown da IA sem HTML bruto (react-markdown não renderiza HTML por padrão). */
function Answer({ text }: { text: string }) {
  return (
    <Box
      sx={{
        typography: 'body2',
        overflowWrap: 'anywhere',
        '& p': { my: 0.75 },
        '& ul, & ol': { pl: 2.5, my: 0.75 },
        '& h1, & h2, & h3, & h4': { typography: 'subtitle1', mt: 1.5, mb: 0.5 },
        '& code': { bgcolor: 'background.neutral', px: 0.5, borderRadius: 0.5 },
      }}
    >
      <ReactMarkdown
        components={{
          a: ({ href, children }) => (
            <Link href={href} target="_blank" rel="noopener noreferrer">
              {children}
            </Link>
          ),
          img: () => null,
        }}
      >
        {text}
      </ReactMarkdown>
    </Box>
  );
}

export function LessonTutor({ lessonId, lessonTitle }: { lessonId: string; lessonTitle: string }) {
  const [enabled, setEnabled] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [question, setQuestion] = useState('');
  const [asking, setAsking] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    StudentLearningApi.tutorStatus()
      .then((r) => setEnabled(r.enabled))
      .catch(() => setEnabled(false));
  }, []);

  useEffect(() => {
    setTurns([]);
  }, [lessonId]);

  useEffect(() => {
    if (turns.length) endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [turns.length, asking]);

  if (!enabled) return null;

  const ask = async (text: string) => {
    const q = text.trim();
    if (!q || asking) return;
    // Só as últimas trocas vão como contexto (economia de tokens).
    const history = turns.filter((t) => !t.error).slice(-4).map(({ role, content }) => ({ role, content }));
    setTurns((t) => [...t, { role: 'user', content: q }]);
    setQuestion('');
    setAsking(true);
    try {
      const { answer, ...meta } = await StudentLearningApi.askTutor(lessonId, q, history);
      setTurns((t) => [...t, { role: 'assistant', content: answer, meta }]);
    } catch (err: any) {
      setTurns((t) => [...t, { role: 'assistant', content: err?.message || 'Não consegui responder agora. Tente de novo.', error: true }]);
    } finally {
      setAsking(false);
    }
  };

  return (
    <Card sx={{ p: { xs: 2, sm: 3 }, border: (t) => `1px solid ${t.palette.primary.light}` }}>
      <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1.5 }}>
        <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
          <Iconify icon="solar:stars-bold-duotone" width={24} />
        </Avatar>
        <Box sx={{ flex: 1 }}>
          <Typography variant="h6">Tutor IA</Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            Tira dúvidas sobre “{lessonTitle}” e confere as informações na internet.
          </Typography>
        </Box>
      </Stack>

      {!turns.length && (
        <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mb: 1.5 }}>
          {SUGGESTIONS.map((s) => (
            <Chip key={s} label={s} variant="outlined" onClick={() => ask(s)} />
          ))}
        </Stack>
      )}

      <Stack spacing={1.5} sx={{ mb: turns.length ? 2 : 0 }}>
        {turns.map((t, i) =>
          t.role === 'user' ? (
            <Box key={i} sx={{ alignSelf: 'flex-end', maxWidth: '85%', bgcolor: 'primary.lighter', px: 1.75, py: 1, borderRadius: 2 }}>
              <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                {t.content}
              </Typography>
            </Box>
          ) : (
            <Box key={i} sx={{ bgcolor: t.error ? 'error.lighter' : 'background.neutral', px: 1.75, py: 1.25, borderRadius: 2 }}>
              {t.error ? <Typography variant="body2">{t.content}</Typography> : <Answer text={t.content} />}
              {t.meta?.searched && (
                <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mt: 1, color: 'success.main' }}>
                  <Iconify icon="solar:shield-check-bold" width={16} />
                  <Typography variant="caption">Conferido na internet</Typography>
                </Stack>
              )}
              {!!t.meta?.sources.length && (
                <Stack direction="row" flexWrap="wrap" gap={0.75} sx={{ mt: 1 }}>
                  {t.meta.sources.map((s) => (
                    <Chip
                      key={s.url}
                      size="small"
                      clickable
                      component="a"
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      icon={<Iconify icon="solar:link-bold" width={14} />}
                      label={s.title}
                    />
                  ))}
                </Stack>
              )}
            </Box>
          )
        )}
        {asking && (
          <Stack direction="row" spacing={1} alignItems="center" sx={{ color: 'text.secondary' }}>
            <CircularProgress size={16} />
            <Typography variant="caption">Pesquisando e preparando a resposta...</Typography>
          </Stack>
        )}
        <div ref={endRef} />
      </Stack>

      <Stack direction="row" spacing={1} alignItems="flex-end">
        <TextField
          fullWidth
          multiline
          maxRows={5}
          size="small"
          placeholder="Pergunte ao tutor..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              ask(question);
            }
          }}
          inputProps={{ maxLength: 2000 }}
        />
        <IconButton color="primary" disabled={!question.trim() || asking} onClick={() => ask(question)} sx={{ bgcolor: 'primary.lighter' }}>
          <Iconify icon="solar:plain-bold" />
        </IconButton>
      </Stack>
      <Typography variant="caption" sx={{ display: 'block', mt: 1, color: 'text.disabled' }}>
        A IA pode errar: confira com o professor em caso de dúvida. Não envie dados pessoais; eles são mascarados antes de ir para a IA.{' '}
        <a href="/privacidade" target="_blank" rel="noopener">
          Privacidade
        </a>
      </Typography>
    </Card>
  );
}
