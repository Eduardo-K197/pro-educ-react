import { ApiService } from './api/api';

export type AccessStatusTarget = 'school' | 'group' | 'admin' | 'employee';

const BASE: Record<AccessStatusTarget, string> = {
  school: '/schools',
  group: '/group',
  admin: '/admins',
  employee: '/employees',
};

/** Master (super admin): ativa/desativa escola, grupo, usuário do painel ou funcionário. Nada é apagado. */
export class AccessStatusService {
  static set(target: AccessStatusTarget, id: string, active: boolean) {
    return ApiService.put<{ active: boolean }, { id: string; active: boolean }>(`${BASE[target]}/${id}/active`, { active });
  }
}
