'use client';

import type { EntryListItem } from 'src/types/services/entry';

import { useSearchParams } from 'next/navigation';
import { useMemo, useState, useEffect, useCallback } from 'react';

import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Divider from '@mui/material/Divider';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import InputAdornment from '@mui/material/InputAdornment';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import { useBoolean } from 'src/hooks/use-boolean';
import { useRolePermissions } from 'src/hooks/use-role-permissions';

import { fDate } from 'src/utils/format-time';
import { fCurrency } from 'src/utils/format-number';
import { localDateString, mergeFinancialEntries } from 'src/utils/financial';

import { varAlpha } from 'src/theme/styles';
import { EntryService } from 'src/services/entry';
import { DashboardContent } from 'src/layouts/dashboard';

import { Label } from 'src/components/label';
import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { useTable, getComparator } from 'src/components/table';
import { CustomTable } from 'src/components/list-table/list-table';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { ExportButton } from 'src/components/export-table/export-button';

import { getTraducedStatus } from 'src/types/services/entry';

import { FinancialTableRow } from '../financial-table-row';

// ----------------------------------------------------------------------

const STATUS_OPTIONS = [
  { value: 'all', label: 'Todos' },
  { value: 'Pendente', label: 'Pendente' },
  { value: 'Pago', label: 'Recebido' },
  { value: 'Atrasado', label: 'Em atraso' },
];

const TABLE_HEAD = [
  { id: 'description', label: 'Descrição / Aluno' },
  { id: 'value', label: 'Valor', width: 110 },
  { id: 'punctuality', label: 'Desconto de pontualidade', width: 200 },
  { id: 'dateCreated', label: 'Criado', width: 120 },
  { id: 'originalValue', label: 'V. Original', width: 110 },
  { id: 'dueDate', label: 'Vencimento', width: 115 },
  { id: 'paymentDate', label: 'Dt. Pagamento', width: 120 },
  { id: 'installmentNumber', label: 'Parcela', width: 80 },
  { id: 'status', label: 'Status', width: 160 },
  { id: 'billingType', label: 'Tipo', width: 90 },
  { id: '', width: 120 },
];

const CURRENT_YEAR = new Date().getFullYear();
const YEAR_OPTIONS = Array.from({ length: 5 }, (_, i) => CURRENT_YEAR - i);

// ----------------------------------------------------------------------

export function FinancialListView() {
  const table = useTable({ defaultOrderBy: 'dueDate', defaultRowsPerPage: 10 });
  const confirm = useBoolean();
  const { canCreateFinancial, canDeleteFinancial } = useRolePermissions();

  const [tableData, setTableData] = useState<EntryListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmPaymentRow, setConfirmPaymentRow] = useState<EntryListItem | null>(null);

  const searchParams = useSearchParams();
  const [status, setStatus] = useState(STATUS_OPTIONS.some((option) => option.value === searchParams.get('status')) ? searchParams.get('status')! : 'all');
  const [search, setSearch] = useState('');
  const [yearFilter, setYearFilter] = useState<string>(searchParams.get('year') === 'all' ? '' : String(CURRENT_YEAR));
  const [dueDateStart, setDueDateStart] = useState('');
  const [dueDateEnd, setDueDateEnd] = useState('');
  const [paymentFrom, setPaymentFrom] = useState('');
  const [paymentTo, setPaymentTo] = useState('');
  const [createdFrom, setCreatedFrom] = useState('');
  const [createdTo, setCreatedTo] = useState('');
  const [billingType, setBillingType] = useState('');
  const [category, setCategory] = useState('');
  const extraFilters = !!(paymentFrom || paymentTo || createdFrom || createdTo || billingType || category);
  const invalidDates = !!((dueDateStart && dueDateEnd && dueDateStart > dueDateEnd) || (paymentFrom && paymentTo && paymentFrom > paymentTo) || (createdFrom && createdTo && createdFrom > createdTo));
  const billingOptions = Array.from(new Set(tableData.map((entry) => entry.billingType).filter(Boolean))).sort();
  const categoryOptions = Array.from(new Map(tableData.filter((entry) => entry.category?.id).map((entry) => [entry.category!.id, entry.category!])).values()).sort((a, b) => a.name.localeCompare(b.name));

  const incomingStatus = searchParams.get('status');
  const incomingYear = searchParams.get('year');
  useEffect(() => {
    if (incomingStatus && STATUS_OPTIONS.some((option) => option.value === incomingStatus)) setStatus(incomingStatus);
    if (incomingYear === 'all') setYearFilter('');
  }, [incomingStatus, incomingYear]);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setLoadError(false);
      const [entriesRes, paymentsRes] = await Promise.all([
        EntryService.listEntries({ hasPagination: false }),
        EntryService.listPayments(),
      ]);
      setTableData(mergeFinancialEntries(entriesRes.entries ?? [], paymentsRes.entries ?? []));
    } catch {
      setTableData([]);
      setLoadError(true);
      toast.error('Não foi possível carregar todos os lançamentos');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const dataFiltered = useMemo(() => {
    const stabilized = tableData.map((el, i) => [el, i] as const);
    const cmp = getComparator(table.order, table.orderBy);
    stabilized.sort((a, b) => {
      const order = cmp(a[0] as any, b[0] as any);
      return order !== 0 ? order : a[1] - b[1];
    });
    let data = stabilized.map((el) => el[0]);

    if (search) {
      const q = search.toLowerCase();
      data = data.filter(
        (e) =>
          (e.description ?? '').toLowerCase().includes(q) ||
          (e.student?.name ?? '').toLowerCase().includes(q)
      );
    }

    if (status !== 'all') {
      data = data.filter((e) => getTraducedStatus(e) === status);
    }

    if (yearFilter) {
      data = data.filter((e) => {
        const d = e.dueDate ?? e.dateCreated;
        return d ? d.slice(0, 4) === yearFilter : true;
      });
    }

    if (dueDateStart) {
      data = data.filter((e) => e.dueDate && e.dueDate.slice(0, 10) >= dueDateStart);
    }
    if (dueDateEnd) {
      data = data.filter((e) => e.dueDate && e.dueDate.slice(0, 10) <= dueDateEnd);
    }

    if (billingType) data = data.filter((entry) => entry.billingType === billingType);
    if (category) data = data.filter((entry) => entry.category?.id === category);
    const inRange = (value: string | null | undefined, from: string, to: string) =>
      (!from && !to) || !!(value && (!from || value.slice(0, 10) >= from) && (!to || value.slice(0, 10) <= to));
    data = data.filter((entry) => inRange(entry.paymentDate, paymentFrom, paymentTo) && inRange(entry.dateCreated, createdFrom, createdTo));
    return invalidDates ? [] : data;
  }, [paymentFrom, paymentTo, createdFrom, createdTo, billingType, category, invalidDates, tableData, search, status, yearFilter, dueDateStart, dueDateEnd, table.order, table.orderBy]);

  // Summary from filtered data
  const totalPending = dataFiltered.filter((e) => getTraducedStatus(e) === 'Pendente').reduce((s, e) => s + (Number(e.value) || 0), 0);
  const totalOverdue = dataFiltered.filter((e) => getTraducedStatus(e) === 'Atrasado').reduce((s, e) => s + (Number(e.value) || 0), 0);
  const totalReceived = dataFiltered.filter((e) => getTraducedStatus(e) === 'Pago').reduce((s, e) => s + (Number(e.value) || 0), 0);

  const dataInPage = dataFiltered.slice(table.page * table.rowsPerPage, (table.page + 1) * table.rowsPerPage);

  const handleDeleteRow = useCallback(
    async (id: string) => {
      const row = tableData.find((r) => r.id === id);
      if (!row || getTraducedStatus(row) === 'Pago') { toast.error('Pagamentos recebidos devem ser preservados.'); return; }
      try {
        await EntryService.deleteEntry(id);
        setTableData((prev) => prev.filter((r) => r.id !== id));
        toast.success('Lançamento excluído');
        table.onUpdatePageDeleteRow(dataInPage.length);
      } catch {
        toast.error('Erro ao excluir lançamento');
      }
    },
    [dataInPage.length, table, tableData]
  );

  const handleDeleteRows = useCallback(async () => {
    if (deleting) return;
    const selected = tableData.filter((row) => table.selected.includes(row.id));
    if (selected.some((row) => getTraducedStatus(row) === 'Pago')) {
      toast.error('A seleção contém pagamentos recebidos. Remova-os da seleção para continuar.');
      return;
    }
    setDeleting(true);
    let failed = 0;
    // Sequential: avoid flooding banking providers during a bulk operation.
    await selected.reduce(async (previous, row) => {
      await previous;
      try { await EntryService.deleteEntry(row.id); }
      catch { failed += 1; }
    }, Promise.resolve());
    setDeleting(false);
    confirm.onFalse();
    table.onSelectAllRows(false, []);
    await loadData();
    if (failed) toast.error(`${failed} lançamento(s) não foram excluídos. Confira a lista atualizada antes de tentar novamente.`);
    else toast.success('Lançamentos excluídos');
  }, [confirm, deleting, loadData, table, tableData]);

  const handleConfirmPayment = useCallback(async (value: number, paymentType: string) => {
    if (!confirmPaymentRow) return;
    try {
      if (confirmPaymentRow.source === 'proeduc' || confirmPaymentRow.source === 'manual') {
        await EntryService.updateEntry(confirmPaymentRow.id, { value, paymentDate: localDateString(), status: 'RECEIVED_IN_CASH', paymentType });
      } else {
        // Boleto real (Sicredi/Cora/Asaas): dá baixa no banco e só então marca localmente.
        await EntryService.updatePayment(confirmPaymentRow.payment ?? confirmPaymentRow.id, { value, paymentDate: localDateString(), paymentType });
      }
      toast.success('Pagamento confirmado!');
      setConfirmPaymentRow(null);
      loadData();
    } catch (error: any) {
      toast.error(error?.response?.data?.message ?? 'Erro ao confirmar pagamento');
    }
  }, [confirmPaymentRow, loadData]);

  const hasActiveFilters = search || status !== 'all' || extraFilters || dueDateStart || dueDateEnd || (yearFilter !== String(CURRENT_YEAR));

  return (
    <DashboardContent>
      <CustomBreadcrumbs
        heading="Financeiro"
        description="Confira a situação e o aluno antes de registrar um recebimento ou enviar uma cobrança."
        links={[
          { name: 'Painel', href: paths.dashboard.root },
          { name: 'Financeiro', href: paths.dashboard.financial.root },
          { name: 'Lançamentos' },
        ]}
        action={
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            <ExportButton resource="financial" disabled={loading || loadError || invalidDates} initialFilters={{ search, status, ...(billingType ? { billingType } : {}), ...(category ? { categoryId: category } : {}), ...(paymentFrom ? { paymentFrom } : {}), ...(paymentTo ? { paymentTo } : {}), ...(createdFrom ? { createdFrom } : {}), ...(createdTo ? { createdTo } : {}), dateField: 'dueDate', from: [dueDateStart, yearFilter ? `${yearFilter}-01-01` : ''].filter(Boolean).sort().at(-1), to: [dueDateEnd, yearFilter ? `${yearFilter}-12-31` : ''].filter(Boolean).sort().at(0) }} />
            {canCreateFinancial && (
              <Button
                component={RouterLink}
                href={paths.dashboard.financial.new}
                variant="contained"
                startIcon={<Iconify icon="mingcute:add-line" />}
              >
                Novo lançamento
              </Button>
            )}
          </Stack>
        }
        sx={{ mb: { xs: 3, md: 5 } }}
      />

      {loadError && <Alert severity="error" sx={{ mb: 3 }} action={<Button color="inherit" onClick={loadData}>Tentar novamente</Button>}>
        Não foi possível carregar todos os lançamentos. Os totais estão indisponíveis. Tente novamente antes de cobrar um responsável.
      </Alert>}
      {invalidDates && <Alert severity="warning" sx={{ mb: 2 }}>A data inicial deve ser anterior ou igual à data final em cada período.</Alert>}
      {/* Resumo financeiro (reflete filtros ativos) */}
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }}>
        {[
          { label: 'Pendente', value: totalPending, color: 'warning.main', icon: 'solar:clock-circle-bold-duotone' },
          { label: 'Em atraso', value: totalOverdue, color: 'error.main', icon: 'solar:danger-triangle-bold-duotone' },
          { label: 'Recebido', value: totalReceived, color: 'success.main', icon: 'solar:check-circle-bold-duotone' },
        ].map((item) => (
          <Stack
            key={item.label}
            direction="row"
            spacing={1.5}
            alignItems="center"
            sx={{ flex: 1, p: 2, borderRadius: 1.5, bgcolor: 'background.neutral' }}
          >
            <Iconify icon={item.icon} width={28} sx={{ color: item.color }} />
            <Stack>
              <Label variant="soft" color={item.color === 'success.main' ? 'success' : item.color === 'error.main' ? 'error' : 'warning'}>
                {item.label}
              </Label>
              <span style={{ fontWeight: 700, fontSize: 18 }}>{loadError || loading ? '—' : fCurrency(item.value)}</span>
            </Stack>
          </Stack>
        ))}
      </Stack>

      <CustomTable
        table={table}
        dataFiltered={dataFiltered}
        tableHead={TABLE_HEAD}
        notFound={!loading && !loadError && dataFiltered.length === 0}
        loading={loading}
        totalCount={dataFiltered.length}
        onDeleteRows={canDeleteFinancial && !loadError ? confirm.onTrue : undefined}
        filters={
          <>
            {/* Tabs de status */}
            <Tabs
              value={status}
              onChange={(_, v) => { table.onResetPage(); setStatus(v); }}
              sx={{
                px: 2.5,
                boxShadow: (theme) =>
                  `inset 0 -2px 0 0 ${varAlpha(theme.vars.palette.grey['500Channel'], 0.08)}`,
              }}
            >
              {STATUS_OPTIONS.map((tab) => (
                <Tab
                  key={tab.value}
                  value={tab.value}
                  label={tab.label}
                  iconPosition="end"
                  icon={
                    <Label
                      variant={tab.value === status ? 'filled' : 'soft'}
                      color={tab.value === 'Pago' ? 'success' : tab.value === 'Atrasado' ? 'error' : tab.value === 'Pendente' ? 'warning' : 'default'}
                    >
                      {tab.value === 'all'
                        ? tableData.length
                        : tableData.filter((e) => getTraducedStatus(e) === tab.value).length}
                    </Label>
                  }
                />
              ))}
            </Tabs>

            {/* Filtros */}
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2}
              alignItems={{ sm: 'center' }}
              sx={{ p: 2.5, flexWrap: 'wrap', gap: 2, '& > *': { flexShrink: 0 } }}
              useFlexGap
            >
              <TextField
                size="small"
                value={search}
                onChange={(e) => { table.onResetPage(); setSearch(e.target.value); }}
                placeholder="Buscar descrição ou aluno..."
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Iconify icon="eva:search-fill" width={18} sx={{ color: 'text.disabled' }} />
                    </InputAdornment>
                  ),
                }}
                sx={{ minWidth: 240, flexGrow: 1, maxWidth: { sm: 340 } }}
              />

              <TextField
                select
                size="small"
                label="Ano do vencimento"
                value={yearFilter}
                onChange={(e) => { table.onResetPage(); setYearFilter(e.target.value); }}
                sx={{ minWidth: 110 }}
              >
                <MenuItem value="">Todos</MenuItem>
                {YEAR_OPTIONS.map((y) => (
                  <MenuItem key={y} value={String(y)}>{y}</MenuItem>
                ))}
              </TextField>

              <TextField
                size="small"
                label="Vencimento de"
                type="date"
                value={dueDateStart}
                onChange={(e) => { table.onResetPage(); setDueDateStart(e.target.value); }}
                InputLabelProps={{ shrink: true }}
                sx={{ minWidth: 160 }}
              />

              <TextField
                size="small"
                label="Vencimento até"
                type="date"
                value={dueDateEnd}
                onChange={(e) => { table.onResetPage(); setDueDateEnd(e.target.value); }}
                InputLabelProps={{ shrink: true }}
                sx={{ minWidth: 160 }}
              />

              <TextField select size="small" label="Tipo de pagamento" value={billingType} onChange={(event) => { table.onResetPage(); setBillingType(event.target.value); }} sx={{ minWidth: 190 }}>
                <MenuItem value="">Todos</MenuItem>
                {billingOptions.map((value) => <MenuItem key={value} value={value}>{({ BOLETO: 'Boleto', PIX: 'Pix', MONEY: 'Dinheiro', CREDIT_CARD: 'Cartão de crédito', DEBIT_CARD: 'Cartão de débito', TRANSFER: 'Transferência', OTHER: 'Outro' } as Record<string, string>)[value!] ?? value}</MenuItem>)}
              </TextField>
              <TextField select size="small" label="Categoria" value={category} onChange={(event) => { table.onResetPage(); setCategory(event.target.value); }} sx={{ minWidth: 190 }}>
                <MenuItem value="">Todas</MenuItem>
                {categoryOptions.map((value) => <MenuItem key={value.id} value={value.id}>{value.name}</MenuItem>)}
              </TextField>
              {[
                { label: 'Pagamento de', value: paymentFrom, set: setPaymentFrom },
                { label: 'Pagamento até', value: paymentTo, set: setPaymentTo },
                { label: 'Criação de', value: createdFrom, set: setCreatedFrom },
                { label: 'Criação até', value: createdTo, set: setCreatedTo },
              ].map((field) => <TextField key={field.label} size="small" label={field.label} type="date" value={field.value} onChange={(event) => { table.onResetPage(); field.set(event.target.value); }} InputLabelProps={{ shrink: true }} sx={{ minWidth: 160 }} />)}

              {hasActiveFilters && (
                <Button
                  size="small"
                  color="error"
                  variant="soft"
                  startIcon={<Iconify icon="solar:restart-bold" width={16} />}
                  onClick={() => {
                    setYearFilter(String(CURRENT_YEAR));
                    setDueDateStart('');
                    setDueDateEnd('');
                    setSearch(''); setStatus('all'); setBillingType(''); setCategory('');
                    setPaymentFrom(''); setPaymentTo(''); setCreatedFrom(''); setCreatedTo(''); table.onResetPage();
                  }}
                >
                  Limpar
                </Button>
              )}
            </Stack>

            {hasActiveFilters && (
              <>
                <Divider />
                <Stack direction="row" spacing={1} sx={{ px: 2.5, pb: 1.5 }}>
                  {yearFilter && yearFilter !== String(CURRENT_YEAR) && (
                    <Label variant="soft" color="primary">Ano: {yearFilter}</Label>
                  )}
                  {dueDateStart && (
                    <Label variant="soft" color="default">De: {fDate(dueDateStart)}</Label>
                  )}
                  {dueDateEnd && (
                    <Label variant="soft" color="default">Até: {fDate(dueDateEnd)}</Label>
                  )}
                </Stack>
              </>
            )}
          </>
        }
      >
        {dataInPage.map((row) => (
          <FinancialTableRow
            key={row.id}
            row={row}
            selected={table.selected.includes(row.id)}
            onSelectRow={() => table.onSelectRow(row.id)}
            onDeleteRow={() => handleDeleteRow(row.id)}
            onConfirmPayment={setConfirmPaymentRow}
            canDelete={canDeleteFinancial}
          />
        ))}
      </CustomTable>

      <ConfirmPaymentDialog
        open={!!confirmPaymentRow}
        defaultValue={confirmPaymentRow?.value ?? 0}
        description={confirmPaymentRow?.description ?? undefined}
        onClose={() => setConfirmPaymentRow(null)}
        onConfirm={handleConfirmPayment}
      />

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Excluir lançamentos"
        content={<>Tem certeza? <strong>{table.selected.length}</strong> lançamento(s) serão excluídos.</>}
        action={
          <Button variant="contained" color="error" onClick={() => { handleDeleteRows(); confirm.onFalse(); }}>
            Excluir
          </Button>
        }
      />
    </DashboardContent>
  );
}

// ----------------------------------------------------------------------

const PAYMENT_METHOD_OPTIONS = [
  { value: 'DINHEIRO', label: 'Dinheiro' },
  { value: 'PIX', label: 'PIX' },
  { value: 'CRÉDITO', label: 'Crédito' },
  { value: 'DÉBITO', label: 'Débito' },
];

function ConfirmPaymentDialog({
  open, defaultValue, description, onClose, onConfirm,
}: {
  open: boolean;
  defaultValue: number;
  description?: string;
  onClose: () => void;
  onConfirm: (value: number, paymentType: string) => void;
}) {
  const [value, setValue] = useState(defaultValue);
  const [paymentType, setPaymentType] = useState('DINHEIRO');
  useEffect(() => { setValue(defaultValue); }, [defaultValue]);
  useEffect(() => { if (open) setPaymentType('DINHEIRO'); }, [open]);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>Confirmar recebimento</DialogTitle>
      <DialogContent>
        {description && (
          <Label sx={{ mb: 2 }} variant="soft" color="default">{description}</Label>
        )}
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField
            fullWidth
            label="Valor recebido (R$)"
            type="number"
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
          />
          <TextField
            fullWidth
            select
            label="Forma de pagamento"
            value={paymentType}
            onChange={(e) => setPaymentType(e.target.value)}
          >
            {PAYMENT_METHOD_OPTIONS.map((option) => (
              <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
            ))}
          </TextField>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button variant="contained" color="success" onClick={() => onConfirm(value, paymentType)}>Confirmar</Button>
      </DialogActions>
    </Dialog>
  );
}
