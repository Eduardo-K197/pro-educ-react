'use client';

import type { ResetTokenInfo } from 'src/services/panel-password';

import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import LoadingButton from '@mui/lab/LoadingButton';
import CircularProgress from '@mui/material/CircularProgress';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';
import { useRouter, useSearchParams } from 'src/routes/hooks';

import { PanelPasswordApi } from 'src/services/panel-password';

import { FormHead } from '../../components/form-head';
import { PasswordField } from '../../components/password-field';
import { PasswordRules, passwordProblem } from '../../components/password-rules';

// ----------------------------------------------------------------------

/** /auth/jwt/reset-password?token=... — define a nova senha pelo link do e-mail. */
export function JwtResetPasswordView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams?.get('token') ?? '';

  const [info, setInfo] = useState<ResetTokenInfo | null>(null);
  const [linkError, setLinkError] = useState('');
  const [loading, setLoading] = useState(true);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!token) {
      setLinkError('Link inválido.');
      setLoading(false);
      return;
    }
    PanelPasswordApi.inspect(token)
      .then(setInfo)
      .catch((err) => setLinkError(err?.message || 'Link inválido.'))
      .finally(() => setLoading(false));
  }, [token]);

  const problem = passwordProblem(password, confirm);

  const submit = async () => {
    setErrorMsg('');
    setSaving(true);
    try {
      const result = await PanelPasswordApi.reset(token, password);
      const query = new URLSearchParams({ reset: '1', email: result.email });
      router.replace(`${paths.auth.jwt.signIn}?${query.toString()}`);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Não foi possível alterar a senha.');
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ py: 8, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (linkError || !info) {
    return (
      <>
        <FormHead title="Link indisponível" sx={{ textAlign: { xs: 'center', md: 'left' } }} />
        <Box gap={3} display="flex" flexDirection="column">
          <Alert severity="error">{linkError || 'Link inválido.'}</Alert>
          <Button
            component={RouterLink}
            href={paths.auth.jwt.forgotPassword}
            variant="contained"
            color="inherit"
            size="large"
          >
            Pedir um novo link
          </Button>
          <Button
            component={RouterLink}
            href={paths.auth.jwt.signIn}
            variant="outlined"
            color="inherit"
          >
            Ir para o login
          </Button>
        </Box>
      </>
    );
  }

  return (
    <>
      <FormHead
        title="Criar nova senha"
        description={
          <>
            Conta <strong>{info.email}</strong>. Escolha uma senha nova para entrar no painel.
          </>
        }
        sx={{ textAlign: { xs: 'center', md: 'left' } }}
      />

      {!!errorMsg && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {errorMsg}
        </Alert>
      )}

      <Box
        component="form"
        gap={3}
        display="flex"
        flexDirection="column"
        onSubmit={(e) => {
          e.preventDefault();
          if (!problem && !saving) submit();
        }}
      >
        <PasswordField
          label="Nova senha"
          autoFocus
          autoComplete="new-password"
          value={password}
          onChange={setPassword}
        />
        <PasswordField
          label="Confirme a nova senha"
          autoComplete="new-password"
          value={confirm}
          onChange={setConfirm}
        />
        <PasswordRules password={password} confirm={confirm} />
        <LoadingButton
          fullWidth
          size="large"
          type="submit"
          variant="contained"
          color="inherit"
          loading={saving}
          disabled={!!problem}
          loadingIndicator="Salvando..."
        >
          Salvar nova senha
        </LoadingButton>
      </Box>
    </>
  );
}
