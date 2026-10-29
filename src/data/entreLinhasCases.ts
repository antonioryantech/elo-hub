// Banco oficial de casos do jogo "Entre Linhas" (Selo Acolher)
// Textos concisos, diretos e sem excesso de palavras, preservando profundidade emocional e pedagógica

export type ResponseQuality = 'ideal' | 'partial' | 'inadequate';

export interface DialogueOption {
  id: string;
  texto: string;
  qualidade: ResponseQuality;
  deltaConfianca: number;
  notaExplicativa: string;
}

export interface TextSegment {
  id: string;
  texto: string;
  isSignal: boolean;
}

export interface DialogueTurn {
  id: string;
  falaPersonagem: string;
  trechoDestaque: string; // Parte destacada para o Caderno de Escuta
  insightCaderno: string; // O que está 'entre as linhas'
  categoriaSinal: 'Coerção Hierárquica' | 'Culpa Induzida' | 'Demanda de Sigilo' | 'Controle Patrimonial' | 'Risco de Escalada' | 'Segurança Imediata';
  segmentos: TextSegment[];
  opcoes: DialogueOption[];
}

export interface CaseScenario {
  id: 'campus' | 'domestica';
  numero: 1 | 2;
  personagem: string;
  papel: string;
  contextoCurto: string;
  impactoFase: string;
  turnos: DialogueTurn[];
}

export const ENTRE_LINHAS_CASES: CaseScenario[] = [
  // ================= CASO 1: ASSÉDIO NO CAMPUS (CAMILA) =================
  {
    id: 'campus',
    numero: 1,
    personagem: 'Camila',
    papel: 'Estudante da graduação',
    contextoCurto: 'Camila pede para conversar em particular no corredor do bloco acadêmico.',
    impactoFase: 'Você irá vivenciar um relato sobre assédio no campus. Consegue acolher sem julgar?',
    turnos: [
      {
        id: 'c1-t1',
        falaPersonagem: 'O orientador do projeto disse que se eu não for ao laboratório sozinha com ele após as 18h, cancelará minha bolsa. Ele afirmou que dedicação exige concessões.',
        trechoDestaque: 'se eu não for ao laboratório sozinha com ele... cancelará minha bolsa',
        insightCaderno: 'Ameaça de suspensão de bolsa é coerção e violência patrimonial no meio acadêmico.',
        categoriaSinal: 'Coerção Hierárquica',
        segmentos: [
          {
            id: 'c1-t1-s1',
            texto: 'O orientador do projeto disse que ',
            isSignal: false,
          },
          {
            id: 'c1-t1-s2',
            texto: 'se eu não for ao laboratório sozinha com ele após as 18h, cancelará minha bolsa. ',
            isSignal: true,
          },
          {
            id: 'c1-t1-s3',
            texto: 'Ele afirmou que dedicação exige concessões.',
            isSignal: false,
          },
        ],
        opcoes: [
          {
            id: 'c1-t1-a',
            texto: 'Isso é muito grave, Camila. Você deveria buscar logo uma orientação institucional na universidade para relatar essa ameaça antes que ele tome qualquer atitude contra sua bolsa.',
            qualidade: 'partial',
            deltaConfianca: 2,
            notaExplicativa: 'Demonstra apoio e indignação sincera, mas antecipa uma recomendação de providência institucional sem perguntar como Camila se sente ou o que ela considera seguro.',
          },
          {
            id: 'c1-t1-b',
            texto: 'Sinto muito que você esteja passando por isso, Camila. Condicionar sua bolsa a encontros a sós não é dedicação, é abuso de poder. Estou ao seu lado para pensarmos juntas no que fazer.',
            qualidade: 'ideal',
            deltaConfianca: 15,
            notaExplicativa: 'Valida o relato de imediato, nomeia a coerção hierárquica sem rodeios e se coloca como rede de apoio sem retirar a agência da estudante.',
          },
          {
            id: 'c1-t1-c',
            texto: 'Orientações de pesquisa às vezes exigem horários fora do comum para cumprir prazos. Tem certeza de que ele não estava apenas cobrando dedicação às atividades do laboratório?',
            qualidade: 'inadequate',
            deltaConfianca: -15,
            notaExplicativa: 'Relativiza a coerção sofrida e normaliza o abuso como exigência de rotina, induzindo a estudante ao isolamento e ao silêncio.',
          },
        ],
      },
      {
        id: 'c1-t2',
        falaPersonagem: 'Passei o fim de semana achando que a culpa era minha. Talvez eu tenha sido simpática demais na última reunião e dei a entender algo errado.',
        trechoDestaque: 'achando que a culpa era minha... talvez eu tenha sido simpática demais',
        insightCaderno: 'Sentimento de culpa induzido: a vítima assume a responsabilidade pelo abuso do agressor.',
        categoriaSinal: 'Culpa Induzida',
        segmentos: [
          {
            id: 'c1-t2-s1',
            texto: 'Passei o fim de semana ',
            isSignal: false,
          },
          {
            id: 'c1-t2-s2',
            texto: 'achando que a culpa era minha. ',
            isSignal: true,
          },
          {
            id: 'c1-t2-s3',
            texto: 'Talvez eu tenha sido simpática demais na última reunião ',
            isSignal: true,
          },
          {
            id: 'c1-t2-s4',
            texto: 'e dei a entender algo errado.',
            isSignal: false,
          },
        ],
        opcoes: [
          {
            id: 'c1-t2-a',
            texto: 'Tire esse peso de você, Camila. Tratar as pessoas com educação e simpatia nunca é justificativa para alguém abusar da posição que ocupa. A responsabilidade por essa conduta é inteiramente dele.',
            qualidade: 'ideal',
            deltaConfianca: 16,
            notaExplicativa: 'Afasta com firmeza e sensibilidade a autoculpabilização, pontuando que a responsabilidade ética e institucional recai unicamente sobre quem comete o abuso.',
          },
          {
            id: 'c1-t2-b',
            texto: 'Em reuniões acadêmicas é prudente manter uma postura estritamente distante. O que você conversava com ele para achar que deu margem a esse tipo de comportamento?',
            qualidade: 'inadequate',
            deltaConfianca: -16,
            notaExplicativa: 'Investiga a conduta da vítima e insinua que sua simpatia justificou o assédio, aprofundando o sofrimento e a responsabilização indevida.',
          },
          {
            id: 'c1-t2-c',
            texto: 'Tente não pensar nisso agora, Camila. No ambiente de trabalho às vezes as pessoas interpretam intenções de forma truncada e geram mal-entendidos sem necessidade.',
            qualidade: 'partial',
            deltaConfianca: 0,
            notaExplicativa: 'Tenta tranquilizar a colega, mas reduz o assédio a mero desencontro comunicativo, sem desconstruir com clareza o sentimento de culpa.',
          },
        ],
      },
      {
        id: 'c1-t3',
        falaPersonagem: 'Não quero fofoca na turma nem trancar o curso. Só quero continuar minha pesquisa sem medo. O que posso fazer agora?',
        trechoDestaque: 'não quero fofoca... só quero continuar minha pesquisa sem medo',
        insightCaderno: 'Necessidade de acolhimento institucional discreto e orientação sobre caminhos institucionais possíveis para a continuidade dos estudos.',
        categoriaSinal: 'Demanda de Sigilo',
        segmentos: [
          {
            id: 'c1-t3-s1',
            texto: 'Não quero fofoca na turma ',
            isSignal: true,
          },
          {
            id: 'c1-t3-s2',
            texto: 'nem trancar o curso. ',
            isSignal: false,
          },
          {
            id: 'c1-t3-s3',
            texto: 'Só quero continuar minha pesquisa sem medo. ',
            isSignal: true,
          },
          {
            id: 'c1-t3-s4',
            texto: 'O que posso fazer agora?',
            isSignal: false,
          },
        ],
        opcoes: [
          {
            id: 'c1-t3-a',
            texto: 'Não podemos deixar esse episódio impune. Vamos reunir nossos colegas de sala e expor a conduta dele nas redes sociais para pressionar a direção do centro acadêmico.',
            qualidade: 'inadequate',
            deltaConfianca: -18,
            notaExplicativa: 'Viola diretamente a solicitação de discrição, expõe Camila publicamente e eleva seus riscos acadêmicos e emocionais.',
          },
          {
            id: 'c1-t3-b',
            texto: 'Podemos registrar formalmente o relato na Ouvidoria Geral da universidade para abrir um processo de apuração sobre a conduta dele no laboratório.',
            qualidade: 'partial',
            deltaConfianca: 2,
            notaExplicativa: 'Aponta um canal institucional legítimo de apuração, mas antecipa uma formalização antes de acolher o medo de exposição e sem dialogar sobre o momento de Camila.',
          },
          {
            id: 'c1-t3-c',
            texto: 'Compreendo sua preocupação com a discrição. O UEPA por Elas oferece acolhimento humano e escuta qualificada para orientar sobre seus direitos e caminhos institucionais possíveis. Se quiser, posso acompanhar você até lá.',
            qualidade: 'ideal',
            deltaConfianca: 16,
            notaExplicativa: 'Respeita a demanda de discrição, apresenta o serviço universitário de escuta sem promessas irreais e oferece acompanhamento respeitoso.',
          },
        ],
      },
    ],
  },

  // ================= CASO 2: SITUAÇÃO DOMÉSTICA (MARIANA) =================
  {
    id: 'domestica',
    numero: 2,
    personagem: 'Mariana',
    papel: 'Colega de trabalho',
    contextoCurto: 'Mariana pede discrição total e desabafa em voz baixa durante o intervalo.',
    impactoFase: 'Mariana relata sinais de controle e isolamento em casa. Pratique a escuta ativa.',
    turnos: [
      {
        id: 'c2-t1',
        falaPersonagem: 'Ele pegou meu cartão de salário alegando que cuido mal das contas. Se demoro 10 minutos para chegar, liga dezenas de vezes e exige ver minhas mensagens.',
        trechoDestaque: 'pegou meu cartão de salário... exige ver minhas mensagens',
        insightCaderno: 'Controle de recursos financeiros e vigilância digital são formas de violência patrimonial e psicológica.',
        categoriaSinal: 'Controle Patrimonial',
        segmentos: [
          {
            id: 'c2-t1-s1',
            texto: 'Ele pegou meu cartão de salário ',
            isSignal: true,
          },
          {
            id: 'c2-t1-s2',
            texto: 'alegando que cuido mal das contas. ',
            isSignal: false,
          },
          {
            id: 'c2-t1-s3',
            texto: 'Se demoro 10 minutos para chegar, liga dezenas de vezes ',
            isSignal: false,
          },
          {
            id: 'c2-t1-s4',
            texto: 'e exige ver minhas mensagens.',
            isSignal: true,
          },
        ],
        opcoes: [
          {
            id: 'c2-t1-a',
            texto: 'Reter o seu salário não é correto, Mariana. Você poderia propor que cada um cuide do próprio dinheiro e definir uma divisão fixa para as despesas comuns da casa.',
            qualidade: 'partial',
            deltaConfianca: 0,
            notaExplicativa: 'Reconhece a inadequação da retenção financeira e tenta organizar o orçamento, mas não considera a vigilância das mensagens nem a segurança de Mariana no cotidiano.',
          },
          {
            id: 'c2-t1-b',
            texto: 'Mariana, reter seu dinheiro e inspecionar suas mensagens são formas reais de controle abusivo, não de cuidado. Você tem direito à sua privacidade. Que apoio seria seguro para você neste momento?',
            qualidade: 'ideal',
            deltaConfianca: 15,
            notaExplicativa: 'Nomeia as violações com sobriedade, valida o direito à autonomia e pergunta qual forma de apoio é segura e viável para ela.',
          },
          {
            id: 'c2-t1-c',
            texto: 'Talvez ele esteja tenso com as despesas domésticas e queira evitar dívidas. Se você prestar contas das compras e responder logo às mensagens, ele tende a se acalmar.',
            qualidade: 'inadequate',
            deltaConfianca: -14,
            notaExplicativa: 'Justifica a retenção salarial e a vigilância constante como preocupação financeira, induzindo a mulher à submissão.',
          },
        ],
      },
      {
        id: 'c2-t2',
        falaPersonagem: 'Ontem ele socou a parede ao lado da minha cabeça e quebrou objetos. Depois chorou, pediu desculpas e disse que eu o tiro do sério.',
        trechoDestaque: 'socou a parede ao lado da minha cabeça... disse que eu o tiro do sério',
        insightCaderno: 'Agressão física indireta e intimidação são sinais críticos de escalada para violência física direta.',
        categoriaSinal: 'Risco de Escalada',
        segmentos: [
          {
            id: 'c2-t2-s1',
            texto: 'Ontem ele socou a parede ao lado da minha cabeça ',
            isSignal: true,
          },
          {
            id: 'c2-t2-s2',
            texto: 'e quebrou objetos. ',
            isSignal: false,
          },
          {
            id: 'c2-t2-s3',
            texto: 'Depois chorou, pediu desculpas ',
            isSignal: false,
          },
          {
            id: 'c2-t2-s4',
            texto: 'e disse que eu o tiro do sério.',
            isSignal: true,
          },
        ],
        opcoes: [
          {
            id: 'c2-t2-a',
            texto: 'Quebrar objetos é assustador, mas o fato de ele ter pedido desculpas mostra que percebeu o excesso. É um alívio que ele tenha reconhecido o erro depois daquela explosão.',
            qualidade: 'partial',
            deltaConfianca: -2,
            notaExplicativa: 'Reconhece a gravidade do susto, mas interpreta o pedido de desculpas como sinal suficiente de que o parceiro percebeu o excesso, deixando em segundo plano o perigo de escalada física.',
          },
          {
            id: 'c2-t2-b',
            texto: 'Quando os ânimos esquentam, o melhor é manter o silêncio. Tente não retrucar nem tocar em assuntos difíceis quando perceber que ele está voltando estressado.',
            qualidade: 'inadequate',
            deltaConfianca: -16,
            notaExplicativa: 'Atribui à conduta da mulher a responsabilidade pela violência do parceiro, legitimando a alegação abusiva de que ela “o tira do sério”.',
          },
          {
            id: 'c2-t2-c',
            texto: 'Socar a parede ao lado da sua cabeça e quebrar coisas são sinais claros de perigo e de escalada da violência. Nada do que você faz justifica agressão. Sua segurança precisa vir em primeiro lugar.',
            qualidade: 'ideal',
            deltaConfianca: 16,
            notaExplicativa: 'Alerta com firmeza sobre o risco de violência física direta, desfaz a justificativa manipuladora e prioriza a integridade corporal da mulher.',
          },
        ],
      },
      {
        id: 'c2-t3',
        falaPersonagem: 'Tenho medo de voltar para casa, mas não posso perder meus documentos. O que posso fazer sem que ele descubra?',
        trechoDestaque: 'medo de voltar para casa... o que posso fazer sem que ele descubra',
        insightCaderno: 'Urgência de segurança discreta: uso de plataforma web sem aplicativo instalado e possibilidade de despacho silencioso.',
        categoriaSinal: 'Segurança Imediata',
        segmentos: [
          {
            id: 'c2-t3-s1',
            texto: 'Tenho medo de voltar para casa, ',
            isSignal: true,
          },
          {
            id: 'c2-t3-s2',
            texto: 'mas não posso perder meus documentos. ',
            isSignal: false,
          },
          {
            id: 'c2-t3-s3',
            texto: 'O que posso fazer sem que ele descubra?',
            isSignal: true,
          },
        ],
        opcoes: [
          {
            id: 'c2-t3-a',
            texto: 'Sua segurança física é a prioridade. Se houver risco em voltar, podemos organizar um local seguro para você. Em caso de emergência, o SOS Mulher 190 opera como plataforma web integrada ao 190 e ao CIOP, com possibilidade de despacho silencioso quando você não puder falar.',
            qualidade: 'ideal',
            deltaConfianca: 18,
            notaExplicativa: 'Subordina a questão material à proteção da integridade física, acolhe o receio de voltar e apresenta os recursos documentados do SOS Mulher 190 com exatidão factual.',
          },
          {
            id: 'c2-t3-b',
            texto: 'Volte para casa agora, recolha tudo o que é seu na frente dele e avise com firmeza que não aceita mais ameaças e que procurará a polícia imediatamente.',
            qualidade: 'inadequate',
            deltaConfianca: -18,
            notaExplicativa: 'Induz um confronto no domicílio durante a ruptura da relação, gerando perigo imediato à integridade da mulher sem qualquer proteção.',
          },
          {
            id: 'c2-t3-c',
            texto: 'Perder seus documentos traria prejuízos enormes para a sua vida, Mariana. Precisamos focar primeiro em resolver como proteger esses papéis para que você não fique desamparada.',
            qualidade: 'partial',
            deltaConfianca: 2,
            notaExplicativa: 'Reconhece a importância da documentação para a vida prática, mas comete o erro de priorizar a guarda de papéis antes de garantir a segurança física e o acolhimento emergencial da mulher.',
          },
        ],
      },
    ],
  },
];
