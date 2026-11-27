// ---------------------------------------------------------------------- ProEduc Intelligence (IA no CRM)

export type CrmAiMode = 'shadow' | 'suggest' | 'execute';

/** triage/summary são etapas internas do turno (aparecem no histórico). */
export type CrmAiDecision = 'reply' | 'handoff' | 'skip' | 'error' | 'triage' | 'summary';

export type CrmAiPurpose = 'triage' | 'agent' | 'summary';

export const CRM_AI_MODULE_LABEL = 'ProEduc Intelligence';

export const CRM_AI_MODE_LABELS: Record<CrmAiMode, string> = {
  shadow: 'Observação',
  suggest: 'Sugestão',
  execute: 'Automático',
};

/** Explicação simples de cada modo (tela de configuração). */
export const CRM_AI_MODE_DESCRIPTIONS: Record<CrmAiMode, string> = {
  shadow:
    'A IA lê as conversas e registra no histórico o que responderia, mas não mostra nada para a equipe nem fala com o contato. Bom para avaliar antes de usar.',
  suggest:
    'A IA sugere a resposta para o atendente na tela de atendimento. Quem decide e envia é sempre uma pessoa.',
  execute:
    'A IA responde o contato sozinha e encaminha para um atendente quando não souber ou quando o contato pedir.',
};

export const CRM_AI_DECISION_LABELS: Record<CrmAiDecision, string> = {
  reply: 'Respondeu',
  handoff: 'Encaminhou',
  skip: 'Ignorou',
  error: 'Erro',
  triage: 'Triagem',
  summary: 'Resumo',
};

export const CRM_AI_DECISION_COLORS: Record<CrmAiDecision, 'success' | 'warning' | 'default' | 'error'> = {
  reply: 'success',
  handoff: 'warning',
  skip: 'default',
  error: 'error',
  triage: 'default',
  summary: 'default',
};

export const CRM_AI_PURPOSE_LABELS: Record<CrmAiPurpose, string> = {
  triage: 'Triagem',
  agent: 'Resposta',
  summary: 'Resumo',
};

export type CrmAiUsage = {
  since: string;
  tokens: number;
  costUsd: number;
  runs: number;
  /** A API conta só as decisões finais (reply/handoff/skip/error). */
  byDecision: Partial<Record<CrmAiDecision, number>>;
};

export type CrmAiSettings = {
  enabled: boolean;
  mode: CrmAiMode;
  persona: string | null;
  instructions: string | null;
  handoffDepartmentId: string | null;
  /** Teto efetivo do mês (o da escola, limitado ao da plataforma). Nunca ilimitado. */
  monthlyTokenBudget: number;
  /** Teto da plataforma (máximo que a escola pode definir). */
  monthlyTokenCap: number;
  /** true = a escola não definiu valor próprio (vale o teto da plataforma). */
  monthlyTokenBudgetIsDefault?: boolean;
  enabledTools: string[];
  /** Catálogo de ferramentas do agente (com o estado ligado/desligado). */
  tools?: CrmAiTool[];
  providerConfigured: boolean;
  updatedAt: string | null;
  schoolId: string;
  usage: CrmAiUsage;
};

export type CrmAiSettingsPayload = {
  enabled?: boolean;
  mode?: CrmAiMode;
  persona?: string | null;
  instructions?: string | null;
  handoffDepartmentId?: string | null;
  /** 1..monthlyTokenCap; 0 ou null = teto da plataforma. */
  monthlyTokenBudget?: number | null;
  /** Nomes das ferramentas ligadas (lista completa). */
  enabledTools?: string[];
};

// ---------------------------------------------------------------------- ferramentas do agente

export type CrmAiToolName =
  | 'consultar_financeiro'
  | 'segunda_via'
  | 'consultar_matricula'
  | 'consultar_notas'
  | 'consultar_frequencia'
  | 'buscar_base_conhecimento'
  | 'abrir_chamado'
  | 'transferir_setor';

export type CrmAiTool = {
  name: CrmAiToolName | string;
  label: string;
  description: string;
  /** Exige confirmar a identidade do contato antes de responder. */
  sensitive: boolean;
  enabled: boolean;
};

/** Nomes amigáveis (usados no histórico, onde o catálogo da configuração não está disponível). */
export const CRM_AI_TOOL_LABELS: Record<CrmAiToolName, string> = {
  consultar_financeiro: 'Consultar financeiro',
  segunda_via: 'Segunda via de boleto',
  consultar_matricula: 'Consultar matrícula',
  consultar_notas: 'Consultar notas',
  consultar_frequencia: 'Consultar frequência',
  buscar_base_conhecimento: 'Buscar na base de conhecimento',
  abrir_chamado: 'Abrir chamado',
  transferir_setor: 'Transferir de setor',
};

export const crmAiToolLabel = (name: string) => CRM_AI_TOOL_LABELS[name as CrmAiToolName] ?? name;

export type CrmAiToolCallStatus =
  | 'ok'
  | 'error'
  | 'verification_required'
  | 'choose_student'
  | 'not_identified'
  | 'simulated'
  | 'disabled'
  | 'invalid';

export const CRM_AI_TOOL_STATUS_LABELS: Record<CrmAiToolCallStatus, string> = {
  ok: 'OK',
  error: 'Erro',
  verification_required: 'Verificação pendente',
  choose_student: 'Escolher aluno',
  not_identified: 'Não identificado',
  simulated: 'Simulada',
  disabled: 'Desligada',
  invalid: 'Inválida',
};

export const CRM_AI_TOOL_STATUS_COLORS: Record<
  CrmAiToolCallStatus,
  'success' | 'error' | 'warning' | 'info' | 'default' | 'secondary'
> = {
  ok: 'success',
  error: 'error',
  verification_required: 'warning',
  choose_student: 'info',
  not_identified: 'warning',
  simulated: 'secondary',
  disabled: 'default',
  invalid: 'error',
};

export type CrmAiToolCall = {
  name: string;
  input: Record<string, unknown> | null;
  status: CrmAiToolCallStatus;
  summary: string | null;
  ms: number;
};

export type CrmAiCitation = { chunkId: string; documentId: string; title: string };

export type CrmAiRun = {
  id: string;
  useCase: string;
  conversationId: string | null;
  messageId: string | null;
  mode: CrmAiMode | string;
  purpose: CrmAiPurpose | null;
  /** null quando o turno terminou sem chamar modelo (ex.: teto, pedido de humano). */
  provider: string | null;
  model: string | null;
  tokensIn: number;
  tokensOut: number;
  costUsd: number | null;
  latencyMs: number | null;
  decision: CrmAiDecision;
  reason: string | null;
  suggestedText: string | null;
  citations: CrmAiCitation[] | null;
  /** Chamadas de ferramenta na ordem em que aconteceram. */
  toolCalls?: CrmAiToolCall[] | null;
  createdAt: string;
};

export type CrmAiRunFilters = {
  conversationId?: string;
  decision?: CrmAiDecision;
  mode?: CrmAiMode;
  /** YYYY-MM-DD */
  from?: string;
  /** YYYY-MM-DD */
  to?: string;
  page?: number;
  perPage?: number;
};

export type CrmAiRunList = {
  items: CrmAiRun[];
  total: number;
  page: number;
  perPage: number;
};

// ---------------------------------------------------------------------- base de conhecimento

export type CrmAiKbKind = 'faq' | 'text' | 'file';

export type CrmAiKbStatus = 'pending' | 'indexing' | 'ready' | 'error';

export const CRM_AI_KB_KIND_LABELS: Record<CrmAiKbKind, string> = {
  faq: 'FAQ',
  text: 'Texto',
  file: 'Arquivo',
};

export const CRM_AI_KB_STATUS_LABELS: Record<CrmAiKbStatus, string> = {
  pending: 'Na fila',
  indexing: 'Indexando',
  ready: 'Pronto',
  error: 'Erro',
};

export const CRM_AI_KB_STATUS_COLORS: Record<CrmAiKbStatus, 'default' | 'info' | 'success' | 'error'> = {
  pending: 'default',
  indexing: 'info',
  ready: 'success',
  error: 'error',
};

export type CrmAiKbDocument = {
  id: string;
  title: string;
  kind: CrmAiKbKind;
  fileName: string | null;
  mimeType: string | null;
  status: CrmAiKbStatus;
  error: string | null;
  chunkCount: number;
  charCount: number;
  active: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CrmAiKbDocumentDetail = CrmAiKbDocument & { content: string };

export type CrmAiKbCreatePayload = {
  title: string;
  kind: 'faq' | 'text';
  content: string;
};

export type CrmAiKbUpdatePayload = {
  title?: string;
  content?: string;
  active?: boolean;
};

export type CrmAiKbSearchResult = {
  chunkId: string;
  documentId: string;
  title: string;
  text: string;
  score: number;
};

// ---------------------------------------------------------------------- tempo real

/** Evento "crm:ai:suggestion" do namespace /crm. */
export type CrmAiSuggestion = {
  conversationId: string;
  runId: string;
  decision: 'reply' | 'handoff';
  text: string | null;
  reason: string | null;
  citations?: CrmAiCitation[];
  at: string;
};
