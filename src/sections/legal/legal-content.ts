import { CONFIG } from 'src/config-global';

// ----------------------------------------------------------------------

export type LegalBlock = string | { list: string[] };
export type LegalSection = { id: string; title: string; blocks: LegalBlock[] };
export type LegalDoc = {
  title: string;
  intro: string;
  other: { label: string; href: string };
  sections: LegalSection[];
};

const EMAIL = CONFIG.ui.supportEmail;

// ---------------------------------------------------------------- Política de Privacidade

export const PRIVACY: LegalDoc = {
  title: 'Política de Privacidade',
  intro:
    'Como o ProEduc e as instituições de ensino que usam a plataforma tratam os dados pessoais de alunos, responsáveis, professores e colaboradores, em conformidade com a Lei Geral de Proteção de Dados (Lei 13.709/2018 — LGPD).',
  other: { label: 'Termos de Uso', href: '/termos' },
  sections: [
    {
      id: 'quem-somos',
      title: 'Quem trata os seus dados',
      blocks: [
        'A instituição de ensino (escola, curso ou faculdade) que contratou o ProEduc é a CONTROLADORA dos dados dos seus alunos, responsáveis, professores e colaboradores: é ela quem decide quais dados coletar e para quê.',
        'O ProEduc é o OPERADOR: fornece a plataforma e trata os dados apenas segundo as instruções da instituição de ensino e desta Política, sem usá-los para finalidades próprias, como publicidade.',
        `Encarregado pelo tratamento de dados (DPO) do ProEduc: ${EMAIL}. Cada instituição de ensino também pode indicar o seu próprio encarregado.`,
      ],
    },
    {
      id: 'dados-coletados',
      title: 'Quais dados tratamos',
      blocks: [
        {
          list: [
            'Cadastro: nome, data de nascimento, CPF, RG, e-mail, telefone, endereço, responsáveis e dados de matrícula informados pela instituição.',
            'Acesso: e-mail de login, senha armazenada de forma criptografada (hash), data e hora dos acessos.',
            'Vida escolar: turmas, frequência, notas, progresso nas aulas, tempo assistido, respostas de avaliações, certificados e recados do professor.',
            'Interações: comentários e dúvidas publicados nas aulas e perguntas feitas ao Tutor IA.',
            'Financeiro (quando a instituição usa o ProEduc Finance): mensalidades, cobranças, boletos e pagamentos.',
            'Atendimento (quando a instituição usa o ProEduc ChatFlow): mensagens trocadas com a escola pelo WhatsApp.',
            'Registros técnicos: endereço IP, navegador, dispositivo e registros de segurança (logs), guardados conforme o Marco Civil da Internet.',
          ],
        },
        'Usamos somente cookies e armazenamento local essenciais para manter você conectado e lembrar preferências da tela. Não usamos cookies de publicidade nem de rastreamento de terceiros.',
      ],
    },
    {
      id: 'finalidades',
      title: 'Para que usamos e com qual base legal',
      blocks: [
        {
          list: [
            'Prestar o serviço educacional e operar a plataforma (aulas, avaliações, boletim, certificado): execução de contrato (art. 7º, V) e obrigação legal/regulatória da instituição (art. 7º, II).',
            'Cobranças e controle financeiro da matrícula: execução de contrato (art. 7º, V).',
            'Comunicação entre escola, alunos e responsáveis: execução de contrato e legítimo interesse (art. 7º, IX).',
            'Segurança, prevenção a fraudes e moderação de comentários: legítimo interesse (art. 7º, IX) e proteção do titular.',
            'Tratamento de dados de crianças e adolescentes: no melhor interesse deles, com consentimento específico de um dos pais ou responsável quando exigido (art. 14).',
          ],
        },
      ],
    },
    {
      id: 'criancas',
      title: 'Crianças e adolescentes',
      blocks: [
        'Muitos usuários da área do aluno são menores de idade. Por isso, coletamos apenas o necessário para a atividade escolar, não exibimos dados pessoais a outros alunos (no ranking da turma aparece só o primeiro nome e a inicial do sobrenome) e bloqueamos a publicação de dados pessoais nos comentários.',
        'O acesso de menores é liberado pela instituição de ensino, que obtém a autorização do responsável. O responsável pode ter a própria conta para acompanhar o aluno e aceita estes termos em nome dele.',
      ],
    },
    {
      id: 'inteligencia-artificial',
      title: 'Inteligência artificial (Tutor IA)',
      blocks: [
        'Quando a instituição ativa o ProEduc Intelligence, o aluno pode tirar dúvidas com o Tutor IA dentro de cada aula. Nesse uso:',
        {
          list: [
            'Enviamos ao provedor de IA apenas a pergunta, o conteúdo da aula e as últimas mensagens da conversa. O nome do aluno e outros dados cadastrais não são enviados.',
            'CPF, telefone, e-mail, cartão e outros dados pessoais digitados na pergunta são mascarados automaticamente antes do envio.',
            'Para fatos e informações atuais, o Tutor pesquisa na internet e mostra as fontes consultadas, priorizando fontes oficiais e acadêmicas.',
            'Respostas de IA podem conter erros: confira com o professor em caso de dúvida. O Tutor não substitui o professor nem faz avaliações pelo aluno.',
            'Os provedores de IA (como Google e Anthropic) atuam como suboperadores e podem processar os dados fora do Brasil, com as garantias do art. 33 da LGPD. Eles não usam esses dados para treinar modelos, conforme os termos dos serviços empresariais contratados.',
          ],
        },
      ],
    },
    {
      id: 'comentarios',
      title: 'Comentários e moderação',
      blocks: [
        'Os comentários das aulas são vistos pelos colegas da turma e pelos professores. Para manter um ambiente seguro:',
        {
          list: [
            'Comentários com palavrões, ofensas, preconceito, assédio, ameaças ou dados pessoais são bloqueados automaticamente, com apoio de inteligência artificial.',
            'Qualquer aluno pode denunciar um comentário. Com 3 denúncias, ele fica oculto até a análise da instituição.',
            'Professores e a escola podem remover comentários inadequados.',
          ],
        },
      ],
    },
    {
      id: 'compartilhamento',
      title: 'Com quem compartilhamos',
      blocks: [
        'Não vendemos nem alugamos dados pessoais. Compartilhamos apenas com suboperadores necessários para o serviço, sob contrato e com obrigações de segurança e confidencialidade:',
        {
          list: [
            'Hospedagem e armazenamento em nuvem (servidores da plataforma e Cloudflare R2 para vídeos e materiais).',
            'Instituições de pagamento e bancos (como Asaas, Cora e Sicredi), quando a escola usa o ProEduc Finance.',
            'Provedores de WhatsApp, quando a escola usa o ProEduc ChatFlow.',
            'Provedores de inteligência artificial, conforme a seção “Inteligência artificial”.',
            'Autoridades públicas, quando houver obrigação legal ou ordem judicial.',
          ],
        },
      ],
    },
    {
      id: 'retencao',
      title: 'Por quanto tempo guardamos',
      blocks: [
        'Os dados ficam guardados enquanto durar o vínculo com a instituição de ensino e, depois disso, pelo prazo exigido por lei. Exemplos: documentos escolares e histórico acadêmico conforme as normas educacionais, dados fiscais e financeiros por 5 anos e registros de acesso por 6 meses (Marco Civil da Internet).',
        'Encerrado o prazo, os dados são excluídos ou anonimizados. Respostas do Tutor IA guardadas em cache, que servem para responder mais rápido perguntas repetidas, não identificam o aluno.',
      ],
    },
    {
      id: 'seguranca',
      title: 'Como protegemos os dados',
      blocks: [
        {
          list: [
            'Criptografia em trânsito (HTTPS/TLS) em todo o acesso à plataforma e aos arquivos.',
            'Senhas guardadas com hash forte (bcrypt). Chaves de integração ficam criptografadas.',
            'Controle de acesso por perfil: cada usuário vê apenas o que a sua função permite. O professor vê só as próprias turmas.',
            'Vídeos e materiais acessados por links temporários e assinados.',
            'Registros de auditoria, cópias de segurança periódicas e monitoramento.',
            'Usuários, escolas e grupos podem ser desativados na hora, bloqueando o acesso imediatamente.',
          ],
        },
        'Em caso de incidente de segurança com risco relevante, a instituição de ensino e a ANPD serão comunicadas, conforme o art. 48 da LGPD.',
      ],
    },
    {
      id: 'direitos',
      title: 'Seus direitos',
      blocks: [
        'Conforme o art. 18 da LGPD, você (ou o responsável pelo menor) pode pedir:',
        {
          list: [
            'confirmação de que tratamos seus dados e acesso a eles;',
            'correção de dados incompletos, inexatos ou desatualizados;',
            'anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desacordo com a lei;',
            'portabilidade dos dados;',
            'informação sobre com quem os dados foram compartilhados;',
            'revogação do consentimento, quando o tratamento se basear nele;',
            'revisão de decisões tomadas unicamente com base em tratamento automatizado.',
          ],
        },
        `Faça o pedido à sua instituição de ensino, que é a controladora, ou ao encarregado do ProEduc pelo e-mail ${EMAIL}. Responderemos em até 15 dias. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).`,
      ],
    },
    {
      id: 'alteracoes',
      title: 'Alterações desta Política',
      blocks: [
        'Podemos atualizar esta Política para refletir melhorias na plataforma ou mudanças na lei. Quando a mudança for relevante, avisaremos na plataforma e pediremos um novo aceite na área do aluno. A versão vigente e a data da última atualização ficam sempre no topo desta página.',
      ],
    },
  ],
};

// ---------------------------------------------------------------- Termos de Uso

export const TERMS: LegalDoc = {
  title: 'Termos de Uso',
  intro:
    'Regras para usar o ProEduc: o painel da escola, a área do aluno, o Tutor IA e os demais módulos. Ao acessar a plataforma, você concorda com estes Termos e com a Política de Privacidade.',
  other: { label: 'Política de Privacidade', href: '/privacidade' },
  sections: [
    {
      id: 'servico',
      title: 'O serviço',
      blocks: [
        'O ProEduc é uma plataforma de gestão educacional oferecida às instituições de ensino, com módulos de gestão, financeiro (Finance), atendimento (ChatFlow), inteligência artificial (Intelligence), ensino a distância (Learning) e captação (Growth). Cada instituição escolhe os módulos que usa.',
        'O acesso de alunos, responsáveis, professores e colaboradores é liberado pela instituição de ensino, que é responsável pela relação educacional e pelo conteúdo que publica.',
      ],
    },
    {
      id: 'conta',
      title: 'Sua conta',
      blocks: [
        {
          list: [
            'A conta é pessoal e intransferível. Guarde sua senha e não a compartilhe.',
            'Você responde pelas ações feitas com a sua conta. Se suspeitar de uso indevido, troque a senha e avise a instituição.',
            'Informe dados verdadeiros e mantenha-os atualizados com a instituição.',
            'Menores de idade usam a plataforma com autorização do responsável, que pode acompanhar o uso.',
          ],
        },
      ],
    },
    {
      id: 'conduta',
      title: 'Conduta e respeito',
      blocks: [
        'A plataforma é um ambiente de estudo. Nos comentários, nas mensagens e em qualquer interação, é proibido:',
        {
          list: [
            'xingar, ofender, humilhar ou praticar bullying contra colegas, professores ou funcionários;',
            'publicar conteúdo preconceituoso ou discriminatório (raça, gênero, orientação sexual, religião, deficiência, aparência, origem);',
            'publicar conteúdo sexual, violento, ameaças ou incentivo à automutilação;',
            'expor dados pessoais seus ou de outras pessoas (CPF, telefone, endereço, e-mail etc.);',
            'divulgar spam, propaganda, links maliciosos ou tentar burlar a moderação;',
            'tentar acessar contas, dados ou áreas sem autorização, ou prejudicar o funcionamento da plataforma.',
          ],
        },
        'Comentários que violem estas regras são bloqueados automaticamente ou removidos. Denúncias de outros usuários podem ocultar o conteúdo, e a instituição pode aplicar as medidas previstas no seu regimento.',
      ],
    },
    {
      id: 'conteudo',
      title: 'Conteúdo e propriedade intelectual',
      blocks: [
        'As aulas, vídeos, materiais e avaliações pertencem à instituição de ensino ou aos seus autores e são liberados apenas para uso pessoal de estudo. É proibido copiar, gravar a tela, baixar para redistribuir, revender ou publicar esse conteúdo sem autorização.',
        'A marca, o software e o design do ProEduc são protegidos por lei. Você não pode copiá-los, fazer engenharia reversa ou usá-los fora da plataforma.',
        'Ao publicar comentários, você mantém a autoria, mas autoriza que a instituição os exiba à turma e os modere.',
      ],
    },
    {
      id: 'ia',
      title: 'Uso da inteligência artificial',
      blocks: [
        'O Tutor IA ajuda nos estudos com explicações e pesquisas na internet, mostrando as fontes. As respostas são geradas automaticamente e podem conter erros ou imprecisões: confira as informações importantes com o professor e com as fontes indicadas.',
        'O Tutor IA não substitui o professor, não atribui notas e não deve ser usado para fraudar avaliações. Não digite dados pessoais nas perguntas. Se digitar, eles são mascarados antes do envio.',
      ],
    },
    {
      id: 'disponibilidade',
      title: 'Disponibilidade, suspensão e encerramento',
      blocks: [
        'Trabalhamos para manter a plataforma disponível e segura, mas podem ocorrer interrupções para manutenção ou por fatores externos.',
        'A instituição de ensino ou o ProEduc podem suspender ou desativar contas que violem estes Termos, a lei ou a segurança da plataforma, e também quando o vínculo com a instituição termina. Escolas e grupos também podem ser desativados conforme o contrato.',
      ],
    },
    {
      id: 'responsabilidade',
      title: 'Responsabilidades',
      blocks: [
        {
          list: [
            'A instituição de ensino responde pelo serviço educacional, pelo conteúdo das aulas, pelas notas e pelas cobranças que emite.',
            'O ProEduc responde pelo funcionamento da plataforma, nos limites do contrato com a instituição e da lei.',
            'O ProEduc não responde por conteúdo publicado por usuários nem por decisões tomadas apenas com base em respostas da IA, sem a devida conferência.',
          ],
        },
      ],
    },
    {
      id: 'privacidade',
      title: 'Privacidade',
      blocks: [
        'O tratamento de dados pessoais segue a nossa Política de Privacidade e a LGPD. Na área do aluno, o aceite destes Termos e da Política fica registrado, com data e versão.',
      ],
    },
    {
      id: 'alteracoes-termos',
      title: 'Alterações destes Termos',
      blocks: [
        'Podemos atualizar estes Termos. Mudanças relevantes serão avisadas na plataforma e, quando necessário, será pedido um novo aceite.',
      ],
    },
    {
      id: 'foro',
      title: 'Lei aplicável e foro',
      blocks: [
        `Estes Termos seguem a legislação brasileira. Fica eleito o foro da comarca da sede da instituição de ensino, salvo o foro do domicílio do consumidor quando a lei o garantir. Dúvidas: ${EMAIL}.`,
      ],
    },
  ],
};
