import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------
// Política de senha do painel (a mesma da API): 8+ caracteres, letras e números.

export function passwordRules(password: string, confirm: string) {
  return [
    { label: 'Pelo menos 8 caracteres', ok: password.length >= 8 },
    { label: 'Letras e números', ok: /[A-Za-zÀ-ÿ]/.test(password) && /\d/.test(password) },
    { label: 'Confirmação igual à nova senha', ok: !!password && password === confirm },
  ];
}

export function passwordProblem(password: string, confirm: string) {
  if (password.length < 8) return 'A senha precisa ter pelo menos 8 caracteres.';
  if (new TextEncoder().encode(password).length > 72)
    return 'A senha pode ter no máximo 72 caracteres.';
  if (!/[A-Za-zÀ-ÿ]/.test(password) || !/\d/.test(password))
    return 'A senha precisa ter letras e números.';
  if (password !== confirm) return 'As senhas não conferem.';
  return null;
}

export function PasswordRules({ password, confirm }: { password: string; confirm: string }) {
  return (
    <Stack spacing={0.5} data-testid="password-rules">
      {passwordRules(password, confirm).map((rule) => (
        <Box key={rule.label} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Iconify
            width={16}
            icon={rule.ok ? 'eva:checkmark-circle-2-fill' : 'eva:radio-button-off-fill'}
            sx={{ color: rule.ok ? 'success.main' : 'text.disabled' }}
          />
          <Typography variant="caption" sx={{ color: rule.ok ? 'text.primary' : 'text.secondary' }}>
            {rule.label}
          </Typography>
        </Box>
      ))}
    </Stack>
  );
}
