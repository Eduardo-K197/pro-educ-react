'use client';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Alert from '@mui/material/Alert';
import TextField from '@mui/material/TextField';
import LoadingButton from '@mui/lab/LoadingButton';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';
import { useSearchParams } from 'src/routes/hooks';

import { PanelPasswordApi } from 'src/services/panel-password';

import { Iconify } from 'src/components/iconify';

import { FormHead } from '../../components/form-head';

// ----------------------------------------------------------------------

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** /auth/jwt/forgot-password — pede o link de redefinição por e-mail. */
export function JwtForgotPasswordView() {
  const searchParams = useSearchParams();
  const [email, setEmail] = useState(searchParams?.get('email') ?? '');
  const [sending, setSending] = useState(false);
  const [doneMessage, setDoneMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const valid = EMAIL_RE.test(email.trim());

  const submit = async () => {
    setErrorMsg('');
    setSending(true);
    try {
      const data = await PanelPasswordApi.forgot(email.trim());
      setDoneMessage(data.message);
    } catch (err: any) {
      setErrorMsg(
        err?.message || 'Não foi possível enviar agora. Tente novamente em alguns minutos.'
      );
    } finally {
      setSending(false);
    }
  };

  const backToSignIn = (
    <Link
      component={RouterLink}
      href={paths.auth.jwt.signIn}
      variant="subtitle2"
      color="inherit"
      sx={{ alignSelf: 'center', display: 'inline-flex', alignItems: 'center', gap: 0.5 }}
    >
      <Iconify icon="eva:arrow-ios-back-fill" width={16} />
      Voltar para o login
    </Link>
  );

  if (doneMessage) {
    return (
      <>
        <FormHead
          title="Confira seu e-mail"
          description="Se não chegar em alguns minutos, verifique a caixa de spam ou peça um novo link."
          sx={{ textAlign: { xs: 'center', md: 'left' } }}
        />
        <Box gap={3} display="flex" flexDirection="column">
          <Alert severity="success">{doneMessage}</Alert>
          {backToSignIn}
        </Box>
      </>
    );
  }

  return (
    <>
      <FormHead
        title="Esqueceu a senha?"
        description="Informe o e-mail que você usa para entrar no painel. Enviaremos um link para você criar uma nova senha."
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
          if (valid && !sending) submit();
        }}
      >
        <TextField
          fullWidth
          autoFocus
          type="email"
          label="Endereço de e-mail"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          InputLabelProps={{ shrink: true }}
        />
        <LoadingButton
          fullWidth
          size="large"
          type="submit"
          variant="contained"
          color="inherit"
          loading={sending}
          disabled={!valid}
          loadingIndicator="Enviando..."
        >
          Enviar link
        </LoadingButton>
        {backToSignIn}
      </Box>
    </>
  );
}
