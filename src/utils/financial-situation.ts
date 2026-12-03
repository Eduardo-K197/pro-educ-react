// Situação financeira do aluno pela quantidade de parcelas em aberto (vencidas e a vencer).

export type FinancialSituation = 'quitado' | 'adimplente' | 'leve' | 'moderada' | 'alta';

export const FINANCIAL_SITUATIONS: {
  id: FinancialSituation;
  label: string;
  hint: string;
  bg: string;
  fg: string;
  dot: string;
}[] = [
  { id: 'quitado', label: 'Quitado', hint: 'Todas as parcelas pagas.', bg: '#D3F5DF', fg: '#0B6B34', dot: '#22C55E' },
  { id: 'adimplente', label: 'Adimplente', hint: 'Sem parcelas vencidas (há parcelas futuras).', bg: '#D6EAFE', fg: '#0B4A8F', dot: '#2563EB' },
  { id: 'leve', label: 'Inadimplência leve', hint: '1 parcela vencida.', bg: '#FDEB8C', fg: '#6B4E00', dot: '#EAB308' },
  { id: 'moderada', label: 'Inadimplência moderada', hint: '2 parcelas vencidas.', bg: '#FBBF73', fg: '#7A2E05', dot: '#F97316' },
  { id: 'alta', label: 'Inadimplência alta', hint: '3 ou mais parcelas vencidas.', bg: '#FCC2C2', fg: '#991B1B', dot: '#DC2626' },
];

/** overdue = parcelas vencidas e não pagas; open = parcelas a vencer ainda não pagas. */
export function financialSituation(overdue?: number | null, open?: number | null): FinancialSituation {
  const late = Number(overdue) || 0;
  if (late >= 3) return 'alta';
  if (late === 2) return 'moderada';
  if (late === 1) return 'leve';
  return (Number(open) || 0) > 0 ? 'adimplente' : 'quitado';
}

export function financialSituationInfo(id: FinancialSituation) {
  return FINANCIAL_SITUATIONS.find((s) => s.id === id) ?? FINANCIAL_SITUATIONS[0];
}
