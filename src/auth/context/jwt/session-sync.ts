import { STORAGE_KEYS } from 'src/utils/axios';

import { STORAGE_KEY } from './constant';

// A sessão fica no sessionStorage (por aba, para cada aba poder estar numa
// escola diferente). Uma aba aberta com target="_blank" nasce sem sessão, então
// ela pede a sessão às abas já logadas do mesmo domínio por BroadcastChannel.

const CHANNEL = 'proeduc-auth';
const WAIT_MS = 800;

type SharedSession = { token: string; schoolId?: string | null; schoolMode?: string | null };

function openChannel(): BroadcastChannel | null {
  if (typeof window === 'undefined' || typeof BroadcastChannel === 'undefined') return null;
  try {
    return new BroadcastChannel(CHANNEL);
  } catch {
    return null;
  }
}

/** Responde aos pedidos de sessão de abas novas. Devolve a função de limpeza. */
export function listenForSessionRequests(): () => void {
  const channel = openChannel();
  if (!channel) return () => {};

  channel.onmessage = (event) => {
    if (event.data?.type !== 'request') return;
    const token = sessionStorage.getItem(STORAGE_KEY);
    if (!token) return;
    channel.postMessage({
      type: 'response',
      id: event.data.id,
      session: {
        token,
        schoolId: sessionStorage.getItem(STORAGE_KEYS.schoolId),
        schoolMode: sessionStorage.getItem(STORAGE_KEYS.schoolMode),
      } satisfies SharedSession,
    });
  };

  return () => channel.close();
}

/** Pede a sessão a outra aba logada e grava no sessionStorage desta aba. */
export async function adoptSessionFromOtherTab(): Promise<string | null> {
  const channel = openChannel();
  if (!channel) return null;

  const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;

  const session = await new Promise<SharedSession | null>((resolve) => {
    const timer = setTimeout(() => resolve(null), WAIT_MS);
    channel.onmessage = (event) => {
      if (event.data?.type !== 'response' || event.data.id !== id) return;
      if (!event.data.session?.token) return;
      clearTimeout(timer);
      resolve(event.data.session as SharedSession);
    };
    channel.postMessage({ type: 'request', id });
  });

  channel.close();
  if (!session) return null;

  sessionStorage.setItem(STORAGE_KEY, session.token);
  if (session.schoolId) sessionStorage.setItem(STORAGE_KEYS.schoolId, session.schoolId);
  if (session.schoolMode) sessionStorage.setItem(STORAGE_KEYS.schoolMode, session.schoolMode);
  return session.token;
}
