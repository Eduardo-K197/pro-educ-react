'use client';

import { useState } from 'react';

import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import ListItemText from '@mui/material/ListItemText';

import { useRouter } from 'src/routes/hooks';

import { STORAGE_KEYS } from 'src/utils/axios';

import { CONFIG } from 'src/config-global';

import { Iconify } from 'src/components/iconify';

import { useAuthContext } from '../../hooks';
import { FormHead } from '../../components/form-head';
import { getUserFromSession } from '../../context/jwt';

// ----------------------------------------------------------------------

type SchoolChoice = { id: string; name: string };

/**
 * Depois de autenticar (login normal ou troca obrigatória de senha): se o usuário
 * tiver mais de uma escola, pede para escolher antes de entrar no painel.
 */
export function useAfterLogin(returnTo?: string) {
  const router = useRouter();
  const { checkUserSession } = useAuthContext();
  const [pendingSchools, setPendingSchools] = useState<SchoolChoice[] | null>(null);
  const [enteringSchoolId, setEnteringSchoolId] = useState<string | null>(null);

  const target = returnTo || CONFIG.auth.redirectPath;

  const proceed = async () => {
    const session = await getUserFromSession();
    const schools: any[] = Array.isArray(session?.schools) ? session.schools : [];
    if (schools.length > 1) {
      setPendingSchools(
        schools.map((s: any) => ({ id: s.id, name: s.name ?? s.razaoSocial ?? 'Escola' }))
      );
      return;
    }
    await checkUserSession?.();
    router.push(target);
  };

  const chooseSchool = async (school: SchoolChoice) => {
    setEnteringSchoolId(school.id);
    try {
      sessionStorage.setItem(STORAGE_KEYS.schoolId, school.id);
      await checkUserSession?.();
      router.push(target);
    } finally {
      setEnteringSchoolId(null);
    }
  };

  const chooser = pendingSchools ? (
    <>
      <FormHead
        title="Escolha a escola"
        description="Sua conta tem acesso a mais de uma escola. Selecione em qual deseja entrar."
      />
      <MenuList sx={{ maxHeight: 360, overflowY: 'auto', mt: 2 }}>
        {pendingSchools.map((school) => (
          <MenuItem
            key={school.id}
            onClick={() => chooseSchool(school)}
            disabled={!!enteringSchoolId}
            sx={{ borderRadius: 1, py: 1.5 }}
          >
            <ListItemText primary={school.name} primaryTypographyProps={{ variant: 'subtitle2' }} />
            {enteringSchoolId === school.id && <Iconify icon="eva:loader-outline" width={18} />}
          </MenuItem>
        ))}
      </MenuList>
    </>
  ) : null;

  return { proceed, chooser };
}
