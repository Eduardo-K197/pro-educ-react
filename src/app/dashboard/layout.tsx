import type { Metadata } from 'next';

import { CONFIG } from 'src/config-global';
import { RoleAwareDashboardLayout } from 'src/layouts/dashboard/role-aware-layout';

import { AuthGuard } from 'src/auth/guard';

// ----------------------------------------------------------------------

/** Área logada: fora do Google. */
export const metadata: Metadata = { robots: { index: false, follow: false } };

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  if (CONFIG.auth.skip) {
    return <RoleAwareDashboardLayout>{children}</RoleAwareDashboardLayout>;
  }

  return (
    <AuthGuard>
      <RoleAwareDashboardLayout>{children}</RoleAwareDashboardLayout>
    </AuthGuard>
  );
}
