'use client';

import type { TeacherInviteInfo } from 'src/services/teacher-access';

import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';
import CircularProgress from '@mui/material/CircularProgress';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';
import { useSearchParams } from 'src/routes/hooks';

import { TeacherInviteApi } from 'src/services/teacher-access';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

function PasswordField({ label, value, onChange, autoComplete }: { label: string; value: string; onChange: (v: string) => void; autoComplete: string }) {
  const [show, setShow] = useState(false);
  return (
    <TextField
      label={label}
      type={show ? 'text' : 'password'}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      autoComplete={autoComplete}
      fullWidth
      InputProps={{
        endAdornment: (
          <InputAdornment position="end">
            <IconButton onClick={() => setShow((v) => !v)} edge="end" aria-label="Mostrar senha">
              <Iconify icon={show ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
            </IconButton>
          </InputAdornment>
        ),
      }}
    />
  );
}

export function passwordProblem(password: string, confirm: string) {
  if (password.length < 8) return 'A senha precisa ter pelo menos 8 caracteres.';
  if (!/[A-Za-zÀ-ÿ]/.test(password) || !/\d/.test(password)) return 'A senha precisa ter letras e números.';
  if (password !== confirm) return 'As senhas não conferem.';
  return null;
}

/** /professor/convite?token=... — o professor define a senha do painel. */
export function TeacherInviteView() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token') ?? '';

  const [info, setInfo] = useState<TeacherInviteInfo | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [saving, setSaving] = useState(false);
  const [doneEmail, setDoneEmail] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      setError('Link inválido.');
      setLoading(false);
      return;
    }
    TeacherInviteApi.inspect(token)
      .then(setInfo)
      .catch((err) => setError(err?.message || 'Link inválido.'))
      .finally(() => setLoading(false));
  }, [token]);

  const existing = !!info?.accountExists;
  const problem = existing ? (password ? null : 'Informe sua senha atual.') : passwordProblem(password, confirm);

  const submit = async () => {
    setSubmitError('');
    setSaving(true);
    try {
      const result = await TeacherInviteApi.accept(token, existing ? { currentPassword: password } : { password });
      setDoneEmail(result.email);
    } catch (err: any) {
      setSubmitError(err?.message || 'Não foi possível concluir.');
    } finally {
      setSaving(false);
    }
  };

  const signInHref = `${paths.auth.jwt.signIn}${doneEmail ? `?email=${encodeURIComponent(doneEmail)}` : ''}`;

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
      <Card sx={{ p: { xs: 3, sm: 4 }, width: 1, maxWidth: 460 }}>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
          <Iconify icon="solar:user-id-bold-duotone" width={28} sx={{ color: 'primary.main' }} />
          <Typography variant="overline" sx={{ color: 'text.secondary' }}>
            ProEduc · Acesso do professor
          </Typography>
        </Stack>

        {loading && (
          <Box sx={{ py: 6, display: 'flex', justifyContent: 'center' }}>
            <CircularProgress />
          </Box>
        )}

        {!loading && (error || !info) && (
          <Stack spacing={2}>
            <Typography variant="h5">Link indisponível</Typography>
            <Alert severity="error">{error || 'Link inválido.'}</Alert>
            <Button component={RouterLink} href={paths.auth.jwt.signIn} variant="outlined">
              Ir para o login
            </Button>
          </Stack>
        )}

        {!loading && info && doneEmail && (
          <Stack spacing={2}>
            <Typography variant="h5">Tudo pronto!</Typography>
            <Alert severity="success">
              {existing ? 'Acesso confirmado.' : 'Senha definida.'} Entre no painel com <strong>{doneEmail}</strong>.
            </Alert>
            <Button component={RouterLink} href={signInHref} variant="contained" size="large">
              Entrar no painel
            </Button>
          </Stack>
        )}

        {!loading && info && !doneEmail && (
          <>
            <Typography variant="h5" sx={{ mb: 1 }}>
              {existing ? 'Confirmar acesso' : info.purpose === 'reset' ? 'Definir nova senha' : 'Criar sua senha'}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
              {info.schoolName || 'A escola'} liberou o acesso de <strong>{info.teacherName}</strong> ao painel. Login:{' '}
              <strong>{info.email}</strong>
              {existing ? '. Este e-mail já tem senha em outra escola: confirme com a senha atual.' : ''}
            </Typography>
            <Stack
              component="form"
              spacing={2.5}
              onSubmit={(e) => {
                e.preventDefault();
                if (!problem) submit();
              }}
            >
              <PasswordField
                label={existing ? 'Senha atual' : 'Nova senha'}
                value={password}
                onChange={setPassword}
                autoComplete={existing ? 'current-password' : 'new-password'}
              />
              {!existing && <PasswordField label="Confirme a senha" value={confirm} onChange={setConfirm} autoComplete="new-password" />}
              {!existing && (
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  Mínimo de 8 caracteres, com letras e números.
                </Typography>
              )}
              {submitError && <Alert severity="error">{submitError}</Alert>}
              <LoadingButton type="submit" variant="contained" size="large" loading={saving} disabled={!!problem}>
                {existing ? 'Confirmar acesso' : 'Salvar senha'}
              </LoadingButton>
            </Stack>
          </>
        )}
      </Card>
    </Box>
  );
}
