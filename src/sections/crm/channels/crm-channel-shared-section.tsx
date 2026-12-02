'use client';

import type { CrmSharedEntry, CrmSharedFallback, CrmChannelSharedConfig } from 'src/types/services/crm';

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

import { CRM_SHARED_ENTRY_LABELS, CRM_SHARED_FALLBACK_LABELS } from 'src/types/services/crm';

// ----------------------------------------------------------------------

type Row = { schoolId: string; name: string; owner: boolean; crmEnabled: boolean; linked: boolean; label: string };

/** Texto opcional: "padrão" (null), personalizado ou desligado (""). */
type OptionalText = { mode: 'default' | 'custom' | 'off'; text: string };

const fromApi = (value: string | null): OptionalText => (value === null ? { mode: 'default', text: '' } : value.trim() ? { mode: 'custom', text: value } : { mode: 'off', text: '' });
const toApi = (value: OptionalText): string | null => (value.mode === 'default' ? null : value.mode === 'off' ? '' : value.text.trim() || null);

type Props = {
  channelId: string;
};

/**
 * Número único do grupo: escolas do mesmo grupo atendem pelo número deste canal.
 * Só aparece quando a escola pertence a um grupo; só admin (escola/grupo) ou superadmin salva.
 */
export function CrmChannelSharedSection({ channelId }: Props) {
  const [config, setConfig] = useState<CrmChannelSharedConfig | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [entry, setEntry] = useState<CrmSharedEntry>('menu');
  const [fallback, setFallback] = useState<CrmSharedFallback>('queue');
  const [centralKey, setCentralKey] = useState('');
  const [invalidLimit, setInvalidLimit] = useState(3);
  const [menuMessage, setMenuMessage] = useState('');
  const [queueMessage, setQueueMessage] = useState<OptionalText>({ mode: 'default', text: '' });
  const [transferMessage, setTransferMessage] = useState<OptionalText>({ mode: 'default', text: '' });
  const [signature, setSignature] = useState(true);
  const [signatureFormat, setSignatureFormat] = useState('');
  const [queueVisible, setQueueVisible] = useState(true);
  const [allowReturn, setAllowReturn] = useState(true);
  const [rows, setRows] = useState<Row[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let alive = true;
    CrmService.getChannelShared(channelId)
      .then((c) => {
        if (!alive) return;
        setConfig(c);
        setEnabled(c.enabled);
        setEntry(c.entry);
        setFallback(c.fallback);
        setCentralKey(c.centralUser ? `${c.centralUser.userType}:${c.centralUser.userId}` : '');
        setInvalidLimit(c.invalidLimit);
        setMenuMessage(c.menuMessage ?? '');
        setQueueMessage(fromApi(c.queueMessage));
        setTransferMessage(fromApi(c.transferMessage));
        setSignature(c.signature);
        setSignatureFormat(c.signatureFormat ?? '');
        setQueueVisible(c.queueVisible);
        setAllowReturn(c.allowReturn);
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
  const needsCentral = entry === 'central' || fallback === 'central';
  const centralInvalid = config.centralUser && config.centralUser.valid === false && centralKey === `${config.centralUser.userType}:${config.centralUser.userId}`;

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
      const [centralUserType, centralUserId] = centralKey ? centralKey.split(':') : [null, null];
      const res = await CrmService.updateChannelShared(channelId, {
        enabled,
        entry,
        fallback,
        centralUserType,
        centralUserId,
        invalidLimit,
        menuMessage: menuMessage.trim() || null,
        queueMessage: toApi(queueMessage),
        transferMessage: toApi(transferMessage),
        signature,
        signatureFormat: signatureFormat.trim() ? signatureFormat : null,
        queueVisible,
        allowReturn,
        schools: rows.filter((r) => r.linked).map((r, i) => ({ schoolId: r.schoolId, label: r.label.trim() || null, position: i })),
      });
      const extra = [
        res.closedConversations ? `${res.closedConversations} conversa(s) de escola desvinculada encerrada(s)` : null,
        res.releasedConversations ? `${res.releasedConversations} conversa(s) do grupo voltaram para esta escola` : null,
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

  const optionalText = (label: string, value: OptionalText, onChange: (v: OptionalText) => void, placeholder: string, helper?: string) => (
    <Stack spacing={1}>
      <TextField select size="small" label={label} value={value.mode} disabled={readOnly} onChange={(e) => onChange({ ...value, mode: e.target.value as OptionalText['mode'] })}>
        <MenuItem value="default">Texto padrão</MenuItem>
        <MenuItem value="custom">Personalizado</MenuItem>
        <MenuItem value="off">Não enviar</MenuItem>
      </TextField>
      {value.mode === 'default' && (
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          {placeholder}
        </Typography>
      )}
      {value.mode === 'custom' && (
        <TextField value={value.text} disabled={readOnly} onChange={(e) => onChange({ ...value, text: e.target.value })} placeholder={placeholder} helperText={helper} multiline minRows={2} />
      )}
    </Stack>
  );

  return (
    <>
      <Divider />
      <Typography variant="subtitle2">Número compartilhado do grupo</Typography>
      <Alert severity="info">
        Escolas do grupo {config.groups.map((g) => g.name).join(', ')} atendem por este mesmo número; cada unidade vê só as
        conversas dela.
      </Alert>
      {readOnly && <Alert severity="warning">Só o administrador da escola, do grupo ou o superadmin altera esta configuração.</Alert>}

      <FormControlLabel control={<Switch checked={enabled} disabled={readOnly} onChange={(e) => setEnabled(e.target.checked)} />} label="Compartilhar este número com escolas do grupo" />

      {enabled && (
        <>
          <TextField select label="Primeiro contato" value={entry} disabled={readOnly} onChange={(e) => setEntry(e.target.value as CrmSharedEntry)}>
            {(Object.keys(CRM_SHARED_ENTRY_LABELS) as CrmSharedEntry[]).map((m) => (
              <MenuItem key={m} value={m}>
                {CRM_SHARED_ENTRY_LABELS[m]}
              </MenuItem>
            ))}
          </TextField>

          {entry === 'menu' && (
            <>
              <TextField
                label="Mensagem do menu"
                helperText="As unidades numeradas (e a opção 0, se ligada) são adicionadas automaticamente."
                value={menuMessage}
                disabled={readOnly}
                onChange={(e) => setMenuMessage(e.target.value)}
                placeholder={config.defaults.menuMessage}
                multiline
                minRows={2}
              />
              <Stack direction="row" spacing={2}>
                <TextField
                  select
                  label='Destino do "0 - Não sei / outra"'
                  value={fallback}
                  disabled={readOnly}
                  onChange={(e) => setFallback(e.target.value as CrmSharedFallback)}
                  sx={{ flex: 1 }}
                >
                  {(Object.keys(CRM_SHARED_FALLBACK_LABELS) as CrmSharedFallback[]).map((m) => (
                    <MenuItem key={m} value={m}>
                      {CRM_SHARED_FALLBACK_LABELS[m]}
                    </MenuItem>
                  ))}
                </TextField>
                <TextField
                  type="number"
                  label="Respostas inválidas até o destino"
                  value={invalidLimit}
                  disabled={readOnly || fallback === 'none'}
                  onChange={(e) => setInvalidLimit(Math.max(0, Math.min(20, Number(e.target.value) || 0)))}
                  helperText="0 = reenvia o menu sem limite"
                  sx={{ width: 200 }}
                />
              </Stack>
            </>
          )}

          {(needsCentral || centralKey) && (
            <TextField
              select
              label="Login central (triagem)"
              value={centralKey}
              disabled={readOnly}
              onChange={(e) => setCentralKey(e.target.value)}
              error={needsCentral && (!centralKey || !!centralInvalid)}
              helperText={
                centralInvalid
                  ? 'O login configurado não é mais membro ativo do CRM: as conversas vão para a fila do grupo até você escolher outro.'
                  : 'Membro ativo do CRM (ou administrador) desta escola. Recebe a conversa e a transfere para a unidade certa.'
              }
            >
              <MenuItem value="">(nenhum)</MenuItem>
              {config.centralCandidates.map((u) => (
                <MenuItem key={`${u.userType}:${u.userId}`} value={`${u.userType}:${u.userId}`}>
                  {u.name}
                </MenuItem>
              ))}
            </TextField>
          )}

          {optionalText('Mensagem ao cair na fila do grupo / triagem', queueMessage, setQueueMessage, config.defaults.queueMessage)}
          {optionalText('Mensagem ao transferir para uma unidade', transferMessage, setTransferMessage, config.defaults.transferMessage, 'Use {{unidade}} para o nome da unidade.')}

          <Stack direction="row" spacing={2} alignItems="center">
            <FormControlLabel control={<Switch checked={signature} disabled={readOnly} onChange={(e) => setSignature(e.target.checked)} />} label="Assinar respostas com a unidade" />
            {signature && (
              <TextField
                size="small"
                label="Formato"
                value={signatureFormat}
                disabled={readOnly}
                onChange={(e) => setSignatureFormat(e.target.value)}
                placeholder={config.defaults.signatureFormat}
                helperText={'Use {unidade}. Termine com espaço (ex.: "*{unidade}*: ") para ficar na mesma linha do texto.'}
                inputProps={{ maxLength: 80 }}
                sx={{ flex: 1 }}
              />
            )}
          </Stack>
          <FormControlLabel
            control={<Switch checked={queueVisible} disabled={readOnly} onChange={(e) => setQueueVisible(e.target.checked)} />}
            label="Escolas vinculadas veem e assumem a fila do grupo (desligado: só esta escola)"
          />
          <FormControlLabel
            control={<Switch checked={allowReturn} disabled={readOnly} onChange={(e) => setAllowReturn(e.target.checked)} />}
            label="Quem assumir ou receber a conversa pode devolvê-la para a fila do grupo / login central"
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
          <LoadingButton
            variant="soft"
            loading={saving}
            disabled={(enabled && linkedCount < 2) || (enabled && needsCentral && !centralKey) || (signature && !!signatureFormat.trim() && !/\{\{?\s*unidade\s*\}\}?/.test(signatureFormat))}
            onClick={save}
          >
            Salvar número do grupo
          </LoadingButton>
        </Stack>
      )}
    </>
  );
}
