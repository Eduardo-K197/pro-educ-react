'use client';

import type { TeacherInviteLink, TeacherAccessStatus } from 'src/services/teacher-access';

import { useState, useEffect, useCallback } from 'react';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';

import { fDateTime } from 'src/utils/format-time';

import { teacherInviteUrl, TeacherAccessService } from 'src/services/teacher-access';

import { Label } from 'src/components/label';
import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';

import { useAuthContext } from 'src/auth/hooks';

// ----------------------------------------------------------------------

const STATUS: Record<TeacherAccessStatus['status'], { label: string; color: 'success' | 'warning' | 'default' }> = {
  active: { label: 'Acesso ativo', color: 'success' },
  pending: { label: 'Convite pendente', color: 'warning' },
  none: { label: 'Sem acesso', color: 'default' },
};

/**
 * Ficha do professor → acesso ao painel. O admin gera um link de uso único
 * (72 h) para o professor definir a própria senha; revogar bloqueia o login.
 */
export function TeacherAccessCard({ teacherId }: { teacherId: string }) {
  const { user } = useAuthContext();
  const allowed = user?.role === 'admin' || user?.role === 'superAdmin';

  const [access, setAccess] = useState<TeacherAccessStatus | null>(null);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [revokeOpen, setRevokeOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [initialPassword, setInitialPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [link, setLink] = useState<TeacherInviteLink | null>(null);

  const load = useCallback(() => {
    TeacherAccessService.status(teacherId)
      .then(setAccess)
      .catch(() => setAccess(null));
  }, [teacherId]);

  useEffect(() => {
    if (allowed) load();
  }, [allowed, load]);

  if (!allowed || !access) return null;

  const active = access.status === 'active';

  const openInvite = () => {
    setEmail(access.login?.email ?? access.pendingInvite?.email ?? access.teacher.email ?? '');
    setInitialPassword('');
    setInviteOpen(true);
  };

  // Acesso direto (sem link): senha informada ou temporária enviada por e-mail.
  const grantAccess = async () => {
    if (initialPassword && (initialPassword.length < 8 || !/[A-Za-zÀ-ÿ]/.test(initialPassword) || !/\d/.test(initialPassword))) {
      toast.error('A senha precisa ter pelo menos 8 caracteres, com letras e números.');
      return;
    }
    setSaving(true);
    try {
      const data = await TeacherAccessService.grant(teacherId, {
        email: email.trim() || undefined,
        password: initialPassword || undefined,
      });
      setInviteOpen(false);
      setInitialPassword('');
      toast.success(
        data.temporaryPasswordSent
          ? `Acesso criado. A senha temporária foi enviada para ${data.email}.`
          : `Acesso criado para ${data.email}.`
      );
      load();
    } catch (err: any) {
      toast.error(err?.message || 'Não foi possível criar o acesso');
    } finally {
      setSaving(false);
    }
  };

  const sendInvite = async () => {
    setSaving(true);
    try {
      const data = await TeacherAccessService.invite(teacherId, active ? undefined : email.trim() || undefined);
      setInviteOpen(false);
      setLink(data);
      load();
    } catch (err: any) {
      toast.error(err?.message || 'Não foi possível gerar o link');
    } finally {
      setSaving(false);
    }
  };

  const revoke = async () => {
    setSaving(true);
    try {
      await TeacherAccessService.revoke(teacherId);
      setRevokeOpen(false);
      toast.success('Acesso revogado');
      load();
    } catch (err: any) {
      toast.error(err?.message || 'Não foi possível revogar');
    } finally {
      setSaving(false);
    }
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Link copiado');
    } catch {
      toast.error('Copie o link manualmente');
    }
  };

  const status = STATUS[access.status];

  return (
    <Card sx={{ p: 3, mb: 3 }} data-testid="teacher-access-card">
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} alignItems={{ sm: 'center' }}>
        <Stack sx={{ flex: 1 }} spacing={0.5}>
          <Stack direction="row" spacing={1} alignItems="center">
            <Typography variant="h6">Acesso ao painel</Typography>
            <Label color={status.color}>{status.label}</Label>
          </Stack>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {active && (
              <>
                Login: <strong>{access.login?.email}</strong>. O professor vê só os cursos, turmas e aulas dele.
              </>
            )}
            {access.status === 'pending' && access.pendingInvite && (
              <>
                Convite enviado para <strong>{access.pendingInvite.email}</strong>, válido até{' '}
                {fDateTime(access.pendingInvite.expiresAt, 'DD/MM/YYYY HH:mm')}.
              </>
            )}
            {access.status === 'none' &&
              'Gere um link de uso único (vale 72 h) para o professor definir a própria senha, ou crie o acesso direto (com senha ou senha temporária por e-mail).'}
          </Typography>
        </Stack>
        <Stack direction="row" spacing={1}>
          <Button size="small" variant="outlined" onClick={openInvite} startIcon={<Iconify icon={active ? 'solar:key-bold' : 'solar:letter-bold'} />}>
            {active ? 'Link para nova senha' : access.status === 'pending' ? 'Gerar novo convite' : 'Dar acesso'}
          </Button>
          {access.status !== 'none' && (
            <Button size="small" variant="outlined" color="error" onClick={() => setRevokeOpen(true)} startIcon={<Iconify icon="solar:forbidden-circle-bold" />}>
              {active ? 'Revogar acesso' : 'Cancelar convite'}
            </Button>
          )}
        </Stack>
      </Stack>

      <Dialog open={inviteOpen} onClose={() => setInviteOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>{active ? 'Link para nova senha' : 'Dar acesso ao painel'}</DialogTitle>
        <DialogContent>
          <TextField
            label="E-mail de acesso"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
            disabled={active}
            sx={{ mt: 1 }}
            helperText={active ? 'Para trocar o e-mail, revogue o acesso e convide de novo.' : 'Será o login do professor no painel.'}
          />
          {!active && (
            <TextField
              label="Senha inicial (opcional)"
              type="password"
              value={initialPassword}
              onChange={(e) => setInitialPassword(e.target.value)}
              fullWidth
              autoComplete="new-password"
              sx={{ mt: 2 }}
              inputProps={{ 'data-testid': 'teacher-initial-password' }}
              helperText="Deixe em branco para enviar uma senha temporária por e-mail. Usada só em “Criar acesso”; o link não precisa de senha."
            />
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setInviteOpen(false)}>Cancelar</Button>
          {!active && (
            <LoadingButton variant="outlined" loading={saving} disabled={!email.trim()} onClick={grantAccess}>
              Criar acesso
            </LoadingButton>
          )}
          <LoadingButton variant="contained" loading={saving} disabled={!email.trim()} onClick={sendInvite}>
            Gerar link
          </LoadingButton>
        </DialogActions>
      </Dialog>

      <Dialog open={revokeOpen} onClose={() => setRevokeOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>{active ? 'Revogar acesso?' : 'Cancelar convite?'}</DialogTitle>
        <DialogContent>
          <Typography variant="body2">
            {active
              ? 'O professor deixa de entrar no painel desta escola na hora. Para liberar de novo, gere um novo convite.'
              : 'O link enviado deixa de funcionar.'}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRevokeOpen(false)}>Voltar</Button>
          <LoadingButton variant="contained" color="error" loading={saving} onClick={revoke}>
            {active ? 'Revogar' : 'Cancelar convite'}
          </LoadingButton>
        </DialogActions>
      </Dialog>

      <Dialog open={!!link} onClose={() => setLink(null)} fullWidth maxWidth="sm">
        <DialogTitle>{link?.purpose === 'reset' ? 'Link para nova senha' : 'Link de convite gerado'}</DialogTitle>
        <DialogContent>
          {link && (
            <Stack spacing={2} sx={{ pt: 1 }}>
              <Alert severity="warning">
                Este link aparece só agora e funciona uma única vez até {fDateTime(link.expiresAt, 'DD/MM/YYYY HH:mm')}. Envie somente para{' '}
                <strong>{link.email}</strong>.
              </Alert>
              {link.accountExists && (
                <Alert severity="info">Este e-mail já é login de professor em outra escola: ao abrir o link, ele confirma com a senha atual.</Alert>
              )}
              <TextField
                value={teacherInviteUrl(link)}
                fullWidth
                InputProps={{ readOnly: true }}
                inputProps={{ 'data-testid': 'teacher-invite-url' }}
                onFocus={(e) => e.target.select()}
              />
            </Stack>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setLink(null)}>Fechar</Button>
          <Button variant="contained" startIcon={<Iconify icon="solar:copy-bold" />} onClick={() => link && copy(teacherInviteUrl(link))}>
            Copiar link
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  );
}
