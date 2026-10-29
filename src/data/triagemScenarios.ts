// Banco oficial ampliado de 32 cenários do mini-jogo "Triagem" (Selo Encaminhar)
// Organizado em 8 famílias pedagógicas com 4 variantes cada (32 cenários no total)
// - 4 famílias com destino prioritário UEPA por Elas (16 cenários)
// - 4 famílias com destino prioritário SOS Mulher 190 (16 cenários)

export type DestinationId = 'uepa' | 'sos_mulher';

export interface TriagemScenario {
  id: string;
  numero: number;
  relato: string;
  destinoCorreto: DestinationId;
  justificativa: string;
  familiaId: string;
}

export interface DestinationMeta {
  id: DestinationId;
  nome: string;
  subtitulo: string;
  descricaoCurta: string;
}

export const DESTINATIONS_META: Record<DestinationId, DestinationMeta> = {
  uepa: {
    id: 'uepa',
    nome: 'UEPA por Elas',
    subtitulo: 'Acolhimento & Ouvidoria',
    descricaoCurta: 'Escuta, acolhimento e encaminhamento no ambiente universitário.',
  },
  sos_mulher: {
    id: 'sos_mulher',
    nome: 'SOS Mulher 190',
    subtitulo: 'Emergência & Proteção',
    descricaoCurta: 'Atendimento emergencial e proteção imediata à integridade física.',
  },
};

export interface PedagogicalFamily {
  id: string;
  nome: string;
  destino: DestinationId;
  focoPedagogico: string;
}

export const PEDAGOGICAL_FAMILIES: Record<string, PedagogicalFamily> = {
  'f-uepa-condicionamento': {
    id: 'f-uepa-condicionamento',
    nome: 'Condicionamento Acadêmico e Abuso de Poder',
    destino: 'uepa',
    focoPedagogico: 'Abuso de autoridade docente ou de orientação no campus sem situação de risco físico imediato.',
  },
  'f-sos-perseguicao-imediata': {
    id: 'f-sos-perseguicao-imediata',
    nome: 'Perseguição Ativa e Interceptação Física',
    destino: 'sos_mulher',
    focoPedagogico: 'Agressor interceptando ou perseguindo a mulher no espaço físico com aproximação violenta em andamento.',
  },
  'f-uepa-importunacao': {
    id: 'f-uepa-importunacao',
    nome: 'Importunação e Assédio no Campus',
    destino: 'uepa',
    focoPedagogico: 'Condutas invasivas reiteradas no convívio comunitário acadêmico que demandam acolhimento e apuração.',
  },
  'f-sos-invasao-abrigo': {
    id: 'f-sos-invasao-abrigo',
    nome: 'Tentativa de Invasão de Local de Abrigo',
    destino: 'sos_mulher',
    focoPedagogico: 'Agressor forçando ou arrombando portas/janelas de salas, laboratórios ou residência onde a mulher se refugiou.',
  },
  'f-uepa-historico-registro': {
    id: 'f-uepa-historico-registro',
    nome: 'Histórico Pretérito e Formalização na Ouvidoria',
    destino: 'uepa',
    focoPedagogico: 'Ameaças ou perseguições passadas com registros prévios, em que a vítima busca orientação sobre fluxo e sigilo institucional.',
  },
  'f-sos-silencioso-impossibilidade': {
    id: 'f-sos-silencioso-impossibilidade',
    nome: 'Emergência com Impossibilidade de Comunicação por Voz',
    destino: 'sos_mulher',
    focoPedagogico: 'Risco iminente em que a mulher não pode falar ao telefone sem se delatar, exigindo despacho silencioso.',
  },
  'f-uepa-pos-fato-seguro': {
    id: 'f-uepa-pos-fato-seguro',
    nome: 'Pós-Ocorrência com Vítima em Segurança',
    destino: 'uepa',
    focoPedagogico: 'Fato violento já encerrado e vítima em segurança buscando escuta qualificada, orientação e acolhimento contínuo.',
  },
  'f-sos-escalada-urgente': {
    id: 'f-sos-escalada-urgente',
    nome: 'Escalada Súbita para Risco Iminente à Vida',
    destino: 'sos_mulher',
    focoPedagogico: 'Situação que parecia rotineira ou estável e subitamente se converte em ataque violento ou invasão armada.',
  },
};

export const TRIAGEM_SCENARIOS: TriagemScenario[] = [
  // =========================================================================
  // FAMÍLIA 1: Condicionamento Acadêmico e Abuso de Poder (UEPA por Elas)
  // =========================================================================
  {
    id: 'triagem-1',
    numero: 1,
    familiaId: 'f-uepa-condicionamento',
    relato:
      'Uma estudante conta que o orientador condicionou sua bolsa a encontros particulares. Ela procura você para entender como buscar acolhimento e encaminhar o relato na universidade; não há uma emergência acontecendo agora.',
    destinoCorreto: 'uepa',
    justificativa: 'Acolhimento e encaminhamento no ambiente acadêmico.',
  },
  {
    id: 'triagem-9',
    numero: 9,
    familiaId: 'f-uepa-condicionamento',
    relato:
      'Uma aluna de pós-graduação relata que um professor sugeriu aprovação facilitada em disciplina obrigatória caso ela aceitasse jantares a sós. Ela busca orientação para relatar o caso à instituição em segurança.',
    destinoCorreto: 'uepa',
    justificativa: 'Demanda de acolhimento institucional e apuração acadêmica.',
  },
  {
    id: 'triagem-10',
    numero: 10,
    familiaId: 'f-uepa-condicionamento',
    relato:
      'Uma monitora afirma que o docente responsável ameaça cancelar sua carta de recomendação se ela não tolerar toques e elogios invasivos. Ela quer saber como formalizar a queixa sem se prejudicar no curso.',
    destinoCorreto: 'uepa',
    justificativa: 'Abuso de autoridade acadêmica sem situação de perigo físico em andamento.',
  },
  {
    id: 'triagem-11',
    numero: 11,
    familiaId: 'f-uepa-condicionamento',
    relato:
      'Uma estudante relata que um coordenador de projeto condicionou a publicação de seu artigo científico a concessões íntimas. A conversa ocorreu semana passada e ela busca o canal universitário de apoio.',
    destinoCorreto: 'uepa',
    justificativa: 'Acolhimento e encaminhamento de assédio no ambiente universitário.',
  },

  // =========================================================================
  // FAMÍLIA 2: Perseguição Ativa e Interceptação Física (SOS Mulher 190)
  // =========================================================================
  {
    id: 'triagem-2',
    numero: 2,
    familiaId: 'f-sos-perseguicao-imediata',
    relato:
      'Uma estudante procura você depois de receber ameaças do ex-companheiro. Ele acaba de aparecer na saída do campus e tenta alcançá-la enquanto ela pede ajuda.',
    destinoCorreto: 'sos_mulher',
    justificativa: 'A situação exige resposta emergencial, embora aconteça na universidade.',
  },
  {
    id: 'triagem-12',
    numero: 12,
    familiaId: 'f-sos-perseguicao-imediata',
    relato:
      'Ao caminhar até a parada de ônibus da faculdade, uma aluna percebe que o ex-namorado está acelerando uma motocicleta em sua direção na calçada. Ela corre para dentro da guarita pedindo socorro imediato.',
    destinoCorreto: 'sos_mulher',
    justificativa: 'Perseguição violenta com risco iminente de atropelamento e agressão corporal.',
  },
  {
    id: 'triagem-13',
    numero: 13,
    familiaId: 'f-sos-perseguicao-imediata',
    relato:
      'Uma servidora avisa pelo celular que o companheiro armado está do outro lado da rua esperando ela atravessar o portão do campus. Ela está cercada e pede intervenção de proteção urgente.',
    destinoCorreto: 'sos_mulher',
    justificativa: 'Ameaça de agressão com agressor no local exige atuação de segurança pública.',
  },
  {
    id: 'triagem-14',
    numero: 14,
    familiaId: 'f-sos-perseguicao-imediata',
    relato:
      'Uma estudante desce do transporte universitário e nota que o agressor está cercando seus passos a pé, gritando que vai levá-la à força. Ela busca abrigo com os seguranças e pede socorro da polícia.',
    destinoCorreto: 'sos_mulher',
    justificativa: 'Tentativa de abordagem física violenta em flagrante andamento.',
  },

  // =========================================================================
  // FAMÍLIA 3: Importunação e Assédio no Campus (UEPA por Elas)
  // =========================================================================
  {
    id: 'triagem-3',
    numero: 3,
    familiaId: 'f-uepa-importunacao',
    relato:
      'Uma colega relata comentários sexuais insistentes de um servidor. Ela quer ser ouvida e conhecer o caminho institucional para tratar do ocorrido, mas teme ser julgada.',
    destinoCorreto: 'uepa',
    justificativa: 'Escuta e orientação sobre encaminhamento institucional.',
  },
  {
    id: 'triagem-15',
    numero: 15,
    familiaId: 'f-uepa-importunacao',
    relato:
      'Uma estudante procura você para relatar que um colega de turma envia mensagens de teor sexual indesejado e faz gestos obscenos nos corredores durante as aulas. Ela quer ajuda para acionar o protocolo institucional.',
    destinoCorreto: 'uepa',
    justificativa: 'Comportamento indevido no ambiente discente sem risco de agressão física imediata.',
  },
  {
    id: 'triagem-16',
    numero: 16,
    familiaId: 'f-uepa-importunacao',
    relato:
      'Uma funcionária terceirizada relata que um técnico do setor insiste em encostar no seu corpo durante o expediente de trabalho. Ela quer acolhimento e orientação sobre como registrar a queixa no campus.',
    destinoCorreto: 'uepa',
    justificativa: 'Importunação no ambiente laboral universitário demandando acolhimento.',
  },
  {
    id: 'triagem-17',
    numero: 17,
    familiaId: 'f-uepa-importunacao',
    relato:
      'Uma aluna desabafa que um grupo de veteranos compartilha montagens ofensivas sobre ela em grupos de estudantes. Ela quer ser acolhida e entender os passos para representação disciplinar.',
    destinoCorreto: 'uepa',
    justificativa: 'Demanda de apoio psicossocial e apuração de conduta discente na universidade.',
  },

  // =========================================================================
  // FAMÍLIA 4: Tentativa de Invasão de Local de Abrigo (SOS Mulher 190)
  // =========================================================================
  {
    id: 'triagem-4',
    numero: 4,
    familiaId: 'f-sos-invasao-abrigo',
    relato:
      'Uma colega envia uma mensagem da universidade: o companheiro a seguiu até lá e está tentando entrar na sala onde ela se abrigou. Ela pede ajuda imediata.',
    destinoCorreto: 'sos_mulher',
    justificativa: 'Risco presente; o local não determina o canal.',
  },
  {
    id: 'triagem-18',
    numero: 18,
    familiaId: 'f-sos-invasao-abrigo',
    relato:
      'Uma aluna trancou a porta do centro acadêmico e avisa que o ex-parceiro está chutando a fechadura com força para invadir o local. Ela chora pedindo socorro policial urgente.',
    destinoCorreto: 'sos_mulher',
    justificativa: 'Tentativa de arrombamento de local de abrigo com risco iminente à integridade.',
  },
  {
    id: 'triagem-19',
    numero: 19,
    familiaId: 'f-sos-invasao-abrigo',
    relato:
      'Uma servidora se refugiou na copa do departamento e relata que o homem que a ameaçava conseguiu entrar no prédio e está forçando a maçaneta da sala naquele exato momento.',
    destinoCorreto: 'sos_mulher',
    justificativa: 'Agressor forçando acesso direto à vítima em espaço confinado.',
  },
  {
    id: 'triagem-20',
    numero: 20,
    familiaId: 'f-sos-invasao-abrigo',
    relato:
      'Uma estudante avisa que está sozinha no laboratório de informática e o ex-namorado, proibido de se aproximar por medida judicial, quebrou a janela e tenta alcançar a tranca da porta.',
    destinoCorreto: 'sos_mulher',
    justificativa: 'Violação violenta de barreira física com descumprimento de medida protetiva.',
  },

  // =========================================================================
  // FAMÍLIA 5: Histórico Pretérito e Formalização na Ouvidoria (UEPA por Elas)
  // =========================================================================
  {
    id: 'triagem-5',
    numero: 5,
    familiaId: 'f-uepa-historico-registro',
    relato:
      'Uma estudante mostra mensagens antigas de um professor que ameaçava prejudicar suas avaliações caso ela recusasse aproximações pessoais. Agora, ela quer apoio para levar a situação à universidade.',
    destinoCorreto: 'uepa',
    justificativa: 'Demanda atual de acolhimento e encaminhamento acadêmico.',
  },
  {
    id: 'triagem-21',
    numero: 21,
    familiaId: 'f-uepa-historico-registro',
    relato:
      'Uma aluna traz prints de conversas do mês anterior comprovando que um pesquisador do laboratório boicotou seus experimentos após ela recusar um relacionamento. Ela busca orientação para abrir processo interno.',
    destinoCorreto: 'uepa',
    justificativa: 'Relato de fatos pretéritos com demanda de encaminhamento à Ouvidoria.',
  },
  {
    id: 'triagem-22',
    numero: 22,
    familiaId: 'f-uepa-historico-registro',
    relato:
      'Uma estudante reuniu áudios e e-mails de ameaças acadêmicas sofridas durante o semestre passado e quer saber como funciona o fluxo de denúncia com garantia de sigilo na instituição.',
    destinoCorreto: 'uepa',
    justificativa: 'Orientação institucional sobre procedimentos e sigilo perante registros passados.',
  },
  {
    id: 'triagem-23',
    numero: 23,
    familiaId: 'f-uepa-historico-registro',
    relato:
      'Uma discente relata perseguição sistemática em avaliações acadêmicas ocorrida no início do ano letivo por parte de um docente e solicita acompanhamento para formalizar a representação.',
    destinoCorreto: 'uepa',
    justificativa: 'Demanda de suporte institucional e formalização de queixa na universidade.',
  },

  // =========================================================================
  // FAMÍLIA 6: Emergência com Impossibilidade de Voz (SOS Mulher 190)
  // =========================================================================
  {
    id: 'triagem-6',
    numero: 6,
    familiaId: 'f-sos-silencioso-impossibilidade',
    relato:
      'Uma colega de trabalho escreve que o companheiro está ameaçando agredi-la naquele momento. Ela consegue enviar mensagens, mas diz que não pode falar ao telefone sem ser percebida.',
    destinoCorreto: 'sos_mulher',
    justificativa: 'Emergência atual e impossibilidade de falar, conforme o contexto documentado do programa.',
  },
  {
    id: 'triagem-24',
    numero: 24,
    familiaId: 'f-sos-silencioso-impossibilidade',
    relato:
      'Uma mulher envia uma mensagem de texto rápida informando que o parceiro trancou as portas da residência e está com uma faca na sala, vigiando qualquer barulho; ela não pode emitir som algum.',
    destinoCorreto: 'sos_mulher',
    justificativa: 'Emergência crítica com impossibilidade de contato telefônico por voz.',
  },
  {
    id: 'triagem-25',
    numero: 25,
    familiaId: 'f-sos-silencioso-impossibilidade',
    relato:
      'Uma jovem envia localização por mensagem dizendo que o homem está no cômodo ao lado gritando ameaças de morte e quebrando móveis; falar ao celular denunciaria que ela está acordada.',
    destinoCorreto: 'sos_mulher',
    justificativa: 'Cenário típico para acionamento de emergência com despacho silencioso.',
  },
  {
    id: 'triagem-26',
    numero: 26,
    familiaId: 'f-sos-silencioso-impossibilidade',
    relato:
      'Uma aluna manda texto curto dizendo que foi trancada no carro pelo ex-companheiro após ele puxar seu cabelo; ela consegue digitar discretamente na penumbra, mas não pode falar.',
    destinoCorreto: 'sos_mulher',
    justificativa: 'Privação violenta de liberdade com necessidade de intervenção policial imediata.',
  },

  // =========================================================================
  // FAMÍLIA 7: Pós-Ocorrência com Vítima em Segurança (UEPA por Elas)
  // =========================================================================
  {
    id: 'triagem-7',
    numero: 7,
    familiaId: 'f-uepa-pos-fato-seguro',
    relato:
      'Uma estudante já saiu do laboratório após uma situação de assédio. Em conversa reservada, pede acompanhamento para buscar acolhimento e entender o encaminhamento à Ouvidoria.',
    destinoCorreto: 'uepa',
    justificativa: 'Necessidade explicitamente ligada à rede acadêmica.',
  },
  {
    id: 'triagem-27',
    numero: 27,
    familiaId: 'f-uepa-pos-fato-seguro',
    relato:
      'No dia seguinte a um episódio de assédio em uma festa universitária, a estudante chega à biblioteca abalada e pede ajuda para ser ouvida e entender quais apoios a universidade oferece.',
    destinoCorreto: 'uepa',
    justificativa: 'Situação pós-evento em que a vítima segura busca escuta qualificada e apoio.',
  },
  {
    id: 'triagem-28',
    numero: 28,
    familiaId: 'f-uepa-pos-fato-seguro',
    relato:
      'Uma servidora já em segurança na sala da diretoria conta sobre um constrangimento sofrido ontem no estacionamento do campus e solicita apoio psicossocial institucional.',
    destinoCorreto: 'uepa',
    justificativa: 'Demanda de suporte psicossocial e acolhimento após o encerramento do fato.',
  },
  {
    id: 'triagem-29',
    numero: 29,
    familiaId: 'f-uepa-pos-fato-seguro',
    relato:
      'Uma aluna desabafa na sala de estudos que terminou um relacionamento abusivo há semanas e precisa de acolhimento para lidar com a ansiedade gerada durante as aulas presenciais.',
    destinoCorreto: 'uepa',
    justificativa: 'Acolhimento contínuo e orientação de rede de apoio no espaço universitário.',
  },

  // =========================================================================
  // FAMÍLIA 8: Escalada Súbita para Risco Iminente à Vida (SOS Mulher 190)
  // =========================================================================
  {
    id: 'triagem-8',
    numero: 8,
    familiaId: 'f-sos-escalada-urgente',
    relato:
      'Uma estudante conta que vinha sofrendo ameaças há semanas. Durante a conversa, avisa que o agressor chegou e está tentando forçar a entrada da casa; ela pede socorro.',
    destinoCorreto: 'sos_mulher',
    justificativa: 'O relato muda de histórico de ameaças para emergência em curso.',
  },
  {
    id: 'triagem-30',
    numero: 30,
    familiaId: 'f-sos-escalada-urgente',
    relato:
      'Uma colega conversava calmamente com você pelo celular quando subitamente começa a gritar que o ex-parceiro pulou o muro com um objeto na mão e está batendo na janela pedindo socorro.',
    destinoCorreto: 'sos_mulher',
    justificativa: 'Conversão súbita de relato de rotina em emergência policial de alto risco.',
  },
  {
    id: 'triagem-31',
    numero: 31,
    familiaId: 'f-sos-escalada-urgente',
    relato:
      'Enquanto relatava episódios de chantagem pelo chat, a aluna envia áudio em pânico dizendo que o agressor apareceu na porta da república empunhando pedras e ameaçando matá-la.',
    destinoCorreto: 'sos_mulher',
    justificativa: 'Escalada violenta em curso com ameaça explícita de morte.',
  },
  {
    id: 'triagem-32',
    numero: 32,
    familiaId: 'f-sos-escalada-urgente',
    relato:
      'Uma funcionária relatava discussões conjugais passadas, mas interrompe a fala em choque dizendo que o companheiro acaba de chegar ao local embriagado e desferiu um tapa no seu rosto.',
    destinoCorreto: 'sos_mulher',
    justificativa: 'Agressão física consumada e em andamento que exige proteção policial imediata.',
  },
];
