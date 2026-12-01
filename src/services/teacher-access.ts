import axios from 'axios';

import { CONFIG } from 'src/config-global';

import { ApiService } from './api/api';

// ----------------------------------------------------------------------
// Acesso do professor ao painel: convite (link de uso único para definir a
// senha), situação e revogação. Só admin/superAdmin da escola usam.

export type TeacherAccessStatus = {
  teacher: { id: string; name: string; email: string | null };
  status: 'active' | 'pending' | 'none';
  login: { email: string } | null;
  pendingInvite: { email: string; expiresAt: string } | null;
};

export type TeacherInviteLink = {
  email: string;
  purpose: 'invite' | 'reset';
  accountExists: boolean;
  expiresAt: string;
  path: string;
  url: string | null;
};

export type TeacherInviteInfo = {
  teacherName: string;
  schoolName: string;
  email: string;
  expiresAt: string;
  purpose: 'invite' | 'reset';
  accountExists: boolean;
};

export type TeacherProfile = {
  id: string;
  name: string;
  email: string;
  phoneNumber?: string;
  birthDate?: string;
  loginEmail: string | null;
  schoolName: string | null;
};

export function teacherInviteUrl(link: TeacherInviteLink) {
  if (link.url) return link.url;
  return typeof window !== 'undefined' ? `${window.location.origin}${link.path}` : link.path;
}

export class TeacherAccessService {
  static status(teacherId: string) {
    return ApiService.get<TeacherAccessStatus>(`/teachers/${teacherId}/access`);
  }

  static invite(teacherId: string, email?: string) {
    return ApiService.post<{ email?: string }, TeacherInviteLink>(`/teachers/${teacherId}/access/invite`, { email });
  }

  /** Cria o acesso sem link: com a senha informada ou, se vazia, senha temporária por e-mail. */
  static grant(teacherId: string, body: { email?: string; password?: string }) {
    return ApiService.post<typeof body, { email: string; temporaryPasswordSent: boolean }>(
      `/teachers/${teacherId}/access/grant`,
      body
    );
  }

  static revoke(teacherId: string) {
    return ApiService.delete(`/teachers/${teacherId}/access`);
  }

  static me() {
    return ApiService.get<TeacherProfile>('/teachers/me');
  }

  static updateMe(body: { name?: string; phoneNumber?: string }) {
    return ApiService.put<typeof body, TeacherProfile>('/teachers/me', body);
  }

  static changePassword(body: { currentPassword: string; newPassword: string }) {
    return ApiService.put<typeof body, void>('/teachers/me/password', body);
  }
}

// Rotas públicas do convite: instância sem token nem school-id.
const publicAxios = axios.create({ baseURL: CONFIG.serverUrl });
publicAxios.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message;
    if (typeof message === 'string') error.message = message;
    return Promise.reject(error);
  }
);

export const TeacherInviteApi = {
  async inspect(token: string) {
    const { data } = await publicAxios.post<TeacherInviteInfo>('/teacher-access/inspect', { token });
    return data;
  },
  async accept(token: string, body: { password?: string; currentPassword?: string }) {
    const { data } = await publicAxios.post<{ email: string }>('/teacher-access/accept', { token, ...body });
    return data;
  },
};
