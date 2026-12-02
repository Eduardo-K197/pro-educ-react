'use client';

import type { CrmTransferUnit, CrmConversation } from 'src/types/services/crm';

import { useState, useEffect } from 'react';

import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Radio from '@mui/material/Radio';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import MenuItem from '@mui/material/MenuItem';
import Checkbox from '@mui/material/Checkbox';
import TextField from '@mui/material/TextField';
import RadioGroup from '@mui/material/RadioGroup';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import FormControlLabel from '@mui/material/FormControlLabel';

import { CrmService } from 'src/services/crm';

import { toast } from 'src/components/snackbar';

// ----------------------------------------------------------------------

type Target = 'unit' | 'queue' | 'central';

type Props = {
  open: boolean;
  onClose: () => void;
  conversation: CrmConversation;
  /** A conversa saiu desta escola/atendente (o socket também avisa). */
  onDone: () => void;
};

/**
 * Número do grupo. Triagem (login central): transferir para uma unidade (e setor) ou mandar para a fila do grupo.
 * Conversa de unidade (quando a configuração permite): devolver para a fila do grupo ou para o login central.
 */
export function CrmUnitTransferDialog({ open, onClose, conversation, onDone }: Props) {
  const triage = !!conversation.sharedTriage;
  const [target, setTarget] = useState<Target>(triage ? 'unit' : 'queue');
  const [units, setUnits] = useState<CrmTransferUnit[]>([]);
  const [schoolId, setSchoolId] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [sendMessage, setSendMessage] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setTarget(triage ? 'unit' : 'queue');
    setSchoolId('');
    setDepartmentId('');
    setSendMessage(true);
    if (triage) {
      CrmService.listTransferUnits(conversation.id)
        .then(setUnits)
        .catch(() => setUnits([]));
    }
  }, [open, triage, conversation.id]);

  const unit = units.find((u) => u.schoolId === schoolId);

  const submit = async () => {
    setSaving(true);
    try {
      if (target === 'unit') {
        await CrmService.transferToUnit(conversation.id, { schoolId, departmentId: departmentId || null, sendMessage });
        toast.success(`Conversa transferida para ${unit?.name ?? 'a unidade'}`);
      } else {
        await CrmService.returnToGroup(conversation.id, target);
        toast.success(target === 'queue' ? 'Conversa enviada para a fila do grupo' : 'Conversa devolvida ao login central');
      }
      onClose();
      onDone();
    } catch (err: any) {
      toast.error(err?.message || 'Não foi possível transferir');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>{triage ? 'Transferir para unidade' : 'Devolver ao grupo'}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ pt: 1 }}>
          <RadioGroup value={target} onChange={(e) => setTarget(e.target.value as Target)}>
            {triage && <FormControlLabel value="unit" control={<Radio />} label="Uma unidade do grupo" />}
            <FormControlLabel value="queue" control={<Radio />} label="Fila do grupo (qualquer unidade assume)" />
            {!triage && <FormControlLabel value="central" control={<Radio />} label="Login central (triagem)" />}
          </RadioGroup>

          {target === 'unit' && (
            <>
              <TextField
                select
                label="Unidade"
                value={schoolId}
                onChange={(e) => {
                  setSchoolId(e.target.value);
                  setDepartmentId('');
                }}
              >
                {units.map((u) => (
                  <MenuItem key={u.schoolId} value={u.schoolId}>
                    {u.name}
                    {u.owner ? ' (esta escola)' : ''}
                  </MenuItem>
                ))}
              </TextField>
              {!!unit?.departments.length && (
                <TextField select label="Setor (opcional)" value={departmentId} onChange={(e) => setDepartmentId(e.target.value)}>
                  <MenuItem value="">(fila da unidade, sem setor)</MenuItem>
                  {unit.departments.map((d) => (
                    <MenuItem key={d.id} value={d.id}>
                      {d.name}
                    </MenuItem>
                  ))}
                </TextField>
              )}
              <FormControlLabel
                control={<Checkbox checked={sendMessage} onChange={(e) => setSendMessage(e.target.checked)} />}
                label="Avisar o contato com a mensagem de transferência"
              />
            </>
          )}
          <Alert severity="info">A conversa, o contato, as mensagens e as notas saem desta tela e passam para o destino escolhido.</Alert>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button variant="outlined" color="inherit" onClick={onClose}>
          Cancelar
        </Button>
        <LoadingButton variant="contained" loading={saving} disabled={target === 'unit' && !schoolId} onClick={submit}>
          Transferir
        </LoadingButton>
      </DialogActions>
    </Dialog>
  );
}
