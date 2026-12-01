import axios from 'axios';

import { CONFIG } from 'src/config-global';

import { STORAGE_KEY as JWT_STORAGE_KEY } from 'src/auth/context/jwt/constant';

// ----------------------------------------------------------------------
// Senha do painel: "Esqueceu a senha?" (rotas públicas) e troca da própria
// senha (qualquer usuário logado, inclusive a senha temporária do 1º acesso).

export type ResetTokenInfo = { valid: boolean; email: string; expiresAt: string };

const api = axios.create({ baseURL: CONFIG.serverUrl });
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message;
    if (typeof message === 'string') error.message = message;
    return Promise.reject(error);
  }
);

/** Só o token: a troca de senha não depende da escola selecionada (header school-id). */
function authHeader() {
  const token = typeof window !== 'undefined' ? sessionStorage.getItem(JWT_STORAGE_KEY) : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const PanelPasswordApi = {
  async forgot(email: string) {
    const { data } = await api.post<{ message: string }>('/password/forgot', { email });
    return data;
  },
  async inspect(token: string) {
    const { data } = await api.post<ResetTokenInfo>('/password/reset/inspect', { token });
    return data;
  },
  async reset(token: string, password: string) {
    const { data } = await api.post<{ message: string; email: string }>('/password/reset', {
      token,
      password,
    });
    return data;
  },
  async changeMine(body: { currentPassword: string; newPassword: string }) {
    const { data } = await api.put<{ message: string }>('/me/password', body, {
      headers: authHeader(),
    });
    return data;
  },
};
