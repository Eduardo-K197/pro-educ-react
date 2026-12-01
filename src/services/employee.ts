import { ApiService } from './api/api';

export type EmployeeItem = {
  id: string;
  email: string;
  name?: string;
  schools?: { id: string; name: string }[];
};
export class EmployeeService {
  static list() {
    return ApiService.get<{ employees: EmployeeItem[] }>('/employees', { hasPagination: false });
  }

  /** Senha vazia: a API gera uma senha temporária e envia por e-mail. */
  static create(email: string, password: string, schoolId: string) {
    return ApiService.post<
      { email: string; password?: string; schools: string[] },
      EmployeeItem & { temporaryPasswordSent?: boolean }
    >('/employees', { email, ...(password ? { password } : {}), schools: [schoolId] });
  }
}
