import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  TriagemScenario,
  DestinationId,
  DESTINATIONS_META,
} from '../../../data/triagemScenarios';
import { generateTriagemMatchPlan } from '../../../data/triagemSessionManager';
import { RULES } from '../../../config/rules';
import { THEME } from '../../../theme/tokens';
import { Button3D } from '../../ui/Button3D';
import {
  ArrowRight,
  Check,
  X,
  Star,
  Clock,
  GripVertical,
} from 'lucide-react';
import { getBadgeImageForStars } from '../../../data/badgeImages';
import { CelebrationEffect } from '../../ui/CelebrationEffect';

export interface TriagemScreenProps {
  currentStars: number;
  isGuideUnlocked: boolean;
  onBack: () => void;
  onGameStateChange?: (inProgress: boolean) => void;
  onComplete: (stars: number, accuracyPct: number) => void;
}

// Ícones institucionais dedicados para os dois destinos da Triagem
export const HandsAcolhendoIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {/* Mãos abertas em concha e acolhimento com coração central */}
    <path d="M12 4.5c-1.5-2-4.5-2-6 0-1.5 2-1 4.5 0 6l6 6.5 6-6.5c1-1.5 1.5-4 0-6-1.5-2-4.5-2-6 0z" />
    <path d="M4 14.5c-1.5 1-2 3-1 5 1.2 2.3 4 3 6.5 1.5" />
    <path d="M20 14.5c1.5 1 2 3 1 5-1.2 2.3-4 3-6.5 1.5" />
  </svg>
);

export const ShieldPhoneIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {/* Escudo de proteção com telefone de emergência */}
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M9.5 9c-.3-.3-.8-.3-1.1 0l-.6.6c-.6.6-.7 1.5-.2 2.3.8 1.2 1.8 2.2 3 3 .8.5 1.7.4 2.3-.2l.6-.6c.3-.3.3-.8 0-1.1l-1.1-1.1c-.3-.3-.8-.3-1.1 0l-.4.4c-.2.2-.4.2-.6.1-.5-.2-.9-.6-1.2-1.1-.1-.2-.1-.4.1-.6l.4-.4c.3-.3.3-.8 0-1.1L9.5 9z" />
  </svg>
);

export const TriagemScreen: React.FC<TriagemScreenProps> = ({
  currentStars,
  isGuideUnlocked,
  onBack,
  onGameStateChange,
  onComplete,
}) => {
  // Estado de fluxo geral
  const [showingIntro, setShowingIntro] = useState<boolean>(true);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  // Referência imutável às estrelas pré-partida para avaliar nova conquista (isNewBadge)
  // mesmo após a persistência imediata atualizar as estrelas no store central
  const initialStarsRef = useRef<number>(currentStars);

  // Trava de ciclo de vida para garantir exatamente um registro por partida concluída
  const hasRecordedCompletionRef = useRef<boolean>(false);

  // Trava síncrona imediata para garantir uma única resolução por cenário (resposta ou timeout),
  // impedindo que eventos concorrentes, solturas atrasadas ou closures antigas processem resoluções duplicadas
  const resolvedScenarioIdRef = useRef<string | null>(null);

  // Rastreamento do ciclo de montagem para evitar setState em componente desmontado
  const isMountedRef = useRef<boolean>(true);

  // Sessão ativa de arraste: pointerId exclusivo, cenário associado e rotina atômica de remoção de listeners
  const activeDragRef = useRef<{
    pointerId: number;
    scenarioId: string;
    startX: number;
    startY: number;
    cleanup: () => void;
  } | null>(null);

  // Cenários da partida: exatamente 8 cenários (1 de cada família pedagógica)
  // Gerado exclusivamente no início real da partida para evitar efeitos colaterais na renderização ou StrictMode
  const [scenarios, setScenarios] = useState<TriagemScenario[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  // Estado de resolução do cenário
  const [selectedDestination, setSelectedDestination] = useState<DestinationId | null>(null);
  const [hasAnswered, setHasAnswered] = useState<boolean>(false);
  const [isTimeout, setIsTimeout] = useState<boolean>(false);
  const [totalErrors, setTotalErrors] = useState<number>(0);

  // Cronômetro regressivo (15s por cenário)
  const timerSeconds = RULES.triagem.timerSecondsPerScenario;
  const [timeLeft, setTimeLeft] = useState<number>(timerSeconds);
  const timeLeftRef = useRef<number>(timerSeconds);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Refs para caixas de destino e cartão
  const boxUepaRef = useRef<HTMLButtonElement>(null);
  const boxSosRef = useRef<HTMLButtonElement>(null);
  const cardContainerRef = useRef<HTMLDivElement>(null);
  const justDraggedRef = useRef<boolean>(false);

  // Estado de arraste
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [pointerPos, setPointerPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [cardRect, setCardRect] = useState<DOMRect | null>(null);
  const [hoveredDestination, setHoveredDestination] = useState<DestinationId | null>(null);
  const dragStartPos = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const currentScenario = scenarios[currentIndex] || scenarios[0];

  // Rotina única e atômica de encerramento do gesto de arraste, segura para chamadas repetidas
  const endDragGesture = useCallback((wasDraggedFar: boolean = false) => {
    if (activeDragRef.current) {
      activeDragRef.current.cleanup();
      activeDragRef.current = null;
    }

    if (wasDraggedFar) {
      justDraggedRef.current = true;
      setTimeout(() => {
        justDraggedRef.current = false;
      }, 200);
    }

    if (isMountedRef.current) {
      setIsDragging(false);
      setDragOffset({ x: 0, y: 0 });
      setHoveredDestination(null);
    }
  }, []);

  // Limpeza preventiva na montagem/desmontagem
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (activeDragRef.current) {
        activeDragRef.current.cleanup();
        activeDragRef.current = null;
      }
    };
  }, []);

  // Iniciar jogo (ponto explícito de início da partida de Triagem)
  const handleStartGame = () => {
    endDragGesture(false);
    resolvedScenarioIdRef.current = null;
    timeLeftRef.current = timerSeconds;

    // Sorteia exatamente os 8 cenários da nova partida (1 de cada família)
    setScenarios(generateTriagemMatchPlan());
    setCurrentIndex(0);
    setTotalErrors(0);
    setSelectedDestination(null);
    setHasAnswered(false);
    setIsTimeout(false);
    setTimeLeft(timerSeconds);
    setShowingIntro(false);
    initialStarsRef.current = currentStars;
    hasRecordedCompletionRef.current = false;
  };

  // Ponto de início de segurança caso showingIntro seja desativado diretamente
  useEffect(() => {
    if (!showingIntro && scenarios.length === 0) {
      setScenarios(generateTriagemMatchPlan());
    }
  }, [showingIntro, scenarios.length]);

  // Função central de resolução da escolha (chamada por arraste, clique, toque e teclado)
  const handleSelectDestination = useCallback(
    (destId: DestinationId) => {
      const scenario = scenarios[currentIndex];
      if (!scenario) return;

      // Proteção síncrona imediata contra chamadas múltiplas ou corridas com timeout
      if (resolvedScenarioIdRef.current === scenario.id || hasAnswered) return;
      resolvedScenarioIdRef.current = scenario.id;

      // Para o cronômetro imediatamente
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }

      // Encerra imediatamente qualquer arraste em andamento e remove seus listeners
      endDragGesture(false);

      setHasAnswered(true);
      setSelectedDestination(destId);
      setIsTimeout(false);

      // Contabilização de erros fora de funções impuras de estado
      if (destId !== scenario.destinoCorreto) {
        setTotalErrors((prev) => prev + 1);
      }
    },
    [currentIndex, scenarios, hasAnswered, endDragGesture]
  );

  // Resolução por esgotamento de tempo (Timeout)
  const handleTimeout = useCallback(() => {
    const scenario = scenarios[currentIndex];
    if (!scenario) return;

    // Proteção síncrona contra chamadas múltiplas ou corridas com entrega simultânea
    if (resolvedScenarioIdRef.current === scenario.id || hasAnswered) return;
    resolvedScenarioIdRef.current = scenario.id;

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    // Cancela imediatamente qualquer arraste ativo e remove seus listeners
    endDragGesture(false);

    setHasAnswered(true);
    setIsTimeout(true);
    setSelectedDestination(null);
    setTotalErrors((prev) => prev + 1);
  }, [currentIndex, scenarios, hasAnswered, endDragGesture]);

  // Controle do Cronômetro regressivo com pausa em aba oculta e atualizações puras
  useEffect(() => {
    if (showingIntro || isFinished || hasAnswered) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    // Reinicia o tempo para o cenário atual
    timeLeftRef.current = timerSeconds;
    setTimeLeft(timerSeconds);

    let lastTick = Date.now();

    timerRef.current = setInterval(() => {
      // Pausa se o documento estiver oculto
      if (document.hidden) {
        lastTick = Date.now();
        return;
      }

      const now = Date.now();
      const elapsed = Math.floor((now - lastTick) / 1000);

      if (elapsed >= 1) {
        lastTick = now;
        const remaining = Math.max(0, timeLeftRef.current - elapsed);
        timeLeftRef.current = remaining;
        setTimeLeft(remaining);

        // Disparo do timeout fora de funções atualizadoras de estado impuras
        if (remaining <= 0) {
          handleTimeout();
        }
      }
    }, 250);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [currentIndex, showingIntro, isFinished, hasAnswered, timerSeconds, handleTimeout]);

  // Avançar para o próximo cenário ou finalizar
  const handleNextScenario = () => {
    endDragGesture(false);
    resolvedScenarioIdRef.current = null;
    timeLeftRef.current = timerSeconds;

    if (currentIndex < scenarios.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedDestination(null);
      setHasAnswered(false);
      setIsTimeout(false);
      setIsDragging(false);
      setHoveredDestination(null);
    } else {
      setIsFinished(true);
    }
  };

  // Cálculo das estrelas (limiares: 0 erros = 3★, até 2 erros = 2★, 3+ = 1★)
  const calculateResultStars = () => {
    if (totalErrors === 0) return 3; // Patamar Ouro (100% de acertos)
    if (totalErrors <= 2) return 2; // Patamar Prata (até 25% de respostas inadequadas)
    return 1; // Patamar Bronze (conclusão)
  };

  // Consolidação única do resultado final da partida
  const matchResult = useMemo(() => {
    if (!isFinished) return null;
    const starsEarned = calculateResultStars();
    const correctCount = scenarios.length - totalErrors;
    const accuracyPct = Math.round((correctCount / scenarios.length) * 100);
    return { starsEarned, accuracyPct };
  }, [isFinished, totalErrors, scenarios.length]);

  useEffect(() => {
    const isGameplayActive = !showingIntro && !isFinished;
    onGameStateChange?.(isGameplayActive);
  }, [showingIntro, isFinished, onGameStateChange]);

  // Registra e persiste a conclusão imediatamente ao atingir a tela final,
  // sem depender do clique no botão de saída e protegido contra re-renderizações ou StrictMode
  useEffect(() => {
    if (isFinished && matchResult && !hasRecordedCompletionRef.current) {
      hasRecordedCompletionRef.current = true;
      onComplete(matchResult.starsEarned, matchResult.accuracyPct);
    }
  }, [isFinished, matchResult, onComplete]);

  // ================= CONTROLE DE ARRASTE (POINTER EVENTS) =================
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const scenario = scenarios[currentIndex];
    if (!scenario) return;

    // Bloqueia início se o cenário já foi respondido ou resolvido
    if (hasAnswered || resolvedScenarioIdRef.current === scenario.id) return;

    // Ignora botões secundários do mouse (apenas botão principal esquerdo é permitido)
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    // Ignora ponteiros adicionais em multi-touch
    if (e.isPrimary === false) return;

    // Se já houver um gesto em andamento, não inicia outro concorrentemente
    if (activeDragRef.current) return;

    const target = e.target as HTMLElement;
    // Se clicou em botão ou elemento interativo interno, não inicia arraste
    if (target.closest('button')) return;

    if (!cardContainerRef.current) return;

    const rect = cardContainerRef.current.getBoundingClientRect();
    setCardRect(rect);

    const pointerId = e.pointerId;
    const startX = e.clientX;
    const startY = e.clientY;
    const scenarioId = scenario.id;

    dragStartPos.current = { x: startX, y: startY };
    setPointerPos({ x: startX, y: startY });

    // Verificação de sobreposição com as caixas de destino fixas
    const checkHover = (clientX: number, clientY: number): DestinationId | null => {
      const isOver = (boxEl: HTMLElement | null) => {
        if (!boxEl) return false;
        const bRect = boxEl.getBoundingClientRect();
        return (
          clientX >= bRect.left &&
          clientX <= bRect.right &&
          clientY >= bRect.top &&
          clientY <= bRect.bottom
        );
      };

      if (isOver(boxUepaRef.current)) return 'uepa';
      if (isOver(boxSosRef.current)) return 'sos_mulher';
      return null;
    };

    // 1. Movimento do ponteiro no window
    const handlePointerMove = (moveEvent: PointerEvent) => {
      if (moveEvent.pointerId !== pointerId) return;

      // Se o cenário foi resolvido durante o movimento (ex: timeout), encerra imediatamente
      if (resolvedScenarioIdRef.current === scenarioId) {
        endDragGesture(false);
        return;
      }

      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      const distance = Math.hypot(dx, dy);

      if (distance > 6) {
        setIsDragging(true);
        setDragOffset({ x: dx, y: dy });
        setPointerPos({ x: moveEvent.clientX, y: moveEvent.clientY });

        const hovered = checkHover(moveEvent.clientX, moveEvent.clientY);
        setHoveredDestination(hovered);
      }
    };

    // 2. Soltura do ponteiro (pointerup): PODE entregar a peça se o gesto e o cenário forem válidos
    const handlePointerUp = (upEvent: PointerEvent) => {
      if (upEvent.pointerId !== pointerId) return;

      const dx = upEvent.clientX - startX;
      const dy = upEvent.clientY - startY;
      const wasDragged = Math.hypot(dx, dy) > 8;

      // Limpa os listeners do window e finaliza o estado de arraste antes de disparar a resolução
      endDragGesture(wasDragged);

      // Apenas processa entrega se o cenário não tiver sido resolvido e houve arraste real
      if (resolvedScenarioIdRef.current !== scenarioId && wasDragged) {
        const targetDest = checkHover(upEvent.clientX, upEvent.clientY);
        if (targetDest) {
          handleSelectDestination(targetDest);
        }
      }
    };

    // 3. Cancelamento do ponteiro (pointercancel): NUNCA entrega, apenas limpa
    const handlePointerCancel = (cancelEvent: PointerEvent) => {
      if (cancelEvent.pointerId !== pointerId) return;
      endDragGesture(false);
    };

    // Adiciona listeners ao window
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerCancel);

    const cleanup = () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerCancel);
    };

    activeDragRef.current = {
      pointerId,
      scenarioId,
      startX,
      startY,
      cleanup,
    };
  };

  // Cancela arraste com tecla Escape (apenas limpa, não entrega nem afeta cronômetro)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeDragRef.current || isDragging) {
          endDragGesture(false);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDragging, endDragGesture]);

  // ================= 1. TELA DE ABERTURA =================
  if (showingIntro) {
    return (
      <div className="w-full min-h-[70vh] flex flex-col justify-center items-center px-4 py-8 md:py-12 select-none animate-in fade-in duration-200">
        <div className="w-full max-w-[544px] p-5 md:p-8 rounded-3xl bg-[#1F2937] border border-[#374151] flex flex-col text-left">
          {/* Título */}
          <h1 className="text-[26px] md:text-[28px] leading-[1.2] font-bold text-[#F9FAFB]">
            Triagem
          </h1>

          {/* Orientação */}
          <p className="text-[14px] leading-[20px] text-[#9CA3AF] mt-1.5 mb-6">
            Leia cada situação e escolha qual canal priorizar.
          </p>

          {/* Instrução */}
          <div className="p-4 rounded-2xl bg-[#111827] border border-[#374151] mb-6">
            <span className="text-[12px] leading-[16px] font-bold text-[#1CB0F6] block mb-1">
              Como interagir
            </span>
            <p className="text-[15px] leading-[22px] text-[#F9FAFB]">
              Arraste o cenário até um destino ou selecione a caixa.
            </p>
          </div>

          {/* Informação compacta derivada dos dados e regras */}
          <div className="flex items-center gap-2 text-xs font-semibold text-[#9CA3AF] mb-8">
            <Clock size={15} className="text-[#1CB0F6]" />
            <span>
              {scenarios.length} cenários · {timerSeconds} segundos por cenário
            </span>
          </div>

          {/* Botão com pulso gamificado e microinteração */}
          <Button3D
            variant="triagem"
            size="lg"
            fullWidth
            pulse={true}
            onClick={handleStartGame}
            className="flex items-center justify-center gap-2 group"
          >
            <span>Começar triagem</span>
            <ArrowRight size={18} strokeWidth={2.5} className="transition-transform duration-150 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0" />
          </Button3D>
        </div>
      </div>
    );
  }

  // ================= 2. TELA DE CONCLUSÃO =================
  if (isFinished && matchResult) {
    const { starsEarned, accuracyPct } = matchResult;
    const badgeImage = getBadgeImageForStars('encaminhar', starsEarned);
    // Preserva a comparação contra as estrelas que o jogador tinha ANTES desta partida
    const isNewBadge = starsEarned > initialStarsRef.current;

    const getTierTitle = () => {
      if (starsEarned === 3) return 'Patamar Ouro';
      if (starsEarned === 2) return 'Patamar Prata';
      return 'Patamar Bronze';
    };

    // Disponibilidade do Guia de Bolso consultada exclusivamente a partir da prop isGuideUnlocked (estado central)
    const isGuideAvailable = isGuideUnlocked;

    return (
      <div className="w-full min-h-[70vh] flex-1 my-auto flex flex-col justify-center items-center px-4 py-6 md:py-10 select-none animate-in fade-in duration-300">
        <div className="w-full max-w-[544px] p-5 md:p-7 rounded-3xl bg-[#1F2937] border border-[#374151] flex flex-col items-center text-center relative overflow-hidden">
          {/* Efeito elegante de celebração com partículas e cintilações */}
          <CelebrationEffect gameVariant="triagem" />

          {/* Arte oficial do selo conquistado na partida com aura e animação festiva */}
          <div className="relative mt-2">
            <div className="absolute -inset-3 rounded-full bg-[#1CB0F6]/20 blur-xl animate-celebration-glow pointer-events-none" />
            <div
              className="relative w-[80px] h-[80px] md:w-[96px] md:h-[96px] flex items-center justify-center shrink-0 select-none animate-celebration-badge motion-reduce:animate-none"
            >
              {badgeImage && (
                <img
                  src={badgeImage}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="w-full h-full object-contain pointer-events-none drop-shadow-[0_4px_12px_rgba(28,176,246,0.3)]"
                />
              )}
            </div>
          </div>

          {/* Nome do Selo: 8 px de distância da arte */}
          <span className="text-[17px] md:text-[18px] leading-[24px] font-semibold text-[#F9FAFB] mt-2 relative z-10">
            Encaminhar
          </span>

          {/* Título de Conclusão: 26 px mobile / 28 px desktop, entrelinha ~1.2, margem superior de 16 px */}
          <h1 className="text-[26px] md:text-[28px] leading-[1.2] font-bold text-[#F9FAFB] mt-4 relative z-10">
            Triagem concluída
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

          {/* Aviso condicional secundário e compacto de liberação do Guia */}
          {isGuideAvailable && (
            <div className="flex items-center gap-3 mt-4 px-4 py-3 rounded-2xl bg-[#111827] border border-[#374151] text-left w-full relative z-10">
              <div className="w-8 h-8 shrink-0 flex items-center justify-center select-none">
                <img
                  src="/selos/Guia-de-Bolso.png"
                  alt=""
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain pointer-events-none"
                />
              </div>
              <p className="text-[14px] leading-[20px] font-normal text-[#D1D5DB]">
                Você completou as 3 atividades da trilha. O Guia está disponível para consulta e download!
              </p>
            </div>
          )}

          {/* Botão de retorno e navegação: cumpre apenas a função de saída */}
          <div className="w-full mt-6 relative z-10">
            <Button3D
              variant="triagem"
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

  // ================= 3. TELA DE DECISÃO DA TRIAGEM =================
  const totalScenarios = scenarios.length || RULES.triagem.scenariosCount;
  const progressPct = Math.round(((currentIndex + 1) / totalScenarios) * 100);
  const timerPct = Math.max(0, Math.min(100, (timeLeft / timerSeconds) * 100));
  const isLowTime = timeLeft <= 5 && !hasAnswered;

  if (!currentScenario) {
    return null;
  }

  return (
    <div className="w-full max-w-[640px] mx-auto px-0 md:px-4 py-3 md:py-6 flex flex-col justify-between min-h-[82vh] rounded-3xl bg-[#111827] select-none">
      {/* Topo Compacto: Cenário X de 8, Barra de Tempo e Barra de Progresso */}
      <div className="w-full space-y-2.5 pb-2 border-b border-[#374151]">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[12px] leading-[16px] font-bold px-2.5 py-1 rounded-xl bg-[#1CB0F6] text-[#111827]">
            Cenário {currentIndex + 1} de {totalScenarios}
          </span>

          {/* Barra de Tempo do Cenário (Substitui o cronômetro numérico por esgotamento suave e vira vermelha nos últimos 5 segundos) */}
          <div
            className="flex items-center gap-2"
            role="progressbar"
            aria-valuenow={timeLeft}
            aria-valuemin={0}
            aria-valuemax={timerSeconds}
            aria-label={`Tempo restante: ${timeLeft} segundos`}
          >
            <Clock
              size={17}
              strokeWidth={2.5}
              className={`shrink-0 transition-colors duration-300 ${
                isLowTime ? 'text-[#FF4B4B]' : 'text-[#1CB0F6]'
              }`}
              aria-hidden="true"
            />
            <div className="w-28 sm:w-36 h-2.5 rounded-full bg-[#1F2937] overflow-hidden border border-[#374151] p-0.5 flex items-center">
              <div
                className={`h-full rounded-full transition-all duration-300 ease-out ${
                  isLowTime ? 'bg-[#FF4B4B]' : 'bg-[#1CB0F6]'
                }`}
                style={{ width: `${timerPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Barra de Progresso da Partida */}
        <div className="w-full h-1.5 rounded-full bg-[#1F2937] overflow-hidden border border-[#374151]">
          <div
            className="h-full rounded-full transition-all duration-300 bg-[#1CB0F6]"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Área Central de Decisão */}
      <div className="my-auto py-3 space-y-4">
        {/* CARTÃO DO CENÁRIO (Arrastável com mouse e toque) */}
        <div className="relative">
          <div
            ref={cardContainerRef}
            onPointerDown={handlePointerDown}
            className={`
              p-5 md:p-6 rounded-2xl bg-[#1F2937] border-2 transition-all text-left
              ${
                !hasAnswered
                  ? 'cursor-grab active:cursor-grabbing border-[#374151] hover:border-[#1CB0F6] shadow-sm'
                  : 'cursor-default border-[#374151]'
              }
              ${isDragging ? 'border-[#1CB0F6]/80 ring-1 ring-[#1CB0F6]/40' : ''}
            `}
            style={{ touchAction: !hasAnswered ? 'none' : 'auto' }}
          >
            <div className="flex items-center justify-between gap-2 mb-2.5 text-[#9CA3AF]">
              <span className="text-[12px] leading-[16px] font-semibold">
                Situação relatada
              </span>
              {!hasAnswered && (
                <div className="flex items-center gap-1 text-[12px] text-[#1CB0F6]">
                  <GripVertical size={14} />
                  <span className="hidden sm:inline">Arraste até o canal</span>
                </div>
              )}
            </div>

            <p className="text-[15px] md:text-[16px] leading-[24px] font-normal text-[#F9FAFB]">
              {currentScenario.relato}
            </p>
          </div>

          {/* Prévia de Arraste Compacta */}
          {isDragging && (
            <div
              className="fixed pointer-events-none z-50 h-[48px] px-4 min-w-[150px] max-w-[180px] rounded-[12px] bg-[#1F2937] border-2 border-[#1CB0F6] shadow-lg flex items-center justify-center gap-2 select-none"
              style={{
                left: `${pointerPos.x}px`,
                top: `${pointerPos.y - 48}px`,
                transform: 'translate(-50%, -50%)',
              }}
              aria-hidden="true"
            >
              <GripVertical size={16} className="text-[#1CB0F6] shrink-0" />
              <span className="text-[14px] leading-tight font-extrabold text-[#F9FAFB] whitespace-nowrap">
                Cenário {currentIndex + 1}
              </span>
            </div>
          )}
        </div>

        {/* Pergunta Orientadora e Instrução */}
        <div className="text-center py-1">
          <h2 className="text-[15px] md:text-[16px] font-bold text-[#F9FAFB] leading-tight">
            Qual canal priorizar nesta situação?
          </h2>
          {!hasAnswered && (
            <span className="text-[12px] text-[#9CA3AF] mt-0.5 block">
              Arraste o cenário ou selecione um destino.
            </span>
          )}
        </div>

        {/* AS DUAS CAIXAS DE DESTINO FIXAS (Lado a lado, mesma largura e presença) */}
        <div className="grid grid-cols-2 gap-3 md:gap-4">
          {/* Destino 1: UEPA por Elas */}
          {(() => {
            const destMeta = DESTINATIONS_META.uepa;
            const isHovered = hoveredDestination === 'uepa';
            const isSelected = selectedDestination === 'uepa';
            const isCorrect = currentScenario.destinoCorreto === 'uepa';

            let stateStyle = 'bg-[#1F2937] border-[#374151] hover:border-[#4B5563] hover:bg-[#283548] shadow-[0_3px_0_#151D2A] active:translate-y-[3px] active:shadow-none cursor-pointer';

            if (!hasAnswered) {
              if (isHovered) {
                stateStyle = 'bg-[#132A3D] border-[#1CB0F6] shadow-none';
              }
            } else {
              if (isCorrect) {
                if (isSelected) {
                  // Acerto do jogador: superfície escura com leve matiz verde e contorno verde
                  stateStyle = 'bg-[#16291C] border-[#22C55E] shadow-none cursor-default';
                } else {
                  // Destino prioritário indicado quando o jogador errou ou tempo encerrou: neutro com contorno verde
                  stateStyle = 'bg-[#1F2937] border-[#22C55E] shadow-none cursor-default';
                }
              } else if (isSelected && !isCorrect) {
                // Escolha incorreta do jogador: superfície escura avermelhada e contorno vermelho
                stateStyle = 'bg-[#2A1719] border-[#EF4444] shadow-none cursor-default';
              } else {
                // Não escolhido e não prioritário: neutro legível (sem opacity-50)
                stateStyle = 'bg-[#1F2937] border-[#374151] shadow-none cursor-default';
              }
            }

            return (
              <button
                ref={boxUepaRef}
                type="button"
                disabled={hasAnswered}
                onClick={() => {
                  if (!justDraggedRef.current) handleSelectDestination('uepa');
                }}
                className={`
                  w-full p-3.5 md:p-4 rounded-2xl border-2 transition-all duration-150 text-left flex flex-col justify-between min-h-[140px] md:min-h-[150px] min-w-0 outline-none
                  focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] focus-visible:ring-[#1CB0F6]
                  motion-reduce:transition-none motion-reduce:active:translate-y-0
                  ${stateStyle}
                `}
                aria-label="Selecionar destino UEPA por Elas"
              >
                {/* Linha superior: Ícone aumentado em 24 px e Área de status reservada de 24 px */}
                <div className="flex items-center justify-between gap-2 mb-2 w-full">
                  <div className="w-9 h-9 rounded-xl bg-[#111827] border border-[#374151] flex items-center justify-center shrink-0 text-[#CE82FF]">
                    <HandsAcolhendoIcon className="w-6 h-6" />
                  </div>

                  {/* Área de status previamente reservada de 24 px */}
                  <div className="h-6 min-w-[24px] flex items-center justify-end shrink-0">
                    {!hasAnswered && isHovered && (
                      <span className="text-xs font-bold text-[#1CB0F6] px-2 py-0.5 rounded-lg bg-[#1CB0F6]/15 border border-[#1CB0F6]/30 animate-pulse whitespace-nowrap">
                        Soltar aqui
                      </span>
                    )}
                    {hasAnswered && isCorrect && (
                      <div className="w-6 h-6 rounded-full bg-[#22C55E] text-[#111827] flex items-center justify-center shrink-0" aria-label="Destino prioritário">
                        <Check size={14} strokeWidth={3} />
                      </div>
                    )}
                    {hasAnswered && isSelected && !isCorrect && (
                      <div className="w-6 h-6 rounded-full bg-[#EF4444] text-white flex items-center justify-center shrink-0" aria-label="Destino incorreto">
                        <X size={14} strokeWidth={3} />
                      </div>
                    )}
                    {!isHovered && !hasAnswered && (
                      <div className="w-6 h-6" aria-hidden="true" />
                    )}
                    {hasAnswered && !isCorrect && !isSelected && (
                      <div className="w-6 h-6" aria-hidden="true" />
                    )}
                  </div>
                </div>

                {/* Conteúdo textual com altura mínima reservada de 48 px para o nome no mobile */}
                <div className="mt-auto w-full">
                  <div className="min-h-[48px] md:min-h-0 flex items-start">
                    <span className="text-[16px] leading-[24px] font-extrabold text-[#F9FAFB] block">
                      {destMeta.nome}
                    </span>
                  </div>
                  <span className="text-[12px] leading-[18px] text-[#9CA3AF] block mt-0.5">
                    {destMeta.subtitulo}
                  </span>
                </div>
              </button>
            );
          })()}

          {/* Destino 2: SOS Mulher 190 */}
          {(() => {
            const destMeta = DESTINATIONS_META.sos_mulher;
            const isHovered = hoveredDestination === 'sos_mulher';
            const isSelected = selectedDestination === 'sos_mulher';
            const isCorrect = currentScenario.destinoCorreto === 'sos_mulher';

            let stateStyle = 'bg-[#1F2937] border-[#374151] hover:border-[#4B5563] hover:bg-[#283548] shadow-[0_3px_0_#151D2A] active:translate-y-[3px] active:shadow-none cursor-pointer';

            if (!hasAnswered) {
              if (isHovered) {
                stateStyle = 'bg-[#132A3D] border-[#1CB0F6] shadow-none';
              }
            } else {
              if (isCorrect) {
                if (isSelected) {
                  // Acerto do jogador: superfície escura com leve matiz verde e contorno verde
                  stateStyle = 'bg-[#16291C] border-[#22C55E] shadow-none cursor-default';
                } else {
                  // Destino prioritário indicado quando o jogador errou ou tempo encerrou: neutro com contorno verde
                  stateStyle = 'bg-[#1F2937] border-[#22C55E] shadow-none cursor-default';
                }
              } else if (isSelected && !isCorrect) {
                // Escolha incorreta do jogador: superfície escura avermelhada e contorno vermelho
                stateStyle = 'bg-[#2A1719] border-[#EF4444] shadow-none cursor-default';
              } else {
                // Não escolhido e não prioritário: neutro legível (sem opacity-50)
                stateStyle = 'bg-[#1F2937] border-[#374151] shadow-none cursor-default';
              }
            }

            return (
              <button
                ref={boxSosRef}
                type="button"
                disabled={hasAnswered}
                onClick={() => {
                  if (!justDraggedRef.current) handleSelectDestination('sos_mulher');
                }}
                className={`
                  w-full p-3.5 md:p-4 rounded-2xl border-2 transition-all duration-150 text-left flex flex-col justify-between min-h-[140px] md:min-h-[150px] min-w-0 outline-none
                  focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] focus-visible:ring-[#1CB0F6]
                  motion-reduce:transition-none motion-reduce:active:translate-y-0
                  ${stateStyle}
                `}
                aria-label="Selecionar destino SOS Mulher 190"
              >
                {/* Linha superior: Ícone aumentado em 24 px e Área de status reservada de 24 px */}
                <div className="flex items-center justify-between gap-2 mb-2 w-full">
                  <div className="w-9 h-9 rounded-xl bg-[#111827] border border-[#374151] flex items-center justify-center shrink-0 text-[#1CB0F6]">
                    <ShieldPhoneIcon className="w-6 h-6" />
                  </div>

                  {/* Área de status previamente reservada de 24 px */}
                  <div className="h-6 min-w-[24px] flex items-center justify-end shrink-0">
                    {!hasAnswered && isHovered && (
                      <span className="text-xs font-bold text-[#1CB0F6] px-2 py-0.5 rounded-lg bg-[#1CB0F6]/15 border border-[#1CB0F6]/30 animate-pulse whitespace-nowrap">
                        Soltar aqui
                      </span>
                    )}
                    {hasAnswered && isCorrect && (
                      <div className="w-6 h-6 rounded-full bg-[#22C55E] text-[#111827] flex items-center justify-center shrink-0" aria-label="Destino prioritário">
                        <Check size={14} strokeWidth={3} />
                      </div>
                    )}
                    {hasAnswered && isSelected && !isCorrect && (
                      <div className="w-6 h-6 rounded-full bg-[#EF4444] text-white flex items-center justify-center shrink-0" aria-label="Destino incorreto">
                        <X size={14} strokeWidth={3} />
                      </div>
                    )}
                    {!isHovered && !hasAnswered && (
                      <div className="w-6 h-6" aria-hidden="true" />
                    )}
                    {hasAnswered && !isCorrect && !isSelected && (
                      <div className="w-6 h-6" aria-hidden="true" />
                    )}
                  </div>
                </div>

                {/* Conteúdo textual com altura mínima reservada de 48 px para o nome no mobile */}
                <div className="mt-auto w-full">
                  <div className="min-h-[48px] md:min-h-0 flex items-start">
                    <span className="text-[16px] leading-[24px] font-extrabold text-[#F9FAFB] block">
                      {destMeta.nome}
                    </span>
                  </div>
                  <span className="text-[12px] leading-[18px] text-[#9CA3AF] block mt-0.5">
                    {destMeta.subtitulo}
                  </span>
                </div>
              </button>
            );
          })()}
        </div>

        {/* FEEDBACK INTEGRADO ABAIXO DAS CAIXAS (Sem modal) */}
        {hasAnswered && (
          <div className="p-4 md:p-5 rounded-2xl bg-[#1F2937] border-2 border-[#374151] text-left space-y-2 animate-in fade-in duration-200 mt-4">
            {/* Linha 1: Status com ícone correspondente (14 px, peso 800, caixa normal) */}
            <div className="flex items-center gap-2">
              {isTimeout ? (
                <>
                  <div className="w-6 h-6 rounded-full bg-[#EF4444] text-white flex items-center justify-center shrink-0">
                    <Clock size={14} strokeWidth={2.5} />
                  </div>
                  <span className="text-[14px] leading-tight font-extrabold text-[#EF4444]">
                    Tempo encerrado
                  </span>
                </>
              ) : selectedDestination === currentScenario.destinoCorreto ? (
                <>
                  <div className="w-6 h-6 rounded-full bg-[#22C55E] text-[#111827] flex items-center justify-center shrink-0">
                    <Check size={14} strokeWidth={3} />
                  </div>
                  <span className="text-[14px] leading-tight font-extrabold text-[#22C55E]">
                    Encaminhamento prioritário
                  </span>
                </>
              ) : (
                <>
                  <div className="w-6 h-6 rounded-full bg-[#EF4444] text-white flex items-center justify-center shrink-0">
                    <X size={14} strokeWidth={3} />
                  </div>
                  <span className="text-[14px] leading-tight font-extrabold text-[#EF4444]">
                    Canal não prioritário
                  </span>
                </>
              )}
            </div>

            {/* Linha 2: Destino informado em linha abaixo alinhada à esquerda em 14 px */}
            <p className="text-[14px] leading-[20px] font-medium text-[#9CA3AF]">
              Destino: {DESTINATIONS_META[currentScenario.destinoCorreto].nome}
            </p>

            {/* Linha 3: Justificativa pedagógica em 14/21 px, peso regular */}
            <p className="text-[14px] leading-[21px] font-normal text-[#F9FAFB]">
              {currentScenario.justificativa}
            </p>

            {/* Botão de avanço com ~16 px de distância após a explicação */}
            <div className="pt-2">
              <Button3D
                variant="triagem"
                size="md"
                fullWidth
                onClick={handleNextScenario}
                className="flex items-center justify-center gap-2"
              >
                <span>
                  {currentIndex < scenarios.length - 1 ? 'Próximo cenário' : 'Ver resultado da triagem'}
                </span>
                <ArrowRight size={16} strokeWidth={2.5} />
              </Button3D>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
