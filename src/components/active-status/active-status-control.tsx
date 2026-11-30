'use client';

import type { AccessStatusTarget } from 'src/services/access-status';

import { useState, useEffect } from 'react';

import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Tooltip from '@mui/material/Tooltip';
import LoadingButton from '@mui/lab/LoadingButton';

import { AccessStatusService } from 'src/services/access-status';

import { Label } from 'src/components/label';
import { toast } from 'src/components/snackbar';
import { ConfirmDialog } from 'src/components/custom-dialog';

// ----------------------------------------------------------------------

const NOUN: Record<AccessStatusTarget, { label: string; female: boolean }> = {
  school: { label: 'Escola', female: true },
  group: { label: 'Grupo', female: false },
  admin: { label: 'Usuário', female: false },
  employee: { label: 'Funcionário', female: false },
};

const EFFECT_OFF: Record<AccessStatusTarget, string> = {
  school: 'Bloqueia o painel da escola, a área do aluno e todos os módulos (ChatFlow, Learning, Growth...).',
  group: 'Bloqueia todas as escolas do grupo: painel, área do aluno e módulos.',
  admin: 'O usuário não consegue mais entrar no painel e a sessão aberta é encerrada na próxima ação.',
  employee: 'O funcionário não consegue mais entrar no painel e a sessão aberta é encerrada na próxima ação.',
};

type Props = {
  target: AccessStatusTarget;
  id: string;
  name?: string;
  /** Situação própria (coluna active). */
  active?: boolean | null;
  /** Escola: liberada de fato (false quando um grupo dela está desativado). */
  effectiveActive?: boolean | null;
  /** Sem o switch: só o selo. */
  readOnly?: boolean;
  onChanged?: (active: boolean) => void;
};

/** Selo Ativo/Desativado + switch com confirmação (só o super admin usa). */
export function ActiveStatusControl({ target, id, name, active, effectiveActive, readOnly, onChanged }: Props) {
  const [value, setValue] = useState(active !== false);
  const [confirm, setConfirm] = useState<boolean | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setValue(active !== false);
  }, [active]);

  const noun = NOUN[target];
  const on = noun.female ? 'Ativa' : 'Ativo';
  const off = noun.female ? 'Desativada' : 'Desativado';
  const blockedByGroup = target === 'school' && value && effectiveActive === false;

  const save = async () => {
    if (confirm === null) return;
    setSaving(true);
    try {
      await AccessStatusService.set(target, id, confirm);
      setValue(confirm);
      onChanged?.(confirm);
      toast.success(`${noun.label} ${confirm ? on.toLowerCase() : off.toLowerCase()}`);
      setConfirm(null);
    } catch (err: any) {
      toast.error(err?.message || 'Não foi possível alterar');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Stack direction="row" alignItems="center" spacing={0.5} onClick={(e) => e.stopPropagation()}>
        <Label variant="soft" color={blockedByGroup ? 'warning' : value ? 'success' : 'error'}>
          {blockedByGroup ? 'Bloqueada pelo grupo' : value ? on : off}
        </Label>
        {!readOnly && (
          <Tooltip title={value ? `Desativar ${noun.label.toLowerCase()}` : `Ativar ${noun.label.toLowerCase()}`}>
            <Switch size="small" checked={value} onChange={(e) => setConfirm(e.target.checked)} />
          </Tooltip>
        )}
      </Stack>

      <ConfirmDialog
        open={confirm !== null}
        onClose={() => !saving && setConfirm(null)}
        title={`${confirm ? 'Ativar' : 'Desativar'} ${noun.label.toLowerCase()}${name ? ` "${name}"` : ''}?`}
        content={
          confirm
            ? 'O acesso volta a funcionar na hora, com os mesmos dados de antes.'
            : `${EFFECT_OFF[target]} Nada é apagado: dá para ativar de novo a qualquer momento.`
        }
        action={
          <LoadingButton variant="contained" color={confirm ? 'primary' : 'error'} loading={saving} onClick={save}>
            {confirm ? 'Ativar' : 'Desativar'}
          </LoadingButton>
        }
      />
    </>
  );
}
