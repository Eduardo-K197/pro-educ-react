'use client';

import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';

import { currentSchoolId, useSchoolModules } from 'src/hooks/use-school-modules';

import { DashboardContent } from 'src/layouts/dashboard';

import { EmptyContent } from 'src/components/empty-content';

// ----------------------------------------------------------------------

/** Rotas /dashboard/financial* só com o ProEduc Finance ligado na escola selecionada. */
export function FinanceModuleGate({ children }: { children: React.ReactNode }) {
  const { modules, loading } = useSchoolModules();

  if (loading) {
    return (
      <Box sx={{ py: 10, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (currentSchoolId() && !modules.finance) {
    return (
      <DashboardContent>
        <EmptyContent
          filled
          title="ProEduc Finance desativado"
          description="Mensalidades, cobranças, pagamentos, receitas e despesas fazem parte do módulo ProEduc Finance. Fale com o suporte do ProEduc para ativar para esta escola."
          sx={{ py: 10 }}
        />
      </DashboardContent>
    );
  }

  return <>{children}</>;
}
