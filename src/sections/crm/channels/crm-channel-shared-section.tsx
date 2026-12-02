'use client';

import type { CrmSharedMode, CrmChannelSharedConfig } from 'src/types/services/crm';

import { useState, useEffect } from 'react';

import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Divider from '@mui/material/Divider';
import Checkbox from '@mui/material/Checkbox';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import FormControlLabel from '@mui/material/FormControlLabel';

import { CrmService } from 'src/services/crm';

import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';

import { CRM_SHARED_MODE_LABELS } from 'src/types/services/crm';

// ----------------------------------------------------------------------

type Row = { schoolId: string; name: string; owner: boolean; crmEnabled: boolean; linked: boolean; label: string };

type Props = {
  channelId: string;
};

/**
 * Número único do grupo: escolas do mesmo grupo atendem pelo número deste canal.
 * Só aparece quando a escola pertence a um grupo; só admin (escola/grupo) ou superadmin salva.
 */
export function CrmChannelSharedSection({ channelId }: Props) {
  const [config, setConfig] = useState<CrmChannelSharedConfig | null>(null);
  const [mode, setMode] = useState<CrmSharedMode>('none');
  const [menuMessage, setMenuMessage] = useState('');
  const [signature, setSignature] = useState(true);
  const [rows, setRows] = useState<Row[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let alive = true;
    CrmService.getChannelShared(channelId)
      .then((c) => {
        if (!alive) return;
        setConfig(c);
        setMode(c.mode);
        setMenuMessage(c.menuMessage ?? '');
        setSignature(c.signature);
        // Vinculadas primeiro, na ordem do menu; depois as demais do grupo.
        const sorted = [...c.schools].sort((a, b) => {
          const pa = a.linked ? a.position ?? (a.owner ? -1 : 0) : 1000;
          const pb = b.linked ? b.position ?? (b.owner ? -1 : 0) : 1000;
          return pa - pb || a.name.localeCompare(b.name);
        });
        setRows(sorted.map((s) => ({ schoolId: s.schoolId, name: s.name, owner: s.owner, crmEnabled: s.crmEnabled, linked: s.linked || s.owner, label: s.label ?? '' })));
      })
      .catch(() => alive && setConfig(null));
    return () => {
      alive = false;
    };
  }, [channelId]);

  if (!config || !config.groups.length) return null;

  const readOnly = !config.canManage;
  const linkedCount = rows.filter((r) => r.linked).length;

  const move = (index: number, delta: number) =>
    setRows((prev) => {
      const next = [...prev];
      const target = index + delta;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });

  const update = (schoolId: string, patch: Partial<Row>) => setRows((prev) => prev.map((r) => (r.schoolId === schoolId ? { ...r, ...patch } : r)));

  const save = async () => {
    setSaving(true);
    try {
      const linked = rows.filter((r) => r.linked);
      const res = await CrmService.updateChannelShared(channelId, {
        mode,
        menuMessage: menuMessage.trim() || null,
        signature,
        schools: linked.map((r, i) => ({ schoolId: r.schoolId, label: r.label.trim() || null, position: i })),
      });
      const extra = [
        res.closedConversations ? `${res.closedConversations} conversa(s) de escola desvinculada encerrada(s)` : null,
        res.releasedConversations ? `${res.releasedConversations} conversa(s) da fila do grupo voltaram para esta escola` : null,
      ]
        .filter(Boolean)
        .join('; ');
      toast.success(`Número do grupo salvo${extra ? ` — ${extra}` : ''}`);
    } catch (err: any) {
      toast.error(err?.message || 'Erro ao salvar o número do grupo');
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Divider />
      <Typography variant="subtitle2">Número compartilhado do grupo</Typography>
      <Alert severity="info">
        Escolas do grupo {config.groups.map((g) => g.name).join(', ')} atendem por este mesmo número. Na primeira mensagem o
        contato escolhe a unidade; cada unidade atende só as conversas dela.
      </Alert>
      {readOnly && <Alert severity="warning">Só o administrador da escola, do grupo ou o superadmin altera esta configuração.</Alert>}

      <TextField select label="Modo" value={mode} disabled={readOnly} onChange={(e) => setMode(e.target.value as CrmSharedMode)}>
        {(Object.keys(CRM_SHARED_MODE_LABELS) as CrmSharedMode[]).map((m) => (
          <MenuItem key={m} value={m}>
            {CRM_SHARED_MODE_LABELS[m]}
          </MenuItem>
        ))}
      </TextField>

      {mode !== 'none' && (
        <>
          <TextField
            label="Mensagem do menu"
            helperText={
              mode === 'menu_queue'
                ? 'As unidades numeradas e a opção "0 - Não sei / outra unidade" (fila do grupo) são adicionadas automaticamente.'
                : 'As unidades numeradas são adicionadas automaticamente.'
            }
            value={menuMessage}
            disabled={readOnly}
            onChange={(e) => setMenuMessage(e.target.value)}
            placeholder="Olá! Este número atende várias unidades. Responda com o número da unidade desejada:"
            multiline
            minRows={2}
          />
          <FormControlLabel
            control={<Switch checked={signature} disabled={readOnly} onChange={(e) => setSignature(e.target.checked)} />}
            label="Assinar as respostas com o nome da unidade (ex.: *Unidade Centro*)"
          />
        </>
      )}

      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
        Escolas do grupo (a ordem é a do menu). Desvincular uma escola encerra as conversas abertas dela neste número.
      </Typography>
      <Stack spacing={1}>
        {rows.map((r, i) => (
          <Stack key={r.schoolId} direction="row" alignItems="center" spacing={1}>
            <Checkbox
              checked={r.linked}
              disabled={readOnly || r.owner || (!r.crmEnabled && !r.linked)}
              onChange={(e) => update(r.schoolId, { linked: e.target.checked })}
            />
            <Stack sx={{ minWidth: 0, flex: 1 }}>
              <Typography variant="body2" noWrap>
                {r.name}
                {r.owner ? ' (dona do número)' : ''}
              </Typography>
              {!r.crmEnabled && (
                <Typography variant="caption" sx={{ color: 'warning.main' }}>
                  Sem o ChatFlow contratado
                </Typography>
              )}
            </Stack>
            <TextField
              size="small"
              label="Rótulo no menu"
              value={r.label}
              disabled={readOnly || !r.linked}
              onChange={(e) => update(r.schoolId, { label: e.target.value })}
              placeholder={r.name}
              inputProps={{ maxLength: 80 }}
              sx={{ width: 200 }}
            />
            <IconButton size="small" disabled={readOnly || i === 0} onClick={() => move(i, -1)}>
              <Iconify icon="eva:arrow-ios-upward-fill" />
            </IconButton>
            <IconButton size="small" disabled={readOnly || i === rows.length - 1} onClick={() => move(i, 1)}>
              <Iconify icon="eva:arrow-ios-downward-fill" />
            </IconButton>
          </Stack>
        ))}
      </Stack>

      {!readOnly && (
        <Stack direction="row" justifyContent="flex-end">
          <LoadingButton variant="soft" loading={saving} disabled={mode !== 'none' && linkedCount < 2} onClick={save}>
            Salvar número do grupo
          </LoadingButton>
        </Stack>
      )}
    </>
  );
}
