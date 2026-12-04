// Escola da própria ProEduc ("ProEduc Comercial"): o CRM do master (super admin)
// fora do modo "Acessar escola" roda nela, porque todo canal/contato do CRM pertence a uma escola.
export const HOUSE_SCHOOL_ID =
  process.env.NEXT_PUBLIC_PROEDUC_HOUSE_SCHOOL_ID || '2f789ce8-5a67-4742-a874-794d36b1c0ed';

/** Super admin navegando sem "Acessar escola" (visão da plataforma). */
export function isSuperAdminOutsideSchool(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const parsed = JSON.parse(sessionStorage.getItem('proeduc-user') || 'null');
    return (
      parsed?.user?.role === 'superAdmin' &&
      sessionStorage.getItem('proeduc-school-mode') !== 'true'
    );
  } catch {
    return false;
  }
}

/** Rotas da API que pertencem ao CRM (ChatFlow). */
export function isCrmApiUrl(url?: string): boolean {
  return /^\/?crm(\/|\?|$)/.test(url ?? '');
}
