// Base de conhecimento oficial do Guia de Bolso (Seção 8 e Seção 3)
// 100% offline-first, sem dependência de APIs externas

export interface ViolenceTypeInfo {
  id: string;
  nome: string;
  artigo: string;
  definicao: string;
  exemplos: string[];
}

export interface DosAndDontsRule {
  id: string;
  titulo: string;
  descricao: string;
}

export interface SupportChannelInfo {
  id: string;
  nome: string;
  orgao: string;
  telefone?: string;
  horario?: string;
  funcaoPrincipal: string;
  fluxoAcesso: string;
  destaqueSeguranca?: string;
}

export interface ProtectiveMeasureInfo {
  id: string;
  titulo: string;
  subtitulo: string;
  detalhes: string[];
}

// ================= BLOCO 1: OS 5 TIPOS DE VIOLÊNCIA =================
export const GUIDE_VIOLENCE_TYPES: ViolenceTypeInfo[] = [
  {
    id: 'fisica',
    nome: 'Violência Física',
    artigo: 'Art. 7º, I da Lei 11.340/2006',
    definicao: 'Qualquer conduta que ofenda a integridade corporal ou a saúde física da mulher.',
    exemplos: [
      'Tapas, socos, pontapés e empurrões',
      'Arremesso de objetos em direção à vítima',
      'Sufocamento, estrangulamento e puxões de cabelo',
      'Queimaduras ou lesões com armas e instrumentos cortantes',
    ],
  },
  {
    id: 'psicologica',
    nome: 'Violência Psicológica',
    artigo: 'Art. 7º, II da Lei 11.340/2006',
    definicao: 'Qualquer conduta que cause dano emocional, diminuição da autoestima, perturbe o pleno desenvolvimento ou vise degradar/controlar suas ações e crenças.',
    exemplos: [
      'Humilhações públicas e xingamentos desqualificadores',
      'Vigilância excessiva e monitoramento obsessivo de celular/redes',
      'Ameaças veladas ou explícitas contra a mulher, filhos ou animais',
      'Isolamento forçado do convívio com amigos e familiares',
      'Gaslighting (distorcer fatos para fazer a mulher duvidar da própria sanidade)',
    ],
  },
  {
    id: 'sexual',
    nome: 'Violência Sexual',
    artigo: 'Art. 7º, III da Lei 11.340/2006',
    definicao: 'Qualquer conduta que constranja a presenciar, a manter ou a participar de relação sexual não desejada, mediante intimidação, ameaça, coação ou uso da força.',
    exemplos: [
      'Relação sexual não consentida no casamento ou namoro',
      'Impedir o uso de métodos contraceptivos ou forçar gravidez/aborto',
      'Exigência de práticas sexuais repudiadas pela parceira',
      'Chantagem com imagens íntimas ou coação por favores sexuais',
    ],
  },
  {
    id: 'patrimonial',
    nome: 'Violência Patrimonial',
    artigo: 'Art. 7º, IV da Lei 11.340/2006',
    definicao: 'Qualquer conduta que configure retenção, subtração, destruição parcial ou total de seus objetos, instrumentos de trabalho, documentos pessoais, bens e valores.',
    exemplos: [
      'Retenção de cartão de salário ou contas bancárias',
      'Destruição proposital de celular, computador ou ferramentas profissionais',
      'Ocultação de certidões, carteira de trabalho e documentos de identidade',
      'Privação proposital de recursos essenciais para alimentação e saúde',
    ],
  },
  {
    id: 'moral',
    nome: 'Violência Moral',
    artigo: 'Art. 7º, V da Lei 11.340/2006',
    definicao: 'Qualquer conduta que configure calúnia, difamação ou injúria contra a honra da mulher.',
    exemplos: [
      'Calúnia: imputar falsamente à mulher a prática de um crime',
      'Difamação: espalhar boatos desonrosos sobre sua conduta íntima ou moral',
      'Injúria: proferir xingamentos que atacam sua dignidade e decoro em grupos ou redes',
    ],
  },
];

// ================= BLOCO 2: O QUE FAZER / O QUE NÃO FAZER =================
export const GUIDE_DOS: DosAndDontsRule[] = [
  {
    id: 'do-1',
    titulo: 'Validar e Acreditar de Imediato',
    descricao: 'Diga com serenidade e respeito: "Eu acredito em você". Quebre a sensação de solidão e isolamento.',
  },
  {
    id: 'do-2',
    titulo: 'Retirar Qualquer Peso de Culpa',
    descricao: 'Deixe claro que a responsabilidade pela agressão é exclusivamente de quem a praticou, nunca da vítima.',
  },
  {
    id: 'do-3',
    titulo: 'Respeitar o Tempo e a Autonomia',
    descricao: 'Acolher não é impor decisões. Apoie as escolhas da mulher sem pressionar por denúncias antes de ela se sentir segura.',
  },
  {
    id: 'do-4',
    titulo: 'Preservar a Privacidade e o Consentimento',
    descricao: 'Não compartilhe a história sem a autorização da mulher e combine previamente com ela quando e por qual meio manter contato.',
  },
  {
    id: 'do-5',
    titulo: 'Oferecer Apoio Prático e Seguro',
    descricao: 'Colabore guardando cópias de documentos de forma discreta e ofereça-se para acompanhá-la aos serviços oficiais quando solicitado.',
  },
];

export const GUIDE_DONTS: DosAndDontsRule[] = [
  {
    id: 'dont-1',
    titulo: 'Nunca Duvidar ou Minimizar o Relato',
    descricao: 'Evite questionamentos desqualificadores como "tem certeza?", "ele não estava apenas nervoso?" ou "não foi exagero?".',
  },
  {
    id: 'dont-2',
    titulo: 'Nunca Questionar Roupas ou Postura',
    descricao: 'Jamais pergunte "o que você vestia?", "por que você foi lá?" ou "o que você disse para irritá-lo?".',
  },
  {
    id: 'dont-3',
    titulo: 'Nunca Perguntar "Por Que Você Não Sai Logo?"',
    descricao: 'Romper um relacionamento violento envolve dependência emocional, medo, guarda de filhos e risco de retaliação.',
  },
  {
    id: 'dont-4',
    titulo: 'Nunca Confrontar o Agressor',
    descricao: 'Procurar a pessoa agressora para tomar satisfações amplia os riscos de retaliação contra a mulher e contra quem a apoia.',
  },
  {
    id: 'dont-5',
    titulo: 'Nunca Forçar Ações Precipitadas',
    descricao: 'Não obrigue a mulher a tomar atitudes drásticas nem imponha medidas formais antes de existir um plano de segurança consentido.',
  },
];

// ================= BLOCO 3: CANAIS DE ACOLHIMENTO E ENCAMINHAMENTO =================
export const GUIDE_CHANNELS: SupportChannelInfo[] = [
  {
    id: 'uepa-elas',
    nome: 'UEPA por Elas',
    orgao: 'Universidade do Estado do Pará',
    funcaoPrincipal: 'Programa institucional voltado para prevenção, escuta qualificada e acolhimento humano no ambiente acadêmico.',
    fluxoAcesso: 'Espaço de acolhimento e escuta no campus universitário. Realiza o encaminhamento de demandas e relatos para a Ouvidoria Geral da UEPA quando há necessidade de instauração de processos.',
    destaqueSeguranca: 'Atua no acolhimento e na orientação; não possui atribuição de apuração correcional, aplicação de penalidades disciplinares ou socorro policial.',
  },
  {
    id: 'ouvidoria-uepa',
    nome: 'Ouvidoria Geral da UEPA',
    orgao: 'Universidade do Estado do Pará',
    funcaoPrincipal: 'Instância institucional da universidade responsável pelo recebimento de demandas e manifestações para instauração de processos.',
    fluxoAcesso: 'Recebe encaminhamentos do programa UEPA por Elas e manifestações da comunidade acadêmica que demandem apuração institucional.',
    destaqueSeguranca: 'Diferencia-se do papel de acolhimento do UEPA por Elas: a Ouvidoria é a instância com competência para receber demandas para abertura de procedimentos.',
  },
  {
    id: 'sos-mulher',
    nome: 'SOS Mulher 190',
    orgao: 'Segurança Pública / CIOP',
    funcaoPrincipal: 'Plataforma web de segurança pública de cadastro sigiloso, integrada ao 190 e ao CIOP, voltada à resposta policial de emergência.',
    fluxoAcesso: 'Acesso via navegador de internet. Concebida para dispensar a instalação de aplicativo nas lojas virtuais que possa ser percebido no aparelho.',
    destaqueSeguranca: 'Possui recurso de despacho silencioso, permitindo o envio de viatura quando a mulher não pode falar ao telefone. A operação web não confere garantia técnica de inexistência de registros de navegação no aparelho.',
  },
  {
    id: 'ciop-190',
    nome: 'Polícia Militar / CIOP (190)',
    orgao: 'Centro Integrado de Operações Policiais',
    telefone: '190',
    funcaoPrincipal: 'Resposta policial de emergência para situações de perigo físico imediato, agressão corporal em andamento ou risco iminente à vida.',
    fluxoAcesso: 'Acionamento por ligação telefônica para o número 190.',
    destaqueSeguranca: 'Canal de prioridade imediata diante de ameaça armada, violência física em andamento ou perigo atual à integridade física.',
  },
];

// ================= BLOCO 4: MEDIDAS PROTETIVAS DE URGÊNCIA =================
export const GUIDE_MEASURES: ProtectiveMeasureInfo[] = [
  {
    id: 'm-conceito',
    titulo: 'O Que São Medidas Protetivas de Urgência?',
    subtitulo: 'Mecanismos legais de proteção previstos na Lei Maria da Penha',
    detalhes: [
      'Previsão legal: Dispositivos de urgência estabelecidos pela Lei nº 11.340/2006 para resguardar a integridade física, psicológica e patrimonial da mulher em situação de violência.',
      'Força vinculante: Têm natureza obrigatória para o agressor. O descumprimento de decisão judicial que defere medida protetiva de urgência configura crime previsto no Art. 24-A da Lei nº 11.340/2006.',
      'Finalidade protetiva: Visam fazer cessar a situação de risco e prevenir novas agressões à mulher ou aos seus dependentes.',
    ],
  },
  {
    id: 'm-tipos',
    titulo: 'Medidas Previstas na Legislação',
    subtitulo: 'Condutas e restrições estabelecidas na Lei nº 11.340/2006 (Art. 22)',
    detalhes: [
      'Afastamento do lar: Determinação de afastamento do agressor do lar comum ou do local de convivência com a vítima.',
      'Proibição de aproximação: Fixação de limite mínimo de distância em relação à mulher, a seus familiares e a testemunhas.',
      'Proibição de contato: Proibição de contato com a ofendida por qualquer meio de comunicação (mensagens, ligações, recados).',
      'Proibição de frequentação: Restrição de frequência a determinados lugares a fim de preservar a integridade da mulher.',
      'Restrição de armas: Suspensão da posse ou restrição do porte de armas, caso o agressor disponha de autorização.',
      'Proteção de bens: Medidas cautelares para proteção de bens e documentos da mulher.',
    ],
  },
  {
    id: 'm-encaminhamento',
    titulo: 'Encaminhamento e Papel da Rede de Apoio',
    subtitulo: 'Competências oficiais e apoio solidário seguro',
    detalhes: [
      'Concessão judicial: As medidas protetivas de urgência são concedidas pelo Poder Judiciário, mediante requerimento apresentado aos órgãos e autoridades competentes.',
      'Papel da rede de apoio: Pessoas de confiança e a rede comunitária apoiam informando sobre os canais existentes e acompanhando a mulher, sem exercer atribuições periciais, investigativas ou judiciais.',
      'Situações de emergência: Em caso de perigo imediato à integridade física ou ameaça em andamento, deve-se acionar prioritariamente a resposta policial de emergência pelo 190 / CIOP ou o despacho silencioso do SOS Mulher 190.',
    ],
  },
];
