'use client';

import { useMemo, useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { paths } from 'src/routes/paths';
import { useRouter, usePathname } from 'src/routes/hooks';

import { useSchoolModules } from 'src/hooks/use-school-modules';

import { Iconify } from 'src/components/iconify';
import { IntroVideoDialog } from 'src/components/intro-video/intro-video-dialog';

import { useAuthContext } from 'src/auth/hooks';

import { DashboardLayout } from './layout';
import { navAdmin, navTeacher, navSuperAdmin, teacherCanOpen } from '../config-nav-dashboard';

const SCHOOL_MODE_KEY = 'proeduc-school-mode';
const SCHOOL_ID_KEY = 'proeduc-school-id';

type Props = {
  children: React.ReactNode;
};

export function RoleAwareDashboardLayout({ children }: Props) {
  const { user } = useAuthContext();
  const role = user?.role ?? 'admin';

  const [schoolMode, setSchoolMode] = useState(false);
  const [schoolName, setSchoolName] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const active = sessionStorage.getItem(SCHOOL_MODE_KEY) === 'true';
    setSchoolMode(active);
    if (active) {
      const id = sessionStorage.getItem(SCHOOL_ID_KEY);
      const schools = (user?.schools as any[]) ?? [];
      const found = schools.find((s: any) => s.id === id);
      setSchoolName(found?.name ?? 'Escola');
    }
  }, [user]);

  const isSuperAdmin = role === 'superAdmin';
  const isTeacher = role === 'teacher';
  const useAdminNav = !isSuperAdmin || schoolMode;
  const { modules, loading: modulesLoading } = useSchoolModules();
  const pathname = usePathname();
  const router = useRouter();

  // Professor: só abre as telas pedagógicas dele; o resto (e a home) vai para a home do professor.
  const teacherHome = modules.learning ? paths.dashboard.learning.root : paths.dashboard.classrooms.root;
  const teacherBlocked = isTeacher && !teacherCanOpen(pathname ?? '');
  useEffect(() => {
    if (teacherBlocked && !modulesLoading) router.replace(teacherHome);
  }, [teacherBlocked, modulesLoading, router, teacherHome]);

  const nav = useMemo(() => {
    let base = useAdminNav ? navAdmin : navSuperAdmin;
    // Master (super admin): menu completo sempre — gerenciamento da plataforma + todas as telas da
    // escola selecionada no seletor do topo (sem precisar entrar em "Acessar escola").
    if (isSuperAdmin) {
      const management = navSuperAdmin.filter((section) => section.subheader !== 'Visão geral');
      base = [...navAdmin, ...management];
    }
    if (isTeacher) base = navTeacher;
    // Módulos pagos (ChatFlow = crm, Intelligence, Learning, Growth): sem contrato, o item some do menu.
    // O menu Intelligence hoje é o autoatendimento: depende também do CRM.
    const hidden = new Set<string>();
    if (!modules.finance) hidden.add(paths.dashboard.financial.root);
    if (!modules.crm) hidden.add(paths.dashboard.crm.root);
    if (!modules.crm || !modules.intelligence) hidden.add(paths.dashboard.intelligence.root);
    if (!modules.learning) hidden.add(paths.dashboard.learning.root);
    if (!modules.growth) hidden.add(paths.dashboard.growth.root);
    // O master vê todos os módulos no menu (a tela avisa se a escola selecionada não contratou).
    if (!hidden.size || isSuperAdmin) return base;
    return base.map((section) => ({
      ...section,
      items: section.items.filter((item) => !hidden.has(item.path)),
    }));
  }, [isTeacher, isSuperAdmin, useAdminNav, modules.finance, modules.crm, modules.intelligence, modules.learning, modules.growth]);

  const handleExitSchool = () => {
    sessionStorage.removeItem(SCHOOL_MODE_KEY);
    window.location.href = '/dashboard';
  };

  return (
    <DashboardLayout data={{ nav }}>
      {schoolMode && isSuperAdmin && (
        <Box
          sx={{
            px: 3,
            py: 1,
            bgcolor: 'primary.lighter',
            borderBottom: '1px solid',
            borderColor: 'primary.light',
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
          }}
        >
          <Iconify icon="solar:eye-bold-duotone" sx={{ color: 'primary.main', flexShrink: 0 }} />
          <Typography variant="caption" sx={{ color: 'primary.dark', flexGrow: 1 }}>
            Modo supervisor — acessando <strong>{schoolName}</strong>
          </Typography>
          <Button
            size="small"
            variant="outlined"
            color="primary"
            startIcon={<Iconify icon="eva:arrow-back-fill" />}
            onClick={handleExitSchool}
          >
            Sair da escola
          </Button>
        </Box>
      )}
      {teacherBlocked ? null : children}
      <IntroVideoDialog />
    </DashboardLayout>
  );
}
