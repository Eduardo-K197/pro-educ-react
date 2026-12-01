'use client';

import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Alert from '@mui/material/Alert';
import LoadingButton from '@mui/lab/LoadingButton';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { STORAGE_KEYS } from 'src/utils/axios';

import { PanelPasswordApi } from 'src/services/panel-password';

import { useAfterLogin } from './use-after-login';
import { signOut } from '../../context/jwt/action';
import { FormHead } from '../../components/form-head';
import { STORAGE_KEY } from '../../context/jwt/constant';
import { PasswordField } from '../../components/password-field';
import { PasswordRules, passwordProblem } from '../../components/password-rules';

// ----------------------------------------------------------------------

/**
 * Troca obrigatória de senha no primeiro acesso (senha temporária enviada por
 * e-mail ou senha padrão antiga do professor). Vale para todos os papéis do painel.
 */
export function JwtChangePasswordView() {
  const router = useRouter();
  const { proceed, chooser } = useAfterLogin();

  const [current, setCurrent] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Sem sessão não há o que trocar: volta para o login.
  useEffect(() => {
    if (typeof window !== 'undefined' && !sessionStorage.getItem(STORAGE_KEY)) {
      router.replace(paths.auth.jwt.signIn);
    }
  }, [router]);

  const problem = !current ? 'Informe a senha atual.' : passwordProblem(password, confirm);

  const submit = async () => {
    setErrorMsg('');
    setSaving(true);
    try {
      await PanelPasswordApi.changeMine({ currentPassword: current, newPassword: password });
      if (typeof window !== 'undefined') sessionStorage.removeItem(STORAGE_KEYS.mustChangePassword);
      await proceed();
    } catch (err: any) {
      setErrorMsg(err?.response?.data?.error || err?.message || 'Erro ao alterar senha.');
    } finally {
      setSaving(false);
    }
  };

  const leave = async () => {
    if (typeof window !== 'undefined') sessionStorage.removeItem(STORAGE_KEYS.mustChangePassword);
    await signOut();
    router.replace(paths.auth.jwt.signIn);
  };

  if (chooser) return chooser;

  return (
    <>
      <FormHead
        title="Crie sua senha"
        description="Este é seu primeiro acesso. Por segurança, troque a senha temporária por uma senha só sua para continuar."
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
          label="Senha atual"
          helperText="A senha com que você acabou de entrar (a temporária, se recebeu por e-mail)."
          autoFocus
          autoComplete="current-password"
          value={current}
          onChange={setCurrent}
        />
        <PasswordField
          label="Nova senha"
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
          color="primary"
          size="large"
          type="submit"
          variant="contained"
          loading={saving}
          disabled={!!problem}
          loadingIndicator="Salvando..."
        >
          Salvar senha e entrar
        </LoadingButton>
        <Link
          component="button"
          type="button"
          variant="body2"
          color="inherit"
          onClick={leave}
          sx={{ alignSelf: 'center' }}
        >
          Sair
        </Link>
      </Box>
    </>
  );
}
