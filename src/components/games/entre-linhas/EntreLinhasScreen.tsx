import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  ENTRE_LINHAS_CASES,
  CaseScenario,
  DialogueTurn,
  DialogueOption,
  TextSegment,
} from '../../../data/entreLinhasCases';
import {
  generateShuffledCasesOptions,
  TurnOptionsMap,
} from '../../../data/entreLinhasSession';
import { Button3D } from '../../ui/Button3D';
import { TrustMeter } from './TrustMeter';
import { ListeningNotebook, ListeningNote } from './ListeningNotebook';
import { SignalDetectIcon, SignalRecordedIcon } from './EntreLinhasIcons';
import {
  ArrowRight,
  Star,
  User,
} from 'lucide-react';
import { getBadgeImageForStars } from '../../../data/badgeImages';
import { CelebrationEffect } from '../../ui/CelebrationEffect';

export interface EntreLinhasScreenProps {
  currentStars: number;
  onBack: () => void;
  onGameStateChange?: (inProgress: boolean) => void;
  onComplete: (stars: number, accuracyPct: number) => void;
}

export const EntreLinhasScreen: React.FC<EntreLinhasScreenProps> = ({
  currentStars,
  onBack,
  onGameStateChange,
  onComplete,
}) => {
  // Estado de fluxo geral
  const [showingIntro, setShowingIntro] = useState<boolean>(true);
  const [currentCaseIndex, setCurrentCaseIndex] = useState<number>(0);
  const [currentTurnIndex, setCurrentTurnIndex] = useState<number>(0);
  const [showingCaseTransition, setShowingCaseTransition] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  // Referência imutável às estrelas pré-partida para avaliar nova conquista (isNewBadge)
  // mesmo após a persistência imediata atualizar as estrelas no store central
  const initialStarsRef = useRef<number>(currentStars);

  // Trava de ciclo de vida para garantir exatamente um registro por partida concluída
  const hasRecordedCompletionRef = useRef<boolean>(false);

  // Mapa de alternativas embaralhadas por partida (indexado por turn.id)
  const [turnOptionsMap, setTurnOptionsMap] = useState<TurnOptionsMap>({});

  // Histórico de respostas do jogador por turno no caso ativo: turnIndex -> DialogueOption
  const [answeredOptions, setAnsweredOptions] = useState<Record<number, DialogueOption>>({});

  // Estado da mecânica de confiança e desempenho
  const [confidence, setConfidence] = useState<number>(50);
  const [lastDelta, setLastDelta] = useState<number | null>(null);
  const [totalChoices, setTotalChoices] = useState<number>(0);
  const [idealChoices, setIdealChoices] = useState<number>(0);
  const [belowIdealChoices, setBelowIdealChoices] = useState<number>(0);

  // Estado do Caderno de Escuta (anotações ativamente descobertas)
  const [notebookNotes, setNotebookNotes] = useState<ListeningNote[]>([]);
  const [isNotebookOpen, setIsNotebookOpen] = useState<boolean>(false);

  // Estado do modo de identificação ativa de trechos
  const [identifyingTurnId, setIdentifyingTurnId] = useState<string | null>(null);
  const [segmentFeedback, setSegmentFeedback] = useState<Record<string, { type: 'success' | 'retry'; message: string }>>({});

  const activeCase: CaseScenario = ENTRE_LINHAS_CASES[currentCaseIndex];

  // Iniciar jogo e gerar a seleção embaralhada das alternativas para a partida
  const handleStartGame = () => {
    setTurnOptionsMap(generateShuffledCasesOptions(ENTRE_LINHAS_CASES));
    setShowingIntro(false);
    initialStarsRef.current = currentStars;
    hasRecordedCompletionRef.current = false;
  };

  // Selecionar uma opção de resposta (ação da conversa)
  const handleSelectOption = (opcao: DialogueOption) => {
    if (answeredOptions[currentTurnIndex]) return;

    // Registra resposta no histórico do caso atual
    setAnsweredOptions((prev) => ({
      ...prev,
      [currentTurnIndex]: opcao,
    }));

    setTotalChoices((prev) => prev + 1);

    if (opcao.qualidade === 'ideal') {
      setIdealChoices((prev) => prev + 1);
    } else {
      setBelowIdealChoices((prev) => prev + 1);
    }

    // Atualiza medidor de confiança
    const newConfidence = Math.max(0, Math.min(100, confidence + opcao.deltaConfianca));
    setConfidence(newConfidence);
    setLastDelta(opcao.deltaConfianca);

    // A resposta NÃO registra automaticamente no caderno de escuta.
    // O registro depende estritamente da identificação ativa do sinal pelo jogador.
  };

  // Avançar para próximo turno ou transição
  const handleNextTurn = () => {
    setLastDelta(null);

    // Se ainda há turnos no caso atual
    if (currentTurnIndex < activeCase.turnos.length - 1) {
      setCurrentTurnIndex((prev) => prev + 1);
      return;
    }

    // Caso 1 concluído -> Abrir transição para o Caso 2
    if (currentCaseIndex === 0) {
      setShowingCaseTransition(true);
      return;
    }

    // Caso 2 concluído -> Fim de jogo e conclusão
    setIsFinished(true);
  };

  // Iniciar Caso 2 a partir da tela de transição
  const handleStartCase2 = () => {
    setShowingCaseTransition(false);
    setCurrentCaseIndex(1);
    setCurrentTurnIndex(0);
    setAnsweredOptions({});
    setIdentifyingTurnId(null);
    setLastDelta(null);
    // notebookNotes é preservado acumulando sinais do Caso 1
  };

  // Manipulador de clique em um segmento de texto para identificar sinal
  const handleSelectSegment = (turn: DialogueTurn, segment: TextSegment) => {
    if (segment.isSignal) {
      // Sinal correto encontrado!
      const noteAlreadyExists = notebookNotes.some((n) => n.turnId === turn.id);

      if (!noteAlreadyExists) {
        const newNote: ListeningNote = {
          turnId: turn.id,
          caseNumero: activeCase.numero,
          personagem: activeCase.personagem,
          categoria: turn.categoriaSinal,
          trecho: turn.trechoDestaque,
          insight: turn.insightCaderno,
        };
        setNotebookNotes((prev) => [...prev, newNote]);
      }

      setSegmentFeedback((prev) => ({
        ...prev,
        [turn.id]: {
          type: 'success',
          message: `Sinal registrado: ${turn.categoriaSinal}`,
        },
      }));
    } else {
      // Segmento sem sinal relevante: sem punição de confiança/estrelas
      setSegmentFeedback((prev) => ({
        ...prev,
        [turn.id]: {
          type: 'retry',
          message: 'Tente outro trecho da mensagem.',
        },
      }));
    }
  };

  // Cálculo de estrelas (Regra pedagógica pela qualidade das escolhas)
  // - 3 estrelas: nenhuma escolha abaixo do ideal (6 escolhas 'ideal')
  // - 2 estrelas: exatamente uma escolha abaixo do ideal (5 'ideal' e 1 abaixo do ideal)
  // - 1 estrela: duas ou mais escolhas abaixo do ideal
  const calculateResultStars = () => {
    if (belowIdealChoices === 0 && totalChoices > 0) return 3;
    if (belowIdealChoices === 1) return 2;
    return 1;
  };

  // Consolidação única do resultado final da partida
  const matchResult = useMemo(() => {
    if (!isFinished) return null;
    const starsEarned = calculateResultStars();
    const accuracyPct = totalChoices > 0 ? Math.round((idealChoices / totalChoices) * 100) : 0;
    return { starsEarned, accuracyPct };
  }, [isFinished, belowIdealChoices, totalChoices, idealChoices]);

  useEffect(() => {
    const isGameplayActive = !showingIntro && !showingCaseTransition && !isFinished;
    onGameStateChange?.(isGameplayActive);
  }, [showingIntro, showingCaseTransition, isFinished, onGameStateChange]);

  // Registra e persiste a conclusão imediatamente ao atingir a tela final,
  // sem depender do clique no botão de saída e protegido contra re-renderizações ou StrictMode
  useEffect(() => {
    if (isFinished && matchResult && !hasRecordedCompletionRef.current) {
      hasRecordedCompletionRef.current = true;
      onComplete(matchResult.starsEarned, matchResult.accuracyPct);
    }
  }, [isFinished, matchResult, onComplete]);

  // ================= 1. ENTRADA DO JOGO E CONTEXTO DO CASO 1 =================
  if (showingIntro) {
    return (
      <div className="w-full min-h-[70vh] flex flex-col justify-center items-center px-4 py-8 md:py-12 select-none animate-in fade-in duration-200">
        <div className="w-full max-w-[544px] p-5 md:p-8 rounded-3xl bg-[#1F2937] border border-[#374151] flex flex-col text-left">
          {/* Título */}
          <h1 className="text-[26px] md:text-[28px] leading-[1.2] font-bold text-[#F9FAFB]">
            Entre Linhas
          </h1>

          {/* Orientação breve */}
          <p className="text-[14px] leading-[20px] text-[#9CA3AF] mt-1.5 mb-6">
            Escolha como responder e identifique sinais nas mensagens.
          </p>

          {/* Identificação */}
          <span className="text-[12px] leading-[16px] font-bold text-[#CE82FF] block">
            Caso 1 · Camila
          </span>

          {/* Contexto */}
          <p className="text-[15px] md:text-[16px] leading-[24px] text-[#F9FAFB] font-normal mt-2 mb-8">
            Camila é estudante de graduação e pede para conversar em particular no corredor do bloco acadêmico. Ela quer falar sobre uma situação envolvendo o orientador de seu projeto. Você participa dessa conversa como parte da rede de apoio.
          </p>

          {/* Botão com pulso gamificado e microinteração */}
          <Button3D
            variant="entreLinhas"
            size="lg"
            fullWidth
            pulse={true}
            onClick={handleStartGame}
            className="flex items-center justify-center gap-2 group"
          >
            <span>Iniciar conversa</span>
            <ArrowRight size={18} strokeWidth={2.5} className="transition-transform duration-150 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0" />
          </Button3D>
        </div>
      </div>
    );
  }

  // ================= 2. TRANSIÇÃO PARA O CASO 2 =================
  if (showingCaseTransition) {
    return (
      <div className="w-full min-h-[70vh] flex flex-col justify-center items-center px-4 py-8 md:py-12 select-none animate-in fade-in duration-200">
        <div className="w-full max-w-[544px] p-5 md:p-8 rounded-3xl bg-[#1F2937] border border-[#374151] flex flex-col text-left">
          {/* Título */}
          <h1 className="text-[26px] md:text-[28px] leading-[1.2] font-bold text-[#F9FAFB]">
            Caso 2 · Mariana
          </h1>

          {/* Contexto */}
          <p className="text-[15px] md:text-[16px] leading-[24px] text-[#F9FAFB] font-normal mt-3 mb-8">
            Mariana é sua colega de trabalho e pede discrição para conversar durante o intervalo. Em voz baixa, ela começa a contar situações que vive em casa. Você participa dessa conversa como parte da rede de apoio.
          </p>

          {/* Botão */}
          <Button3D
            variant="entreLinhas"
            size="lg"
            fullWidth
            pulse={true}
            onClick={handleStartCase2}
            className="flex items-center justify-center gap-2 group"
          >
            <span>Iniciar caso 2</span>
            <ArrowRight size={18} strokeWidth={2.5} className="transition-transform duration-150 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0" />
          </Button3D>
        </div>
      </div>
    );
  }

  // ================= 3. CONCLUSÃO DOS DIÁLOGOS =================
  if (isFinished && matchResult) {
    const { starsEarned, accuracyPct } = matchResult;
    const badgeImage = getBadgeImageForStars('acolher', starsEarned);
    // Preserva a comparação contra as estrelas que o jogador tinha ANTES desta partida
    const isNewBadge = starsEarned > initialStarsRef.current;

    const getTierTitle = () => {
      if (starsEarned === 3) return 'Patamar Ouro';
      if (starsEarned === 2) return 'Patamar Prata';
      return 'Patamar Bronze';
    };

    return (
      <div className="w-full min-h-[70vh] flex-1 my-auto flex flex-col justify-center items-center px-4 py-6 md:py-10 select-none animate-in fade-in duration-300">
        <div className="w-full max-w-[544px] p-5 md:p-7 rounded-3xl bg-[#1F2937] border border-[#374151] flex flex-col items-center text-center relative overflow-hidden">
          {/* Efeito elegante de celebração com partículas e cintilações */}
          <CelebrationEffect gameVariant="entre-linhas" />

          {/* Arte oficial do selo conquistado na partida com aura e animação festiva */}
          <div className="relative mt-2">
            <div className="absolute -inset-3 rounded-full bg-[#CE82FF]/20 blur-xl animate-celebration-glow pointer-events-none" />
            <div
              className="relative w-[80px] h-[80px] md:w-[96px] md:h-[96px] flex items-center justify-center shrink-0 select-none animate-celebration-badge motion-reduce:animate-none"
            >
              {badgeImage && (
                <img
                  src={badgeImage}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="w-full h-full object-contain pointer-events-none drop-shadow-[0_4px_12px_rgba(206,130,255,0.3)]"
                />
              )}
            </div>
          </div>

          {/* Nome do Selo: 8 px de distância da arte */}
          <span className="text-[17px] md:text-[18px] leading-[24px] font-semibold text-[#F9FAFB] mt-2 relative z-10">
            Acolher
          </span>

          {/* Título de Conclusão: 26 px mobile / 28 px desktop, entrelinha ~1.2, margem superior de 16 px */}
          <h1 className="text-[26px] md:text-[28px] leading-[1.2] font-bold text-[#F9FAFB] mt-4 relative z-10">
            Diálogos concluídos
          </h1>

          {/* Três estrelas reais com animação escalonada festiva */}
          <div
            className="flex items-center gap-2 mt-4 relative z-10"
            aria-label={`${starsEarned} de 3 estrelas conquistadas`}
          >
            {[1, 2, 3].map((starIndex) => {
              const isEarned = starIndex <= starsEarned;
              const delayMs = (starIndex - 1) * 160 + 200;
              return (
                <div
                  key={starIndex}
                  className={isEarned ? 'animate-celebration-star motion-reduce:animate-none' : 'opacity-40'}
                  style={{
                    animationDelay: isEarned ? `${delayMs}ms` : '0ms',
                  }}
                >
                  <Star
                    size={36}
                    className={
                      isEarned
                        ? 'fill-[#FFC800] text-[#D9A700] drop-shadow-[0_2px_8px_rgba(255,200,0,0.4)]'
                        : 'fill-transparent text-[#9CA3AF]'
                    }
                    strokeWidth={2}
                  />
                </div>
              );
            })}
          </div>

          {/* Patamar atual: 14 px, entrelinha 20 px, 6 px de distância das estrelas */}
          <span className="text-[14px] leading-[20px] font-normal text-[#9CA3AF] mt-1.5 relative z-10">
            {getTierTitle()}
          </span>

          {/* Botão de retorno e navegação: cumpre apenas a função de saída */}
          <div className="w-full mt-6 relative z-10">
            <Button3D
              variant="entreLinhas"
              size="lg"
              fullWidth
              pulse={true}
              onClick={onBack}
            >
              Voltar para a trilha
            </Button3D>
          </div>
        </div>
      </div>
    );
  }

  // ================= 4. TELA PRINCIPAL: CONVERSA COM HISTÓRICO =================
  const isCurrentTurnAnswered = !!answeredOptions[currentTurnIndex];

  return (
    <div className="w-full max-w-[640px] mx-auto px-0 md:px-4 py-4 md:py-6 flex flex-col justify-between min-h-[80vh] rounded-3xl bg-[#111827]">
      {/* Topo: Identificação do Caso, Turno e Medidor de Confiança */}
      <div className="w-full space-y-3 pb-3 border-b border-[#374151]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[12px] leading-[16px] font-bold px-2.5 py-1 rounded-xl bg-[#CE82FF] text-[#111827]">
              Caso {activeCase.numero} de 2
            </span>
            <span className="text-[12px] leading-[16px] font-semibold text-[#9CA3AF]">
              Turno {currentTurnIndex + 1} de {activeCase.turnos.length}
            </span>
          </div>

          {/* Medidor de Confiança */}
          <TrustMeter confidence={confidence} delta={lastDelta} />
        </div>

        {/* Contexto breve apresentado uma única vez por caso */}
        <div className="p-3 rounded-xl bg-[#1F2937] border border-[#374151] text-left">
          <div className="flex items-center gap-2 mb-0.5">
            <User size={14} className="text-[#CE82FF]" />
            <span className="text-[12px] font-bold text-[#F9FAFB]">
              {activeCase.personagem} ({activeCase.papel})
            </span>
          </div>
          <p className="text-[12px] leading-[18px] text-[#9CA3AF]">
            {activeCase.contextoCurto}
          </p>
        </div>

        {/* Caderno de Escuta Ativa (acesso compacto) */}
        <ListeningNotebook
          notes={notebookNotes}
          isOpen={isNotebookOpen}
          onToggle={() => setIsNotebookOpen((prev) => !prev)}
        />
      </div>

      {/* Área da Conversa com Histórico Preservado */}
      <div className="my-4 space-y-5 flex-1">
        {/* Renderiza todos os turnos já alcançados no caso atual */}
        {activeCase.turnos.slice(0, currentTurnIndex + 1).map((turn, turnIdx) => {
          const isCurrentTurn = turnIdx === currentTurnIndex;
          const answeredOption = answeredOptions[turnIdx];
          const isIdentifying = identifyingTurnId === turn.id;
          const isSignalRegistered = notebookNotes.some((n) => n.turnId === turn.id);
          const feedback = segmentFeedback[turn.id];

          return (
            <div key={turn.id} className="space-y-4 animate-in fade-in duration-200">
              {/* 1. MENSAGEM DA PERSONAGEM (Alinhada à esquerda com cauda curva integrada) */}
              <div className="flex flex-col items-start w-full">
                <span className="text-[12px] leading-[16px] font-semibold text-[#9CA3AF] mb-1.5 pl-3">
                  {activeCase.personagem}
                </span>

                <div className="relative max-w-[92%] md:max-w-[85%] w-fit p-3.5 md:p-4 rounded-[20px] rounded-bl-[6px] bg-[#1F2937] border border-[#374151] shadow-sm ml-2 text-left">
                  {/* Cauda curva integrada de 7-8 px no canto inferior esquerdo */}
                  <svg
                    className="absolute -bottom-[1px] -left-[7px] w-[8px] h-[13px] pointer-events-none overflow-visible"
                    viewBox="0 0 8 13"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M8 0 C7 6 4 11 0 12 C3.5 12.5 6.5 12.5 8 12.5 Z"
                      fill="#1F2937"
                      stroke="#374151"
                      strokeWidth="1"
                    />
                    <path d="M7.5 0.5 L7.5 12" stroke="#1F2937" strokeWidth="2" />
                  </svg>

                  {isIdentifying ? (
                    /* Modo de Identificação Ativa de Trechos */
                    <div className="space-y-3">
                      <div className="p-2.5 rounded-xl bg-[#2D1639] border border-[#CE82FF]/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <SignalDetectIcon size={18} className="text-[#CE82FF] shrink-0" />
                          <span className="text-xs font-extrabold text-[#F9FAFB] leading-snug">
                            Toque no trecho que revela o sinal implícito:
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setIdentifyingTurnId(null)}
                          className="text-xs font-bold px-2.5 py-1 rounded-lg bg-[#111827] border border-[#374151] hover:border-[#CE82FF] text-[#F9FAFB] transition-colors self-start sm:self-auto cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#CE82FF]"
                        >
                          Concluir marcação
                        </button>
                      </div>

                      {/* Segmentos de frase selecionáveis com affordance tátil destacada */}
                      <div className="flex flex-wrap items-baseline gap-2 pt-1">
                        {turn.segmentos.map((segment) => {
                          const isDiscoveredTarget = isSignalRegistered && segment.isSignal;

                          return (
                            <button
                              key={segment.id}
                              type="button"
                              onClick={() => handleSelectSegment(turn, segment)}
                              className={`
                                inline-flex items-center gap-1.5 text-left text-[15px] md:text-[16px] leading-[24px] px-3 py-2 rounded-xl border-2 transition-all cursor-pointer min-h-[44px]
                                outline-none focus-visible:ring-2 focus-visible:ring-[#CE82FF]
                                ${isDiscoveredTarget
                                  ? 'bg-[#3A1B4F] border-[#CE82FF] text-[#FFFFFF] shadow-[0_2px_0_#A560D9] font-bold'
                                  : 'bg-[#111827] border-[#4B5563] hover:border-[#CE82FF] hover:bg-[#20142C] text-[#F9FAFB] shadow-[0_2px_0_#1F2937] active:translate-y-[1px]'
                                }
                              `}
                            >
                              {isDiscoveredTarget && (
                                <SignalRecordedIcon size={18} className="text-[#CE82FF] shrink-0" />
                              )}
                              <span>{segment.texto}</span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Mensagem discreta de feedback da tentativa */}
                      {feedback && (
                        <div
                          className={`text-xs font-semibold pt-1 flex items-center gap-1.5 animate-in fade-in ${
                            feedback.type === 'success'
                              ? 'text-[#CE82FF]'
                              : 'text-[#9CA3AF]'
                          }`}
                        >
                          {feedback.type === 'success' && <SignalRecordedIcon size={18} className="shrink-0 text-[#CE82FF]" />}
                          <span>{feedback.message}</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* Visualização padrão da fala */
                    <div>
                      <p className="text-[16px] leading-[24px] font-normal text-[#F9FAFB]">
                        {turn.falaPersonagem}
                      </p>

                      {/* Ação para ativar identificação de sinal ou indicar que já foi registrado */}
                      <div className="mt-3 pt-2.5 border-t border-[#374151]/50">
                        {isSignalRegistered ? (
                          <div className="w-full p-2.5 px-3 rounded-2xl bg-[#1B2433] border border-[#CE82FF]/40 flex items-center justify-between gap-2.5 text-left">
                            <div className="flex items-center gap-2 min-w-0">
                              <SignalRecordedIcon size={20} className="text-[#CE82FF] shrink-0" />
                              <span className="text-xs font-bold text-[#CE82FF] truncate">
                                Sinal registrado: <span className="text-[#F9FAFB] font-semibold">{turn.categoriaSinal}</span>
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => setIdentifyingTurnId(turn.id)}
                              className="text-xs font-semibold text-[#9CA3AF] hover:text-[#F9FAFB] underline shrink-0 cursor-pointer py-1 px-1.5 rounded focus-visible:ring-2 focus-visible:ring-[#CE82FF] outline-none"
                            >
                              Rever trecho
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setIdentifyingTurnId(turn.id)}
                            className="w-full p-3 rounded-2xl bg-[#2D1639] hover:bg-[#381B47] border-2 border-[#CE82FF] shadow-[0_3px_0_#A560D9] text-[#F9FAFB] transition-all cursor-pointer outline-none focus-visible:ring-3 focus-visible:ring-[#CE82FF] flex items-center justify-between gap-3 active:translate-y-[2px] active:shadow-none select-none"
                            aria-label="Identificar sinal implícito nesta fala para o Caderno de Escuta"
                          >
                            <div className="flex items-center gap-2.5 min-w-0 text-left">
                              <div className="w-8 h-8 rounded-xl bg-[#CE82FF]/20 text-[#CE82FF] flex items-center justify-center shrink-0 border border-[#CE82FF]/40">
                                <SignalDetectIcon size={18} className="shrink-0" />
                              </div>
                              <div className="min-w-0">
                                <span className="text-[13px] leading-tight font-extrabold text-[#F9FAFB] block">
                                  Identificar sinal implícito
                                </span>
                                <span className="text-xs leading-tight text-[#D8B4FE] font-medium block mt-0.5">
                                  Toque para investigar a fala e registrar no Caderno
                                </span>
                              </div>
                            </div>
                            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-[#CE82FF] text-[#111827] shrink-0">
                              Investigar
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* 2. RESPOSTA DO JOGADOR (Alinhada à direita com balão composto e cauda curva integrada) */}
              {answeredOption && (
                <div className="flex flex-col items-end w-full">
                  <span className="text-[12px] leading-[16px] font-semibold text-[#CE82FF] mb-1.5 pr-3">
                    Você
                  </span>

                  {/* Balão composto: mensagem enviada (superior) + orientação pedagógica (inferior) */}
                  <div className="relative max-w-[92%] md:max-w-[85%] w-fit rounded-[20px] rounded-br-[6px] bg-[#331B42] border border-[#5D2E7C] shadow-sm mr-2 text-left">
                    {/* Cauda curva integrada de 7-8 px no canto inferior direito do balão composto */}
                    <svg
                      className="absolute -bottom-[1px] -right-[7px] w-[8px] h-[13px] pointer-events-none overflow-visible"
                      viewBox="0 0 8 13"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M0 0 C1 6 4 11 8 12 C4.5 12.5 1.5 12.5 0 12.5 Z"
                        fill="#331B42"
                        stroke="#5D2E7C"
                        strokeWidth="1"
                      />
                      <path d="M0.5 0.5 L0.5 12" stroke="#331B42" strokeWidth="2" />
                    </svg>

                    {/* Área superior — Mensagem enviada */}
                    <div className="p-3.5 md:p-4">
                      <p className="text-[16px] leading-[24px] font-normal text-[#F9FAFB]">
                        {answeredOption.texto}
                      </p>
                    </div>

                    {/* Divisória discreta */}
                    <div className="border-t border-[#5D2E7C]/60" />

                    {/* Área inferior — Orientação pedagógica */}
                    <div className="p-3.5 md:p-4 bg-[#2A1637]/40 rounded-b-[20px] rounded-br-[6px]">
                      <span className="text-[12px] leading-[16px] font-bold text-[#CE82FF] block mb-1">
                        Sobre sua resposta
                      </span>
                      <p className="text-[14px] leading-[21px] font-normal text-[#E5E7EB]">
                        {answeredOption.notaExplicativa}
                      </p>
                    </div>
                  </div>

                  {/* Ação explícita para avançar a conversa (apenas no turno ativo corrente) */}
                  {isCurrentTurn && (
                    <div className="w-full mt-4 mb-2">
                      <Button3D
                        variant="entreLinhas"
                        size="lg"
                        fullWidth
                        onClick={handleNextTurn}
                        className="flex items-center justify-center gap-2"
                      >
                        <span>
                          {currentTurnIndex < activeCase.turnos.length - 1
                            ? 'Continuar'
                            : currentCaseIndex === 0
                            ? 'Próximo caso'
                            : 'Concluir diálogos'}
                        </span>
                        <ArrowRight size={18} strokeWidth={2.5} />
                      </Button3D>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 3. OPÇÕES DE ESCOLHA (Exibidas abaixo da conversa quando o turno atual aguarda resposta) */}
      {!isCurrentTurnAnswered && (
        <div className="w-full pt-3 pb-2 border-t border-[#374151] space-y-3">
          <span className="text-[12px] leading-[16px] font-semibold text-[#9CA3AF] block">
            Sua resposta
          </span>

          <div className="space-y-3">
            {(
              turnOptionsMap[activeCase.turnos[currentTurnIndex].id] ||
              activeCase.turnos[currentTurnIndex].opcoes
            ).map((opcao) => (
              <button
                key={opcao.id}
                type="button"
                onClick={() => handleSelectOption(opcao)}
                className="w-full text-left px-4 py-3.5 rounded-2xl bg-[#1F2937] hover:bg-[#283548] border-2 border-[#374151] hover:border-[#4B5563] shadow-[0_2px_0_#151D2A] active:translate-y-[2px] active:shadow-[0_0px_0_transparent] transition-all duration-150 cursor-pointer min-h-[52px] focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] focus-visible:ring-[#CE82FF] outline-none motion-reduce:transition-none motion-reduce:active:translate-y-0"
              >
                <p className="text-[16px] leading-[24px] font-semibold text-[#F9FAFB]">
                  {opcao.texto}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
