import { useAuthContext } from 'src/auth/hooks';

/** Professor logado no painel: telas de turma/aula ficam só para consulta e chamada. */
export function useIsTeacher() {
  const { user } = useAuthContext();
  return user?.role === 'teacher';
}
