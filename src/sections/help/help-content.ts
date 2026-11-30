// ----------------------------------------------------------------------
// Central de Ajuda pública: categorias e artigos (pt-BR). Os rótulos seguem as
// telas reais do ProEduc. Vídeos: um por módulo em /docs/videos/<modulo>-web.mp4 (+ .jpg), aberto no capítulo do artigo.

export type HelpStep = { title: string; text: string };

export type HelpArticle = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  perfil: string;
  module: string;
  /** Minutos de leitura/execução aproximados. */
  minutes: number;
  intro?: string;
  steps?: HelpStep[];
  tips?: string[];
  /** Blocos de texto livre (artigos sem passo a passo). */
  sections?: { title: string; paragraphs: string[]; list?: string[] }[];
  related?: string[];
  video?: { slug: string };
  popular?: boolean;
};

export type HelpCategory = { slug: string; title: string; description: string; icon: string; color: string };

export const HELP_CATEGORIES: HelpCategory[] = [
  { slug: 'primeiros-passos', title: 'Primeiros passos', description: 'Conheça os módulos, os perfis de acesso e como começar.', icon: 'solar:rocket-2-bold-duotone', color: '#1877F2' },
  { slug: 'aluno', title: 'Aluno', description: 'Área do aluno: aulas, Tutor IA, provas, ranking e certificado.', icon: 'solar:user-rounded-bold-duotone', color: '#00A76F' },
  { slug: 'professor', title: 'Professor', description: 'Crie aulas e avaliações, corrija e acompanhe a turma.', icon: 'solar:user-speak-bold-duotone', color: '#8E33FF' },
  { slug: 'escola', title: 'Escola e Gestão', description: 'Cadastros, turmas, acesso dos alunos e rotina da secretaria.', icon: 'solar:buildings-2-bold-duotone', color: '#FFAB00' },
  { slug: 'financeiro', title: 'Financeiro (ProEduc Finance)', description: 'Mensalidades, carnês, boletos e recebimentos.', icon: 'solar:wallet-money-bold-duotone', color: '#22C55E' },
  { slug: 'chatflow', title: 'ChatFlow (atendimento WhatsApp)', description: 'Central de atendimento, setores, campanhas e templates.', icon: 'logos:whatsapp-icon', color: '#25D366' },
  { slug: 'growth', title: 'Growth (captação e funil)', description: 'Leads, funil de matrículas, recuperação e retenção.', icon: 'solar:graph-up-bold-duotone', color: '#FF5630' },
  { slug: 'intelligence', title: 'Intelligence (IA)', description: 'Autoatendimento com IA, base de conhecimento e histórico.', icon: 'solar:stars-bold-duotone', color: '#7A4DF3' },
  { slug: 'master', title: 'Master (administração)', description: 'Escolas, módulos, usuários e provedores de IA da plataforma.', icon: 'solar:crown-bold-duotone', color: '#637381' },
];

export const HELP_ARTICLES: HelpArticle[] = [
  // ------------------------------------------------------------ primeiros passos
  {
    slug: 'o-que-e-cada-modulo',
    category: 'primeiros-passos',
    title: 'O que é cada módulo do ProEduc',
    summary: 'Gestão, Finance, ChatFlow, Intelligence, Learning e Growth: o que cada um faz e como se conectam.',
    perfil: 'Todos',
    module: 'Plataforma',
    minutes: 4,
    popular: true,
    intro: 'O ProEduc é uma suíte: cada escola usa a Gestão e liga os módulos de que precisa. Módulos novos podem estar em fase Beta, liberados escola a escola.',
    sections: [
      {
        title: 'ProEduc Gestão (sempre incluso)',
        paragraphs: ['Alunos, responsáveis, professores, cursos, turmas, aulas e chamada, notas, boletim, grade curricular e certificados.'],
      },
      {
        title: 'ProEduc Finance',
        paragraphs: ['Mensalidades, carnês, boletos e cartão (Asaas, Cora ou Sicredi), recebimentos manuais, categorias de receita e despesa e controle de inadimplência.'],
      },
      {
        title: 'ProEduc ChatFlow',
        paragraphs: ['Central de atendimento pelo WhatsApp com vários atendentes, setores, transferência, notas internas, respostas rápidas, tags, chamados, campanhas e templates oficiais da Meta.'],
      },
      {
        title: 'ProEduc Intelligence',
        paragraphs: ['A camada de inteligência artificial da plataforma: autoatendimento com IA no WhatsApp, base de conhecimento da escola, histórico das execuções e provedores de IA configuráveis.'],
      },
      {
        title: 'ProEduc Learning',
        paragraphs: ['EAD e área do aluno: videoaulas (vídeo próprio ou YouTube/Vimeo), materiais, avaliações com correção, ranking da turma, comentários, Tutor IA e certificado.'],
      },
      {
        title: 'ProEduc Growth',
        paragraphs: ['Captação e funil de matrículas: leads, etapas, tarefas, recuperação de oportunidades paradas ou perdidas e retenção de alunos com sinais de risco.'],
      },
    ],
    related: ['perfis-de-acesso', 'privacidade-e-lgpd'],
  },
  {
    slug: 'perfis-de-acesso',
    category: 'primeiros-passos',
    title: 'Perfis de acesso: quem vê o quê',
    summary: 'Master, administrador da escola, funcionário, professor, aluno e responsável.',
    perfil: 'Todos',
    module: 'Plataforma',
    minutes: 3,
    sections: [
      {
        title: 'No painel (proeduc.com.br › Entrar)',
        paragraphs: ['Cada pessoa entra com o próprio e-mail e senha e vê só o que o perfil permite.'],
        list: [
          'Master: administra a plataforma — escolas, grupos, usuários, módulos de cada escola e provedores de IA. Pode acessar qualquer escola pelo seletor do topo.',
          'Administrador da escola: tudo da escola selecionada (cadastros, financeiro, módulos contratados).',
          'Funcionário: rotina da secretaria e do financeiro, conforme as permissões.',
          'Professor: só as próprias turmas, aulas, chamada, notas e os cursos do Learning em que leciona.',
          'No ChatFlow, os membros têm papel de agente, supervisor ou gestor.',
        ],
      },
      {
        title: 'Na área do aluno',
        paragraphs: ['Aluno e responsável entram em “Área do aluno” com o convite enviado pela escola. Um responsável pode alternar entre os filhos vinculados.'],
      },
    ],
    related: ['o-que-e-cada-modulo', 'escola-acesso-do-aluno'],
  },
  {
    slug: 'privacidade-e-lgpd',
    category: 'primeiros-passos',
    title: 'Privacidade e LGPD na prática',
    summary: 'Como o ProEduc protege os dados de alunos e responsáveis no dia a dia.',
    perfil: 'Todos',
    module: 'Plataforma',
    minutes: 3,
    sections: [
      {
        title: 'Papéis',
        paragraphs: ['A instituição de ensino é a controladora dos dados; o ProEduc é o operador e trata os dados só para prestar o serviço.'],
      },
      {
        title: 'O que já vem pronto',
        paragraphs: [],
        list: [
          'Aceite dos Termos de Uso e da Política de Privacidade no primeiro acesso à área do aluno (fica registrada a versão e a data).',
          'Comentários com moderação automática: ofensas, bullying e dados pessoais (CPF, telefone, e-mail) são bloqueados.',
          'Tutor IA não recebe o nome do aluno, e dados pessoais digitados na pergunta são mascarados antes de ir para a IA.',
          'Arquivos e vídeos ficam em armazenamento privado, abertos por links temporários.',
          'Escolas, grupos e usuários podem ser desativados sem apagar o histórico.',
        ],
      },
      {
        title: 'Direitos do titular',
        paragraphs: ['Pedidos de acesso, correção ou exclusão de dados são feitos à escola, que conta com o suporte do ProEduc. Veja a Política de Privacidade completa em /privacidade.'],
      },
    ],
    related: ['aluno-primeiro-acesso', 'aluno-comentarios'],
  },
  {
    slug: 'duvidas-frequentes',
    category: 'primeiros-passos',
    title: 'Dúvidas frequentes',
    summary: 'Respostas rápidas para as perguntas mais comuns.',
    perfil: 'Todos',
    module: 'Plataforma',
    minutes: 3,
    sections: [
      { title: 'Funciona no celular?', paragraphs: ['Sim. O painel e a área do aluno funcionam no navegador do celular, inclusive o envio de vídeos gravados no iPhone (MOV) ou Android (MP4).'] },
      { title: 'O aluno esqueceu a senha. E agora?', paragraphs: ['Na ficha do aluno, cartão “Área do aluno (ProEduc Learning)”, gere o link de redefinição de senha e envie para ele.'] },
      { title: 'Um módulo sumiu do menu.', paragraphs: ['O módulo pode estar desligado para a escola. Só o master liga e desliga módulos; fale com o suporte.'] },
      { title: 'O Tutor IA pode errar?', paragraphs: ['Pode. Ele confere fatos na internet e mostra as fontes, mas o professor continua sendo a referência. Os professores veem as perguntas na aba “Perguntas ao Tutor IA”.'] },
      { title: 'Qual o tamanho máximo de vídeo?', paragraphs: ['Até 1 GB por vídeo próprio (MP4, MOV ou M4V). Vídeos maiores podem ficar no YouTube ou Vimeo como “não listado” e entrar pelo link.'] },
    ],
    related: ['o-que-e-cada-modulo', 'professor-criar-aula'],
  },

  // ------------------------------------------------------------ aluno
  {
    slug: 'aluno-primeiro-acesso',
    category: 'aluno',
    title: 'Primeiro acesso à área do aluno',
    summary: 'Aceite o convite, crie sua senha e entre na área do aluno.',
    perfil: 'Aluno e responsável',
    module: 'Learning',
    minutes: 2,
    popular: true,
    video: { slug: 'aluno-primeiro-acesso' },
    steps: [
      { title: 'Abra o convite', text: 'A escola envia um link de convite (por WhatsApp ou e-mail). Abra o link no celular ou no computador.' },
      { title: 'Crie sua senha', text: 'Confira o e-mail mostrado na tela, digite e confirme a nova senha e toque em “Criar senha e entrar”.' },
      { title: 'Aceite os termos', text: 'No primeiro acesso aparece “Privacidade e regras de uso”. Leia o resumo, marque “Li e aceito os Termos de Uso e a Política de Privacidade” e toque em “Aceitar e continuar”.' },
      { title: 'Próximos acessos', text: 'Entre em Área do aluno › Entrar, com o e-mail e a senha. Responsáveis com mais de um filho escolhem o aluno ao entrar.' },
    ],
    tips: ['Esqueceu a senha? Peça à secretaria um link de redefinição.', 'O link de convite vale por tempo limitado; se expirar, a escola gera outro.'],
    related: ['aluno-assistir-aula', 'escola-acesso-do-aluno'],
  },
  {
    slug: 'aluno-assistir-aula',
    category: 'aluno',
    title: 'Assistir às aulas e acompanhar o progresso',
    summary: 'Abra o curso, assista à aula, conclua e siga para a próxima.',
    perfil: 'Aluno',
    module: 'Learning',
    minutes: 2,
    popular: true,
    video: { slug: 'aluno-assistir-aula' },
    steps: [
      { title: 'Escolha o curso', text: 'Em “Meus cursos”, toque no curso. A barra mostra quantas aulas obrigatórias você já concluiu.' },
      { title: 'Continue de onde parou', text: 'Na aba “Aulas”, toque em “Continuar de onde parei” ou abra um módulo e escolha a aula.' },
      { title: 'Assista e estude', text: 'O vídeo toca na própria tela. Materiais em PDF abrem em “Abrir”; áudios e imagens aparecem na aula; outros arquivos têm “Baixar”.' },
      { title: 'Conclua a aula', text: 'Toque em “Concluir aula” ou “Concluir e ir para a próxima”. Em vídeos próprios, a aula é concluída sozinha ao assistir 90%.' },
    ],
    tips: ['A aba “Sobre” mostra professores, turma, período, carga horária e o total de conteúdo do curso.'],
    related: ['aluno-tutor-ia', 'aluno-comentarios', 'aluno-ranking-e-certificado'],
  },
  {
    slug: 'aluno-tutor-ia',
    category: 'aluno',
    title: 'Tirar dúvidas com o Tutor IA',
    summary: 'Pergunte ao Tutor IA dentro da aula e veja as fontes consultadas na internet.',
    perfil: 'Aluno',
    module: 'Learning + Intelligence',
    minutes: 2,
    popular: true,
    video: { slug: 'aluno-tutor-ia' },
    steps: [
      { title: 'Abra a aula', text: 'O cartão “Tutor IA” fica logo abaixo do conteúdo da aula (quando a escola tem o Intelligence ligado).' },
      { title: 'Pergunte', text: 'Use uma sugestão (“Explica esta aula de um jeito mais simples”, “Me dá um exemplo prático”, “Faz 3 perguntas para eu treinar”) ou escreva sua dúvida e envie.' },
      { title: 'Confira as fontes', text: 'Quando a resposta foi verificada na internet aparece “Conferido na internet” e os links das fontes. Toque para abrir.' },
      { title: 'Continue a conversa', text: 'Faça perguntas de acompanhamento: o tutor lembra das últimas mensagens da conversa.' },
    ],
    tips: [
      'O tutor orienta o raciocínio, mas não resolve provas valendo nota por você.',
      'Não envie dados pessoais: eles são mascarados antes de ir para a IA, e seu nome nunca é enviado.',
      'A IA pode errar. Em caso de dúvida, pergunte ao professor nos comentários.',
    ],
    related: ['aluno-comentarios', 'professor-duvidas-e-tutor'],
  },
  {
    slug: 'aluno-comentarios',
    category: 'aluno',
    title: 'Comentar e tirar dúvidas com o professor',
    summary: 'Use “Dúvidas e comentários” na aula, responda colegas e denuncie abusos.',
    perfil: 'Aluno',
    module: 'Learning',
    minutes: 2,
    video: { slug: 'aluno-comentarios' },
    steps: [
      { title: 'Escreva sua dúvida', text: 'No fim da aula, em “Dúvidas e comentários”, escreva e toque em “Enviar”.' },
      { title: 'Responda', text: 'Toque em “Responder” abaixo de um comentário. Respostas do professor aparecem com a marcação “Professor(a)”.' },
      { title: 'Apague o que é seu', text: 'Seus comentários têm o botão “Apagar”.' },
      { title: 'Denuncie abusos', text: 'Viu algo ofensivo? Toque em “Denunciar”. Com 3 denúncias o comentário é escondido.' },
    ],
    tips: ['Ofensas, bullying e dados pessoais (CPF, telefone, e-mail) são bloqueados automaticamente antes de publicar.'],
    related: ['aluno-tutor-ia', 'privacidade-e-lgpd'],
  },
  {
    slug: 'aluno-provas',
    category: 'aluno',
    title: 'Fazer provas e avaliações',
    summary: 'Inicie a avaliação, responda, revise e envie; veja a nota quando liberada.',
    perfil: 'Aluno',
    module: 'Learning',
    minutes: 3,
    popular: true,
    video: { slug: 'aluno-provas' },
    steps: [
      { title: 'Encontre a avaliação', text: 'Na aba “Aulas” do curso, desça até “Avaliações”. Veja se está Aberta, Em breve ou Encerrada, o prazo, o tempo e as tentativas.' },
      { title: 'Comece', text: 'Toque em “Fazer agora” (ou “Continuar” se já começou). Se houver tempo limite, o cronômetro aparece no topo.' },
      { title: 'Responda', text: 'Questões de múltipla escolha, verdadeiro ou falso, resposta curta e dissertativa. As respostas são salvas enquanto você avança.' },
      { title: 'Envie', text: 'Toque em “Revisar”, confira e confirme “Enviar a prova?”. Questões dissertativas ficam “Aguardando correção”.' },
      { title: 'Veja o resultado', text: 'Quando o professor liberar, “Ver resultado” mostra nota, gabarito e o feedback.' },
    ],
    tips: ['Com tentativas sobrando, aparece “Nova tentativa”. A nota vale pela regra definida pelo professor.'],
    related: ['aluno-ranking-e-certificado', 'professor-avaliacoes'],
  },
  {
    slug: 'aluno-ranking-e-certificado',
    category: 'aluno',
    title: 'Ranking da turma e certificado',
    summary: 'Veja sua posição, como pontuar e emita o certificado ao concluir.',
    perfil: 'Aluno',
    module: 'Learning',
    minutes: 2,
    video: { slug: 'aluno-ranking-e-certificado' },
    steps: [
      { title: 'Abra o ranking', text: 'No curso, toque na aba “Ranking”: sua posição, pontos, o top 10 da turma e quanto falta para o 1º lugar.' },
      { title: 'Entenda os pontos', text: '10 pontos por aula concluída e até 100 pontos por avaliação (pela sua melhor nota). Colegas aparecem só com primeiro nome e inicial.' },
      { title: 'Emita o certificado', text: 'Ao concluir todas as aulas obrigatórias aparece “Certificado liberado”. Toque em “Emitir certificado” e depois em “Baixar certificado”.' },
    ],
    related: ['aluno-assistir-aula', 'aluno-provas'],
  },

  // ------------------------------------------------------------ professor
  {
    slug: 'professor-criar-aula',
    category: 'professor',
    title: 'Criar módulos e aulas com vídeo, materiais e texto',
    summary: 'Monte o curso no Learning: módulos, aulas, envio de vídeo e publicação.',
    perfil: 'Professor e escola',
    module: 'Learning',
    minutes: 4,
    popular: true,
    video: { slug: 'professor-criar-aula' },
    steps: [
      { title: 'Abra o curso', text: 'No menu, Learning (EAD) › Cursos e escolha o curso. Professores veem só os cursos em que lecionam.' },
      { title: 'Crie um módulo', text: 'Clique em “Novo módulo”, dê um título e uma descrição curta.' },
      { title: 'Crie a aula', text: 'Dentro do módulo, clique em “Nova aula”, escolha o tipo (Vídeo, Texto ou Arquivo) e o título.' },
      { title: 'Envie o vídeo', text: 'Em aulas de vídeo, escolha “Enviar vídeo” › “Escolher vídeo” (MP4 ou MOV, até 1 GB) ou “Link (YouTube/Vimeo)”. A barra mostra o envio; não feche a janela.' },
      { title: 'Complete e publique', text: 'Adicione o texto de apoio, a duração, marque “Obrigatória” se contar para o certificado e “Publicada” para liberar aos alunos. Clique em “Salvar”.' },
      { title: 'Organize', text: 'Use as setas para reordenar módulos e aulas, o olho para publicar/despublicar e o lápis para editar.' },
    ],
    tips: [
      'Funciona pelo celular: o formulário abre em tela cheia e aceita o vídeo gravado no iPhone.',
      'Se você escolher um vídeo no tipo “Arquivo”, a aula vira automaticamente do tipo Vídeo.',
      'Para garantir que vídeos do iPhone toquem em qualquer aparelho, use Câmera › Formatos › “Mais compatível”.',
    ],
    related: ['professor-avaliacoes', 'professor-duvidas-e-tutor'],
  },
  {
    slug: 'professor-avaliacoes',
    category: 'professor',
    title: 'Criar provas e avaliações',
    summary: 'Nova avaliação, questões, banco de questões, prazos e publicação.',
    perfil: 'Professor e escola',
    module: 'Learning',
    minutes: 4,
    video: { slug: 'professor-avaliacoes' },
    steps: [
      { title: 'Abra as avaliações', text: 'No curso, aba “Avaliações” › “Nova avaliação”. Defina título, tentativas, tempo limite, disponibilidade e prazo.' },
      { title: 'Adicione questões', text: 'Múltipla escolha (uma ou várias corretas), verdadeiro ou falso, resposta curta e dissertativa, com pontuação e explicação opcional.' },
      { title: 'Reaproveite', text: 'Use o banco de questões do curso para copiar questões entre avaliações.' },
      { title: 'Publique', text: 'Publique a avaliação para os alunos verem em “Avaliações” do curso.' },
      { title: 'Libere o resultado', text: 'Depois da correção, libere notas e gabarito (“Resultados liberados”). A nota pode ir direto para o boletim.' },
    ],
    tips: ['Questões objetivas são corrigidas automaticamente; dissertativas vão para a Fila de correção.'],
    related: ['professor-correcao-e-feedback', 'aluno-provas'],
  },
  {
    slug: 'professor-correcao-e-feedback',
    category: 'professor',
    title: 'Corrigir provas e dar feedback',
    summary: 'Use a Fila de correção, lance a nota e escreva o feedback.',
    perfil: 'Professor',
    module: 'Learning',
    minutes: 3,
    video: { slug: 'professor-correcao-e-feedback' },
    steps: [
      { title: 'Abra a fila', text: 'Menu Learning (EAD) › Fila de correção: tentativas com questões dissertativas aguardando nota.' },
      { title: 'Corrija', text: 'Abra a tentativa, leia as respostas e lance a nota manual de cada questão.' },
      { title: 'Escreva o feedback', text: 'Registre um feedback para o aluno; ele aparece no resultado e em “Recados do professor”.' },
      { title: 'Conclua', text: 'Ao concluir, a nota é lançada no boletim (“Correção concluída e nota lançada no boletim”).' },
    ],
    related: ['professor-avaliacoes', 'professor-duvidas-e-tutor'],
  },
  {
    slug: 'professor-duvidas-e-tutor',
    category: 'professor',
    title: 'Responder dúvidas e ver o que perguntam ao Tutor IA',
    summary: 'Abas “Dúvidas dos alunos” e “Perguntas ao Tutor IA” no curso.',
    perfil: 'Professor e escola',
    module: 'Learning',
    minutes: 2,
    video: { slug: 'professor-duvidas-e-tutor' },
    steps: [
      { title: 'Veja as dúvidas', text: 'No curso, aba “Dúvidas dos alunos”. Filtre por “Sem resposta” para ver o que falta responder.' },
      { title: 'Responda', text: 'Clique na dúvida para abrir a aula e responder. Sua resposta aparece com a marcação “Professor(a)”.' },
      { title: 'Modere', text: 'Você pode apagar comentários impróprios. Ofensas e dados pessoais já são bloqueados automaticamente.' },
      { title: 'Entenda onde a turma trava', text: 'Na aba “Perguntas ao Tutor IA”, as perguntas mais repetidas aparecem primeiro, com a resposta e as fontes.' },
    ],
    related: ['aluno-comentarios', 'aluno-tutor-ia'],
  },
  {
    slug: 'professor-progresso-da-turma',
    category: 'professor',
    title: 'Acompanhar o progresso por turma',
    summary: 'Veja quem está em dia e quem precisa de atenção.',
    perfil: 'Professor e escola',
    module: 'Learning',
    minutes: 1,
    steps: [
      { title: 'Abra o curso', text: 'Learning (EAD) › Cursos › escolha o curso.' },
      { title: 'Progresso por turma', text: 'Na aba “Progresso por turma”, escolha a turma e veja o andamento de cada aluno nas aulas obrigatórias.' },
    ],
    related: ['professor-criar-aula'],
  },

  // ------------------------------------------------------------ escola
  {
    slug: 'escola-acesso-do-aluno',
    category: 'escola',
    title: 'Liberar a área do aluno (convites e senhas)',
    summary: 'Convide aluno ou responsável, redefina senha e revogue acessos.',
    perfil: 'Escola e secretaria',
    module: 'Learning',
    minutes: 2,
    popular: true,
    video: { slug: 'escola-acesso-do-aluno' },
    steps: [
      { title: 'Abra a ficha do aluno', text: 'Menu Alunos › escolha o aluno.' },
      { title: 'Convide', text: 'No cartão “Área do aluno (ProEduc Learning)”, use “Convidar aluno” ou “Convidar responsável”, informe o “E-mail de acesso” e gere o link.' },
      { title: 'Envie o link', text: 'Copie o “Link de convite gerado” e envie por WhatsApp ou e-mail. O status fica “Convite pendente” até o primeiro acesso.' },
      { title: 'Senha e revogação', text: 'Use “Gerar link para redefinir a senha” quando o aluno esquecer a senha, ou “Revogar acesso” para bloquear.' },
    ],
    tips: ['O aluno só vê os cursos das matrículas ativas e publicados no Learning.'],
    related: ['aluno-primeiro-acesso', 'escola-cadastros'],
  },
  {
    slug: 'escola-cadastros',
    category: 'escola',
    title: 'Cadastros: alunos, professores, cursos e turmas',
    summary: 'A base da escola: quem estuda, quem ensina, o que se ensina e quando.',
    perfil: 'Escola e secretaria',
    module: 'Gestão',
    minutes: 4,
    video: { slug: 'escola-cadastros' },
    steps: [
      { title: 'Cursos', text: 'Menu Cursos: cadastre o curso, a carga horária, as disciplinas e o período letivo.' },
      { title: 'Turmas', text: 'Menu Turmas: crie a turma de um curso, com início, fim e alunos matriculados.' },
      { title: 'Professores', text: 'Menu Professores: cadastre e dê acesso ao painel; o professor vê só as próprias turmas.' },
      { title: 'Alunos', text: 'Menu Alunos: dados pessoais, responsáveis, matrículas (Turmas), notas, desempenho e pagamentos na ficha.' },
      { title: 'Aulas e chamada', text: 'Menu Aulas: agende as aulas da turma; o professor faz a chamada e registra o conteúdo.' },
    ],
    related: ['escola-acesso-do-aluno', 'escola-financeiro'],
  },

  // ------------------------------------------------------------ financeiro
  {
    slug: 'escola-financeiro',
    category: 'financeiro',
    title: 'Lançar mensalidades, carnês e receber pagamentos',
    summary: 'Novo lançamento, boleto/cartão/dinheiro, carnê parcelado e confirmação de recebimento.',
    perfil: 'Escola e financeiro',
    module: 'Finance',
    minutes: 4,
    popular: true,
    video: { slug: 'escola-financeiro' },
    steps: [
      { title: 'Abra o Financeiro', text: 'Menu Financeiro: lançamentos com filtros de vencimento, categoria, tipo de pagamento e status.' },
      { title: 'Novo lançamento', text: 'Clique em “Novo lançamento”, escolha o aluno e a categoria, a descrição e a data de vencimento.' },
      { title: 'Forma de pagamento', text: 'Escolha Boleto, Cartão ou Dinheiro (manual). Para carnê, informe o número de parcelas e o valor de cada parcela ou o total.' },
      { title: 'Desconto', text: 'Opcional: “Desconto por pontualidade (R$)” para quem paga até o vencimento.' },
      { title: 'Recebimentos', text: 'Boletos e cartão são baixados automaticamente pelo banco. Pagamentos em dinheiro: use “Confirmar recebimento” com a data e o valor recebido.' },
    ],
    tips: ['O ProEduc Finance pode ser desligado pelo master; nesse caso a tela mostra “ProEduc Finance desativado”.'],
    related: ['escola-cadastros', 'growth-funil'],
  },

  // ------------------------------------------------------------ chatflow
  {
    slug: 'chatflow-atendimento',
    category: 'chatflow',
    title: 'Atender pelo WhatsApp com o ChatFlow',
    summary: 'Caixa de atendimento, transferência entre setores, notas internas e encerramento.',
    perfil: 'Atendentes, supervisores e gestores',
    module: 'ChatFlow',
    minutes: 4,
    popular: true,
    video: { slug: 'chatflow-atendimento' },
    steps: [
      { title: 'Abra o Atendimento', text: 'Menu CRM › Atendimento. Filtre por “Minhas”, “Sem atendente”, setor, atendente ou tag, e busque por nome, telefone ou protocolo.' },
      { title: 'Responda', text: 'Digite a mensagem (ou “/” para respostas rápidas), anexe arquivos, grave áudio ou responda citando. Fora da janela de 24h, use “Enviar template aprovado (Meta)”.' },
      { title: 'Contexto do contato', text: 'No painel lateral: vínculo com o cadastro (aluno/responsável e situação financeira), tags, histórico e “Notas internas”, que não vão para o contato.' },
      { title: 'Transfira', text: '“Transferir conversa” para outro setor ou atendente, com mensagem opcional ao contato.' },
      { title: 'Encerre', text: '“Encerrar conversa”, com a mensagem de encerramento do canal ou uma personalizada.' },
    ],
    tips: [
      'Com o Intelligence ligado, a IA pode sugerir respostas (“Sugestão da IA”) ou fazer o autoatendimento.',
      'Campanhas, Templates, Chamados, Respostas rápidas, Tags, Canais, Setores e Membros ficam no mesmo menu CRM.',
    ],
    related: ['intelligence-agentes', 'growth-funil'],
  },
  {
    slug: 'chatflow-campanhas',
    category: 'chatflow',
    title: 'Campanhas e templates',
    summary: 'Envie comunicados em massa com templates aprovados e acompanhe as métricas.',
    perfil: 'Supervisores e gestores',
    module: 'ChatFlow',
    minutes: 2,
    steps: [
      { title: 'Templates', text: 'CRM › Templates: cadastre e acompanhe a aprovação dos templates oficiais da Meta.' },
      { title: 'Campanha', text: 'CRM › Campanhas: escolha o template, os destinatários e quando enviar.' },
      { title: 'Acompanhe', text: 'Veja enviadas, lidas, respostas, falhas e o progresso de cada campanha.' },
    ],
    tips: ['Contatos marcados com “Não recebe campanhas (SAIR)” ficam de fora automaticamente.'],
    related: ['chatflow-atendimento'],
  },

  // ------------------------------------------------------------ growth
  {
    slug: 'growth-funil',
    category: 'growth',
    title: 'Funil de captação, recuperação e retenção',
    summary: 'Leads e etapas do funil, tarefas, oportunidades paradas e alunos em risco.',
    perfil: 'Comercial e gestão',
    module: 'Growth',
    minutes: 4,
    video: { slug: 'growth-funil' },
    steps: [
      { title: 'Funil de captação', text: 'Menu Growth › Funil: os leads em cada etapa. Filtre por funil, origem e responsável (“Meus leads”, “Sem responsável”) e arraste entre etapas.' },
      { title: 'Leads', text: 'Growth › Leads: a ficha de cada interessado com histórico, responsável e próximos passos.' },
      { title: 'Tarefas', text: 'Growth › Tarefas: ligações, visitas e retornos com prazo para a equipe.' },
      { title: 'Recuperação de oportunidades', text: 'Growth › Recuperação: leads “Parados” ou “Perdidos” com valor e ações para retomar o contato.' },
      { title: 'Retenção de alunos', text: 'Growth › Retenção: alunos com sinais de risco por faltas, frequência ou inadimplência.' },
    ],
    tips: ['Em Growth › Configurações você ajusta funis e etapas. O Growth funciona com ou sem o ChatFlow.'],
    related: ['chatflow-atendimento', 'escola-financeiro'],
  },

  // ------------------------------------------------------------ intelligence
  {
    slug: 'intelligence-agentes',
    category: 'intelligence',
    title: 'Autoatendimento com IA e base de conhecimento',
    summary: 'Ligue a IA no atendimento, ensine com documentos da escola e acompanhe o histórico.',
    perfil: 'Gestores',
    module: 'Intelligence',
    minutes: 4,
    video: { slug: 'intelligence-agentes' },
    steps: [
      { title: 'Configure o autoatendimento', text: 'Menu Intelligence › Autoatendimento: ligue “Autoatendimento com IA”, defina a persona, as instruções (“Como a IA deve agir”) e o setor para encaminhar (handoff).' },
      { title: 'Ferramentas da IA', text: 'Escolha o que a IA pode fazer (ex.: consultas que exigem verificação de identidade) e o teto mensal de tokens.' },
      { title: 'Base de conhecimento', text: 'Intelligence › Base de conhecimento: envie documentos da escola (regimento, calendário, valores). Use “Testar busca” para ver o que a IA encontra.' },
      { title: 'Histórico', text: 'Intelligence › Histórico: cada execução da IA com consumo e resultado, para auditoria.' },
    ],
    tips: ['Toda IA da plataforma passa pela central de Provedores de IA, configurada pelo master.'],
    related: ['chatflow-atendimento', 'master-provedores-ia'],
  },

  // ------------------------------------------------------------ master
  {
    slug: 'master-modulos-e-acessos',
    category: 'master',
    title: 'Ligar módulos e ativar/desativar escolas, grupos e usuários',
    summary: 'Libere módulos (inclusive em Beta) escola a escola e controle os acessos.',
    perfil: 'Master',
    module: 'Plataforma',
    minutes: 3,
    video: { slug: 'master-modulos-e-acessos' },
    steps: [
      { title: 'Escolha a escola', text: 'Menu Escolas: use “Acessar escola” ou abra os detalhes da escola. O seletor do topo define a escola em que você está trabalhando.' },
      { title: 'Ligue e desligue módulos', text: 'Nos detalhes da escola, cartão de módulos: Finance, ChatFlow, Intelligence, Learning e Growth (com selo Beta) têm um botão para ligar/desligar. A Gestão é sempre inclusa.' },
      { title: 'Ative ou desative a escola', text: 'O selo Ativo/Desativado com o botão ao lado bloqueia ou libera a escola inteira (painel, área do aluno e módulos), sem apagar dados.' },
      { title: 'Grupos e usuários', text: 'Em Grupos e Usuários, o mesmo controle bloqueia um grupo de escolas ou um usuário. Quem é desativado não entra mais e é desconectado na hora.' },
    ],
    tips: ['Escola com grupo desativado aparece como “Bloqueada pelo grupo”.'],
    related: ['master-provedores-ia', 'o-que-e-cada-modulo'],
  },
  {
    slug: 'master-provedores-ia',
    category: 'master',
    title: 'Configurar os provedores de IA',
    summary: 'Chaves, teste de conexão e modelos por finalidade (com reserva automática).',
    perfil: 'Master',
    module: 'Intelligence',
    minutes: 3,
    video: { slug: 'master-provedores-ia' },
    steps: [
      { title: 'Abra Provedores de IA', text: 'Menu Gerenciamento › Provedores de IA.' },
      { title: 'Cadastre a chave', text: 'No cartão do provedor (Gemini, Anthropic ou OpenAI), use “Nova chave” ou “Trocar chave” e teste: “Chave funcionando”. A chave fica guardada cifrada e nunca é exibida inteira.' },
      { title: 'Modelos por finalidade', text: 'Defina a cadeia de modelos para triagem, agente e resumo. Use as setas para a ordem: se o primeiro falhar, o próximo responde.' },
      { title: 'Ligue e desligue', text: 'Cada modelo pode ser ligado ou desligado sem apagar a configuração.' },
    ],
    tips: ['Tutor IA, moderação de comentários e o autoatendimento usam esta mesma central.'],
    related: ['intelligence-agentes', 'master-modulos-e-acessos'],
  },
];

// ----------------------------------------------------------------------

export function getCategory(slug: string) {
  return HELP_CATEGORIES.find((c) => c.slug === slug) ?? null;
}

export function articlesOf(category: string) {
  return HELP_ARTICLES.filter((a) => a.category === category);
}

export function getArticle(category: string, slug: string) {
  return HELP_ARTICLES.find((a) => a.category === category && a.slug === slug) ?? null;
}

export function findArticle(slug: string) {
  return HELP_ARTICLES.find((a) => a.slug === slug) ?? null;
}

export function articleHref(a: Pick<HelpArticle, 'category' | 'slug'>) {
  return `/ajuda/${a.category}/${a.slug}`;
}

/**
 * Um vídeo por módulo, com capítulos: cada artigo abre o vídeo do módulo no trecho dele
 * (#t=segundos). Tempos conforme o manifest.json publicado com os vídeos.
 */
export const VIDEO_CHAPTERS: Record<string, { video: string; start: number }> = {
  'escola-cadastros': { video: 'modulo-gestao', start: 18 },
  'escola-acesso-do-aluno': { video: 'modulo-gestao', start: 53 },
  'professor-criar-aula': { video: 'modulo-learning', start: 8 },
  'professor-avaliacoes': { video: 'modulo-learning', start: 59 },
  'professor-correcao-e-feedback': { video: 'modulo-learning', start: 102 },
  'professor-duvidas-e-tutor': { video: 'modulo-learning', start: 132 },
  'aluno-primeiro-acesso': { video: 'modulo-learning', start: 165 },
  'aluno-assistir-aula': { video: 'modulo-learning', start: 199 },
  'aluno-tutor-ia': { video: 'modulo-learning', start: 231 },
  'aluno-comentarios': { video: 'modulo-learning', start: 266 },
  'aluno-provas': { video: 'modulo-learning', start: 294 },
  'aluno-ranking-e-certificado': { video: 'modulo-learning', start: 326 },
  'escola-financeiro': { video: 'modulo-finance', start: 0 },
  'chatflow-atendimento': { video: 'modulo-chatflow', start: 0 },
  'intelligence-agentes': { video: 'modulo-intelligence', start: 0 },
  'growth-funil': { video: 'modulo-growth', start: 0 },
  'master-modulos-e-acessos': { video: 'modulo-master', start: 9 },
  'master-provedores-ia': { video: 'modulo-master', start: 57 },
};

export function videoUrls(slug: string) {
  const ch = VIDEO_CHAPTERS[slug];
  const file = ch?.video ?? slug;
  const t = ch?.start ? `#t=${ch.start}` : '';
  return { src: `/docs/videos/${file}-web.mp4${t}`, poster: `/docs/videos/${file}.jpg` };
}

/** Ordem global (para anterior/próximo). */
export function neighbors(a: HelpArticle) {
  const order = HELP_CATEGORIES.flatMap((c) => articlesOf(c.slug));
  const i = order.findIndex((x) => x.slug === a.slug);
  return { prev: i > 0 ? order[i - 1] : null, next: i >= 0 && i < order.length - 1 ? order[i + 1] : null };
}
