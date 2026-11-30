'use client';

import type { TeacherProfile } from 'src/services/teacher-access';

import { useState, useEffect } from 'react';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import CircularProgress from '@mui/material/CircularProgress';

import { paths } from 'src/routes/paths';

import { TeacherAccessService } from 'src/services/teacher-access';
import { DashboardContent } from 'src/layouts/dashboard';

import { toast } from 'src/components/snackbar';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { useAuthContext } from 'src/auth/hooks';

import { passwordProblem } from './teacher-invite-view';

// ----------------------------------------------------------------------

/** /dashboard/perfil — dados do professor e troca de senha. */
export function TeacherProfileView() {
  const { user, checkUserSession } = useAuthContext();
  const isTeacher = user?.role === 'teacher';

  const [profile, setProfile] = useState<TeacherProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [saving, setSaving] = useState(false);

  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [changing, setChanging] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  useEffect(() => {
    if (!isTeacher) {
      setLoading(false);
      return;
    }
    TeacherAccessService.me()
      .then((data) => {
        setProfile(data);
        setName(data.name ?? '');
        setPhone(data.phoneNumber ?? '');
      })
      .catch(() => toast.error('Não foi possível carregar o perfil'))
      .finally(() => setLoading(false));
  }, [isTeacher]);

  const save = async () => {
    setSaving(true);
    try {
      await TeacherAccessService.updateMe({ name: name.trim(), phoneNumber: phone.trim() || undefined });
      toast.success('Perfil atualizado');
      await checkUserSession?.();
    } catch (err: any) {
      toast.error(err?.message || 'Não foi possível salvar');
    } finally {
      setSaving(false);
    }
  };

  const problem = current ? passwordProblem(next, confirm) : 'Informe a senha atual.';

  const changePassword = async () => {
    setPasswordError('');
    setChanging(true);
    try {
      await TeacherAccessService.changePassword({ currentPassword: current, newPassword: next });
      setCurrent('');
      setNext('');
      setConfirm('');
      toast.success('Senha alterada');
    } catch (err: any) {
      setPasswordError(err?.message || 'Não foi possível alterar a senha');
    } finally {
      setChanging(false);
    }
  };

  return (
    <DashboardContent maxWidth="md">
      <CustomBreadcrumbs heading="Meu perfil" links={[{ name: 'Painel', href: paths.dashboard.root }, { name: 'Meu perfil' }]} sx={{ mb: 3 }} />

      {loading && (
        <Stack alignItems="center" sx={{ py: 8 }}>
          <CircularProgress />
        </Stack>
      )}

      {!loading && !isTeacher && <Alert severity="info">Esta página é do perfil de professor.</Alert>}

      {!loading && isTeacher && profile && (
        <Stack spacing={3}>
          <Card sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 0.5 }}>
              Dados
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
              {profile.schoolName ? `${profile.schoolName} · ` : ''}Login: {profile.loginEmail ?? profile.email}
            </Typography>
            <Stack spacing={2} direction={{ xs: 'column', sm: 'row' }}>
              <TextField label="Nome" value={name} onChange={(e) => setName(e.target.value)} fullWidth />
              <TextField label="Telefone" value={phone} onChange={(e) => setPhone(e.target.value)} fullWidth />
            </Stack>
            <Stack direction="row" justifyContent="flex-end" sx={{ mt: 2 }}>
              <LoadingButton variant="contained" loading={saving} disabled={!name.trim()} onClick={save}>
                Salvar
              </LoadingButton>
            </Stack>
          </Card>

          <Card sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Trocar senha
            </Typography>
            <Stack spacing={2}>
              <TextField label="Senha atual" type="password" value={current} onChange={(e) => setCurrent(e.target.value)} autoComplete="current-password" />
              <TextField label="Nova senha" type="password" value={next} onChange={(e) => setNext(e.target.value)} autoComplete="new-password" />
              <TextField
                label="Confirme a nova senha"
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                autoComplete="new-password"
                helperText={next || confirm ? problem ?? 'Ok' : 'Mínimo de 8 caracteres, com letras e números.'}
              />
              {passwordError && <Alert severity="error">{passwordError}</Alert>}
              <Stack direction="row" justifyContent="flex-end">
                <LoadingButton variant="contained" loading={changing} disabled={!!problem} onClick={changePassword}>
                  Alterar senha
                </LoadingButton>
              </Stack>
            </Stack>
          </Card>
        </Stack>
      )}
    </DashboardContent>
  );
}
