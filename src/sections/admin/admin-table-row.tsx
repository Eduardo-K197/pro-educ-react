import type { AdminListItem } from 'src/types/services/admin';

import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Tooltip from '@mui/material/Tooltip';
import { Box, Button } from '@mui/material';
import TableRow from '@mui/material/TableRow';
import Checkbox from '@mui/material/Checkbox';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';

import { useBoolean } from 'src/hooks/use-boolean';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { usePopover, CustomPopover } from 'src/components/custom-popover';
import { ActiveStatusControl } from 'src/components/active-status/active-status-control';

import { useAuthContext } from 'src/auth/hooks';

import { AdminQuickEditForm } from './admin-quick-edit-form';


// ----------------------------------------------------------------------

type Props = {
  row: AdminListItem;
  selected: boolean;
  onViewRow: () => void;
  onSelectRow: () => void;
  onEditRow: () => void;
  onDeleteRow: () => void;
  onRefresh?: () => void;
};

export function AdminTableRow({ row, selected, onViewRow, onEditRow, onSelectRow, onDeleteRow, onRefresh }: Props) {
  const confirm = useBoolean();

  const quickEdit = useBoolean();
  const popover = usePopover();
  const SchoolPopover = usePopover();

  const { schools } = row;
  const { user } = useAuthContext();

  return (
    <>
      <TableRow hover selected={selected}>
        <TableCell padding="checkbox">
          <Checkbox id={row.id} checked={selected} onClick={onSelectRow} />
        </TableCell>

        <TableCell>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Avatar sx={{ width: 36, height: 36 }}>
              {row.name ? row.name.charAt(0).toUpperCase() : '?'}
            </Avatar>

            <Stack sx={{ typography: 'body2', flex: '1 1 auto', alignItems: 'flex-start' }}>
              <Link color="inherit" onClick={onEditRow} sx={{ cursor: 'pointer' }}>
                {row.name}
              </Link>
              <Box component="span" sx={{ color: 'text.disabled', typography: 'body2' }}>
                {row.email}
              </Box>
            </Stack>
          </Stack>
        </TableCell>

        <TableCell sx={{ whiteSpace: 'nowrap' }}>
          {schools && schools.length > 0 ? (
            <>
              <Button
                color='inherit'
                variant='outlined'
                size='small'
                onClick={SchoolPopover.onOpen}
                endIcon={<Iconify icon={SchoolPopover.open ? 'eva:arrow-ios-upward-fill' : 'eva:arrow-ios-downward-fill'} />}
              >
                {schools.length} {schools.length === 1 ? 'Escola' : 'Escolas'}
              </Button>            

              <CustomPopover
                open={SchoolPopover.open}
                anchorEl={SchoolPopover.anchorEl}
                onClose={SchoolPopover.onClose}
                sx={{ width: 200, p: 0}}
              >
                {schools.map((school) => (
                  <MenuItem key={school.id} sx={{ typography: 'body2'}}>
                    {school.name}
                  </MenuItem>
                ))}
              </CustomPopover>
            </>
          ) : (
            '-'
          )}
        </TableCell>

        <TableCell>
          <Label
            variant="soft"
            color={
              (row.role === 'superAdmin' && 'error') ||
              (row.role === 'admin' && 'warning') ||
              (row.role === 'manager' && 'info') ||
              (row.role === 'teacher' && 'secondary') ||
              (row.role === 'employee' && 'success') ||
              (row.role === 'master' && 'primary') ||
              'default'
            }
          >
            {({ superAdmin: 'Super Admin', admin: 'Admin', manager: 'Gerente', employee: 'Funcionário', teacher: 'Professor', master: 'Master', user: 'Usuário' } as Record<string, string>)[row.role ?? ''] ?? row.role ?? '—'}
          </Label>
        </TableCell>

        <TableCell>
          <ActiveStatusControl
            target="admin"
            id={row.id}
            name={row.name || row.email}
            active={row.active}
            readOnly={user?.role !== 'superAdmin'}
          />
        </TableCell>

        <TableCell>
          <Stack direction="row" alignItems="center">
            <Tooltip title="Edição rápida" placement="top" arrow>
              <IconButton
                color={quickEdit.value ? 'inherit' : 'default'}
                onClick={quickEdit.onTrue}
              >
                <Iconify icon="solar:pen-bold" />
              </IconButton>
            </Tooltip>

            <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
              <Iconify icon="eva:more-vertical-fill" />
            </IconButton>
          </Stack>
        </TableCell>
      </TableRow>

      <CustomPopover
              open={popover.open}
              anchorEl={popover.anchorEl}
              onClose={popover.onClose}
              slotProps={{ arrow: { placement: 'right-top' } }}
            >
              <MenuList>
                <MenuItem
                  onClick={() => {
                    confirm.onTrue();
                    popover.onClose();
                  }}
                  sx={{ color: 'error.main' }}
                >
                  <Iconify icon="solar:trash-bin-trash-bold" />
                  Deletar
                </MenuItem>
      
                <MenuItem
                  onClick={() => {
                    onEditRow();
                    popover.onClose();
                  }}
                >
                  <Iconify icon="solar:pen-bold" />
                  Editar
                </MenuItem>
              </MenuList>
            </CustomPopover>

      <AdminQuickEditForm currentAdmin={row} open={quickEdit.value} onClose={quickEdit.onFalse} onSuccess={onRefresh} />

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Confirmar exclusão"
        content="Tem certeza que deseja excluir este usuário? Esta ação não pode ser desfeita."
        action={
          <Button
            variant="contained"
            color="error"
            onClick={() => {
              onDeleteRow();
              confirm.onFalse();
            }}
          >
            Excluir
          </Button>
        }
      />
    </>
  );
}
