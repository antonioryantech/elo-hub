import React, { useRef, useState, useEffect, useLayoutEffect, useCallback } from 'react';
import { Download } from 'lucide-react';
import { TrailNode } from '../ui/TrailNode';
import { Button3D } from '../ui/Button3D';
import { THEME } from '../../theme/tokens';
import { HubProgressState, GameId } from '../../types/progress';
import { isGameUnlocked, getGameUnlockRequirement } from '../../state/useProgressStore';

export interface TrailMapProps {
  progress: HubProgressState;
  justCompletedGame?: GameId | null;
  onClearJustCompleted?: () => void;
  onSelectGame: (gameId: GameId) => void;
  onSelectGuide: () => void;
}

// Rastreamento em memória da última recomendação animada para nunca repetir por re-renderização
let lastAnimatedRecommendedNode: GameId | null = null;

// Silhueta monocromática do Guia de Bolso com formato natural do medalhão (estado bloqueado)
const GuideSilhouette: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => {
  const maskUrl = '/selos/Guia-de-Bolso.png';
  const maskStyle: React.CSSProperties = {
    WebkitMaskImage: `url(${maskUrl})`,
    maskImage: `url(${maskUrl})`,
    WebkitMaskSize: 'contain',
    maskSize: 'contain',
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
    WebkitMaskPosition: 'center',
    maskPosition: 'center',
  };

  return (
    <div
      className={`relative ${className} flex items-center justify-center shrink-0 select-none`}
      aria-hidden="true"
    >
      {/* Camada inferior discretamente deslocada para relevo sutil da base */}
      <div
        className="absolute inset-0 translate-y-[1.5px] pointer-events-none"
        style={{
          ...maskStyle,
          backgroundColor: '#1E2530',
        }}
      />
      {/* Camada principal monocromática da silhueta em tom neutro escuro */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          ...maskStyle,
          backgroundColor: '#374151',
        }}
      />
    </div>
  );
};

export const TrailMap: React.FC<TrailMapProps> = ({
  progress,
  justCompletedGame,
  onClearJustCompleted,
  onSelectGame,
  onSelectGuide,
}) => {
  // Desbloqueio progressivo individual de cada nó
  const isQuizUnlocked = isGameUnlocked('quiz', progress.games);
  const isEntreLinhasUnlocked = isGameUnlocked('entre-linhas', progress.games);
  const isTriagemUnlocked = isGameUnlocked('triagem', progress.games);

  // Determina o próximo jogo recomendado (primeiro não concluído entre os mini-jogos já desbloqueados)
  const getRecommendedGame = (): GameId | null => {
    if (isQuizUnlocked && !progress.games.quiz.completed) return 'quiz';
    if (isEntreLinhasUnlocked && !progress.games['entre-linhas'].completed) return 'entre-linhas';
    if (isTriagemUnlocked && !progress.games.triagem.completed) return 'triagem';
    return null;
  };

  const recommended = getRecommendedGame();
  const [selectedGame, setSelectedGame] = useState<GameId | null>(null);

  // Animação discreta do indicador apenas na primeira vez que o nó se torna recomendado
  const [shouldAnimateRecommendation, setShouldAnimateRecommendation] = useState<boolean>(() => {
    if (recommended && recommended !== lastAnimatedRecommendedNode) {
      lastAnimatedRecommendedNode = recommended;
      return true;
    }
    return false;
  });

  useEffect(() => {
    if (recommended && recommended !== lastAnimatedRecommendedNode) {
      lastAnimatedRecommendedNode = recommended;
      setShouldAnimateRecommendation(true);
    }
  }, [recommended]);

  // Estados de conclusão individual por mini-jogo persistido (critério: concluído, sem exigir 3 estrelas)
  const isQuizCompleted = Boolean(progress.games.quiz?.completed);
  const isEntreLinhasCompleted = Boolean(progress.games['entre-linhas']?.completed);
  const isTriagemCompleted = Boolean(progress.games.triagem?.completed);

  // Contagem de jogos concluídos a partir do estado de conclusão individual
  const completedGamesCount = (['quiz', 'entre-linhas', 'triagem'] as GameId[]).filter(
    (id) => progress.games[id]?.completed
  ).length;

  const isGuideUnlocked = progress.guideUnlocked;

  // Refs para medição geométrica precisa dos nós, trilha completa e cartão de chegada
  const trailContainerRef = useRef<HTMLDivElement>(null);
  const stagesContainerRef = useRef<HTMLDivElement>(null);
  const nodeRef1 = useRef<HTMLDivElement>(null);
  const nodeRef2 = useRef<HTMLDivElement>(null);
  const nodeRef3 = useRef<HTMLDivElement>(null);
  const guideCardRef = useRef<HTMLDivElement>(null);

  // Refs para os caminhos SVG a fim de animar o desenho do trecho correspondente
  const pathRef1 = useRef<SVGPathElement>(null);
  const pathRef2 = useRef<SVGPathElement>(null);
  const pathRef3 = useRef<SVGPathElement>(null);

  // Rastreamento em memória para animar cada trecho uma única vez e evitar repetição em resize
  const animatedPathsRef = useRef<{ quiz: boolean; 'entre-linhas': boolean; triagem: boolean }>({
    quiz: false,
    'entre-linhas': false,
    triagem: false,
  });

  // Coordenadas calculadas dos conectores (3 trechos)
  const [paths, setPaths] = useState<{ d1: string; d2: string; d3: string }>({
    d1: '',
    d2: '',
    d3: '',
  });

  const calculateConnectors = useCallback(() => {
    if (
      !trailContainerRef.current ||
      !nodeRef1.current ||
      !nodeRef2.current ||
      !nodeRef3.current ||
      !guideCardRef.current
    ) {
      return;
    }

    const containerRect = trailContainerRef.current.getBoundingClientRect();
    const r1 = nodeRef1.current.getBoundingClientRect();
    const r2 = nodeRef2.current.getBoundingClientRect();
    const r3 = nodeRef3.current.getBoundingClientRect();
    const rGuide = guideCardRef.current.getBoundingClientRect();

    // Nó 1 (Quiz): Centro horizontal do nó e ponto logo abaixo das estrelas
    const x1 = r1.left - containerRect.left + r1.width / 2;
    const y1 = r1.bottom - containerRect.top + 4;

    // Nó 2 (Entre Linhas): Centro horizontal e ponto logo antes do topo
    const x2 = r2.left - containerRect.left + r2.width / 2;
    const y2Top = r2.top - containerRect.top - 6;

    // Nó 2: Ponto logo abaixo das estrelas
    const y2Bottom = r2.bottom - containerRect.top + 4;

    // Nó 3 (Triagem): Centro horizontal e ponto logo antes do topo
    const x3 = r3.left - containerRect.left + r3.width / 2;
    const y3Top = r3.top - containerRect.top - 6;

    // Nó 3: Ponto logo abaixo das estrelas
    const y3Bottom = r3.bottom - containerRect.top + 4;

    // Guia de Bolso: Ponto de chegada no centro horizontal da borda superior do cartão de destino
    const guideTop = rGuide.top - containerRect.top;
    const cardLeft = rGuide.left - containerRect.left;
    const cardWidth = rGuide.width;

    // Conecta exatamente no centro da borda superior do cartão de chegada
    const xGuide = Math.round(cardLeft + cardWidth / 2);

    const dy1 = y2Top - y1;
    const dy2 = y3Top - y2Bottom;
    const dy3 = guideTop - y3Bottom;

    const d1 =
      dy1 > 0
        ? `M ${x1} ${y1} C ${x1} ${y1 + dy1 * 0.5}, ${x2} ${y1 + dy1 * 0.5}, ${x2} ${y2Top}`
        : '';
    const d2 =
      dy2 > 0
        ? `M ${x2} ${y2Bottom} C ${x2} ${y2Bottom + dy2 * 0.5}, ${x3} ${y2Bottom + dy2 * 0.5}, ${x3} ${y3Top}`
        : '';
    // Conector 3: Curva contínua, ampla e elegante entre a Triagem e o cartão do Guia de Bolso
    // Inicia no centro logo abaixo das estrelas da Triagem (x3, y3Bottom), avança em curva fluida
    // e desemboca organicamente no centro exato da borda superior do cartão do Guia de Bolso (xGuide, guideTop).
    const d3 =
      dy3 > 0
        ? `M ${x3} ${y3Bottom} C ${x3} ${y3Bottom + dy3 * 0.5}, ${xGuide} ${y3Bottom + dy3 * 0.5}, ${xGuide} ${guideTop}`
        : '';

    setPaths({ d1, d2, d3 });
  }, []);

  useLayoutEffect(() => {
    calculateConnectors();

    if (!trailContainerRef.current) return;

    // Observa mudanças dimensionais no container e elementos sem polling
    const observer = new ResizeObserver(() => {
      calculateConnectors();
    });

    observer.observe(trailContainerRef.current);
    if (nodeRef1.current) observer.observe(nodeRef1.current);
    if (nodeRef2.current) observer.observe(nodeRef2.current);
    if (nodeRef3.current) observer.observe(nodeRef3.current);
    if (guideCardRef.current) observer.observe(guideCardRef.current);

    window.addEventListener('resize', calculateConnectors);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', calculateConnectors);
    };
  }, [calculateConnectors]);

  // Animação de revelação do trecho da trilha para mini-jogo recém-concluído (duração 500ms)
  useEffect(() => {
    if (!justCompletedGame) return;

    if (animatedPathsRef.current[justCompletedGame]) {
      onClearJustCompleted?.();
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      animatedPathsRef.current[justCompletedGame] = true;
      onClearJustCompleted?.();
      return;
    }

    let targetPath: SVGPathElement | null = null;
    if (justCompletedGame === 'quiz') targetPath = pathRef1.current;
    if (justCompletedGame === 'entre-linhas') targetPath = pathRef2.current;
    if (justCompletedGame === 'triagem') targetPath = pathRef3.current;

    if (targetPath) {
      try {
        const length = targetPath.getTotalLength();
        if (length > 0) {
          animatedPathsRef.current[justCompletedGame] = true;
          targetPath.style.strokeDasharray = `${length}`;
          const anim = targetPath.animate(
            [
              { strokeDashoffset: length },
              { strokeDashoffset: 0 },
            ],
            {
              duration: 500, // 500 ms (entre 400 e 600 ms)
              easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
              fill: 'forwards',
            }
          );
          anim.onfinish = () => {
            if (targetPath) {
              targetPath.style.strokeDasharray = 'none';
              targetPath.style.strokeDashoffset = 'none';
            }
            onClearJustCompleted?.();
          };
          return;
        }
      } catch {
        // Fallback defensivo em navegadores sem suporte à animação SVG
      }
    }

    animatedPathsRef.current[justCompletedGame] = true;
    onClearJustCompleted?.();
  }, [justCompletedGame, onClearJustCompleted, paths]);

  return (
    <div
      ref={trailContainerRef}
      className="relative w-full max-w-[540px] mx-auto flex flex-col select-none py-2"
    >
      {/* Conectores Decorativos Gerados a partir do Layout Real abrangendo a trilha até o Guia */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        aria-hidden="true"
      >
        {/* Trecho 1: Quiz → Entre Linhas (Verde do Quiz quando concluído, neutro se não percorrido) */}
        {paths.d1 && (
          <path
            ref={pathRef1}
            d={paths.d1}
            fill="none"
            stroke={isQuizCompleted ? THEME.accents.quiz.main : THEME.bg.border}
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-[stroke] duration-300 ease-out motion-reduce:transition-none"
          />
        )}
        {/* Trecho 2: Entre Linhas → Triagem (Roxo do Entre Linhas quando concluído, neutro se não percorrido) */}
        {paths.d2 && (
          <path
            ref={pathRef2}
            d={paths.d2}
            fill="none"
            stroke={isEntreLinhasCompleted ? THEME.accents.entreLinhas.main : THEME.bg.border}
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-[stroke] duration-300 ease-out motion-reduce:transition-none"
          />
        )}
        {/* Trecho 3: Triagem → Guia de Bolso (Azul da Triagem quando concluída, neutro se não percorrido) */}
        {paths.d3 && (
          <path
            ref={pathRef3}
            d={paths.d3}
            fill="none"
            stroke={isTriagemCompleted ? THEME.accents.triagem.main : THEME.bg.border}
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-[stroke] duration-300 ease-out motion-reduce:transition-none"
          />
        )}
      </svg>

      {/* Contêiner das 3 Etapas Integradas */}
      <div ref={stagesContainerRef} className="relative z-10 w-full space-y-10">
        {/* ================= ETAPA 1: QUIZ ================= */}
        {/* Nó à esquerda, identificação e objetivo à direita */}
        <div className="pt-7 flex flex-row items-center gap-4 md:gap-6">
          <div ref={nodeRef1} id="tour-target-quiz" className="w-[104px] shrink-0 flex flex-col items-center">
            <TrailNode
              id="quiz"
              name="Quiz"
              iconType="quiz"
              variant="quiz"
              stars={progress.games.quiz.stars}
              isCompleted={progress.games.quiz.completed}
              isLocked={!isQuizUnlocked}
              lockRequirementText={getGameUnlockRequirement('quiz')}
              isRecommended={recommended === 'quiz'}
              isSelected={selectedGame === 'quiz'}
              shouldAnimateRecommendation={recommended === 'quiz' && shouldAnimateRecommendation}
              onClick={() => onSelectGame('quiz')}
              onHoverChange={(hovered) => setSelectedGame(hovered ? 'quiz' : null)}
            />
          </div>

          <div className="flex-1 min-w-0 text-left">
            <span className="text-[12px] leading-[16px] font-semibold text-[#9CA3AF] block">
              Seção 1 · Selo Compreender
            </span>
            <h2 className="text-[17px] leading-[24px] md:text-[18px] md:leading-[26px] font-extrabold text-[#F9FAFB] mt-1.5">
              Reconhecer os tipos de violência
            </h2>
          </div>
        </div>

        {/* ================= ETAPA 2: ENTRE LINHAS ================= */}
        {/* Identificação e objetivo à esquerda, Nó à direita (ordem no DOM preservada) */}
        <div className="pt-7 flex flex-row-reverse items-center justify-between md:justify-start gap-4 md:gap-6">
          <div ref={nodeRef2} className="w-[104px] shrink-0 flex flex-col items-center">
            <TrailNode
              id="entre-linhas"
              name="Entre Linhas"
              iconType="chat"
              variant="entreLinhas"
              stars={progress.games['entre-linhas'].stars}
              isCompleted={progress.games['entre-linhas'].completed}
              isLocked={!isEntreLinhasUnlocked}
              lockRequirementText={getGameUnlockRequirement('entre-linhas')}
              isRecommended={recommended === 'entre-linhas'}
              isSelected={selectedGame === 'entre-linhas'}
              shouldAnimateRecommendation={recommended === 'entre-linhas' && shouldAnimateRecommendation}
              onClick={() => onSelectGame('entre-linhas')}
              onHoverChange={(hovered) => setSelectedGame(hovered ? 'entre-linhas' : null)}
            />
          </div>

          <div className="flex-1 md:flex-initial min-w-0 text-left">
            <span className="text-[12px] leading-[16px] font-semibold text-[#9CA3AF] block">
              Seção 2 · Selo Acolher
            </span>
            <h2 className="text-[17px] leading-[24px] md:text-[18px] md:leading-[26px] font-extrabold text-[#F9FAFB] mt-1.5">
              Praticar escuta sem julgamento
            </h2>
            {!isEntreLinhasUnlocked && (
              <span className="text-[12px] leading-[16px] font-semibold text-[#9CA3AF] block mt-1">
                Conclua o Quiz para liberar
              </span>
            )}
          </div>
        </div>

        {/* ================= ETAPA 3: TRIAGEM ================= */}
        {/* Nó à esquerda, identificação e objetivo à direita */}
        <div className="pt-7 flex flex-row items-center gap-4 md:gap-6">
          <div ref={nodeRef3} className="w-[104px] shrink-0 flex flex-col items-center">
            <TrailNode
              id="triagem"
              name="Triagem"
              iconType="triage"
              variant="triagem"
              stars={progress.games.triagem.stars}
              isCompleted={progress.games.triagem.completed}
              isLocked={!isTriagemUnlocked}
              lockRequirementText={getGameUnlockRequirement('triagem')}
              isRecommended={recommended === 'triagem'}
              isSelected={selectedGame === 'triagem'}
              shouldAnimateRecommendation={recommended === 'triagem' && shouldAnimateRecommendation}
              onClick={() => onSelectGame('triagem')}
              onHoverChange={(hovered) => setSelectedGame(hovered ? 'triagem' : null)}
            />
          </div>

          <div className="flex-1 min-w-0 text-left">
            <span className="text-[12px] leading-[16px] font-semibold text-[#9CA3AF] block">
              Seção 3 · Selo Encaminhar
            </span>
            <h2 className="text-[17px] leading-[24px] md:text-[18px] md:leading-[26px] font-extrabold text-[#F9FAFB] mt-1.5">
              Acionar os canais adequados
            </h2>
            {!isTriagemUnlocked && (
              <span className="text-[12px] leading-[16px] font-semibold text-[#9CA3AF] block mt-1">
                Conclua o Entre Linhas para liberar
              </span>
            )}
          </div>
        </div>
      </div>

      {/* ================= CARTÃO DE CHEGADA: GUIA DE BOLSO ================= */}
      {/* Destino final da trilha: intervalo intencional (96px desktop / 64px mobile) percorrido pelo conector azul */}
      <div
        id="tour-target-guide"
        ref={guideCardRef}
        className={`relative z-10 w-full mt-16 md:mt-24 rounded-2xl md:rounded-[20px] overflow-hidden flex flex-col text-left transition-[border-color,background-color] duration-300 ${
          isGuideUnlocked
            ? 'p-5 md:p-6 bg-[#131B2A] border border-[#223049]'
            : 'p-5 md:p-6 bg-[#1F2937]/90 border border-[#374151]'
        }`}
      >
        {isGuideUnlocked ? (
          <>
            {/* Faixa decorativa superior de 3px em gradiente verde → violeta → azul */}
            <div
              className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#58CC02] via-[#CE82FF] to-[#1CB0F6]"
              aria-hidden="true"
            />

            {/* Cabeçalho do Cartão Liberado: Selo dourado oficial + Título + 3 pontos + Chip de status */}
            <div className="flex items-center gap-3.5 sm:gap-4">
              <div
                className="w-[58px] h-[58px] sm:w-[66px] sm:h-[66px] shrink-0 flex items-center justify-center select-none"
                aria-hidden="true"
              >
                <img
                  src="/selos/Guia-de-Bolso.png"
                  alt="Selo oficial do Guia de Bolso"
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain pointer-events-none drop-shadow-[0_4px_12px_rgba(255,200,0,0.28)]"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-[19px] sm:text-[21px] font-bold text-white tracking-tight leading-snug">
                    Guia de Bolso
                  </h3>
                  <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                    <span className="w-2 h-2 rounded-full bg-[#58CC02]" />
                    <span className="w-2 h-2 rounded-full bg-[#CE82FF]" />
                    <span className="w-2 h-2 rounded-full bg-[#1CB0F6]" />
                  </div>
                </div>

                <div className="mt-1">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#183428] border border-[#26533D] text-[#86EFAC] text-[12px] sm:text-[13px] font-semibold">
                    <span
                      className="w-3.5 h-3.5 rounded-full bg-[#4ADE80] flex items-center justify-center text-[#131B2A] shrink-0"
                      aria-hidden="true"
                    >
                      <svg
                        className="w-2.5 h-2.5"
                        viewBox="0 0 12 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M2.5 6.5L4.8 8.8L9.5 3.5" />
                      </svg>
                    </span>
                    <span>Trilha concluída</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Texto de Apoio */}
            <p className="mt-3.5 text-[14px] sm:text-[15px] leading-[22px] font-normal text-[#94A3B8]">
              Seu guia está disponível para consulta e download.
            </p>

            {/* Ação Principal: Botão instigante com relevo tátil, shimmer fluido e microanimação de download */}
            <div className="relative mt-4 group">
              {/* Halo difuso dinâmico ao redor do botão */}
              <div
                className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#58CC02]/20 via-[#CE82FF]/25 to-[#1CB0F6]/30 blur-md opacity-70 group-hover:opacity-100 transition-opacity duration-300 animate-button-aura pointer-events-none"
                aria-hidden="true"
              />

              <button
                type="button"
                onClick={onSelectGuide}
                aria-label="Abrir Guia de Bolso"
                className="relative w-full overflow-hidden flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl font-bold text-[15px] sm:text-[16px] text-[#0F172A] bg-[#F8FAFC] border-b-[4px] border-[#CBD5E1] shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:bg-white hover:border-[#94A3B8] hover:shadow-[0_4px_18px_rgba(28,176,246,0.25)] active:translate-y-[2px] active:border-b-[2px] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1CB0F6]"
              >
                {/* Efeito shimmer perolado cruzando o botão */}
                <div
                  className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/70 to-transparent pointer-events-none animate-btn-shimmer"
                  aria-hidden="true"
                />

                <span className="relative z-10 font-extrabold tracking-wide">Abrir Guia de Bolso</span>

                {/* Ícone de download com microanimação de bounce e translação no hover */}
                <div className="relative z-10 animate-download-bounce">
                  <Download
                    size={19}
                    strokeWidth={2.4}
                    className="text-[#0F172A] shrink-0 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Cabeçalho do Cartão Bloqueado */}
            <div className="flex items-center gap-3.5 mb-3.5">
              <div className="w-12 h-12 shrink-0 flex items-center justify-center select-none">
                <GuideSilhouette className="w-12 h-12" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-[18px] leading-[24px] md:text-[19px] md:leading-[26px] font-extrabold tracking-tight text-[#F9FAFB]">
                  Guia de Bolso
                </h3>
                <span className="text-[13px] leading-[18px] md:text-[14px] md:leading-[20px] font-bold block mt-0.5 text-[#9CA3AF]">
                  Disponível após concluir os 3 jogos
                </span>
              </div>
            </div>

            <p className="text-[14px] leading-[21px] text-[#9CA3AF]">
              Conclua os três mini-jogos para liberar o Guia para consulta e download. Você pode cometer erros: não precisa obter três estrelas.
            </p>

            <div className="mt-4 pt-3.5 border-t border-[#374151]/80 flex items-center justify-between">
              <span className="text-[14px] leading-[21px] font-semibold text-[#F9FAFB]">
                {completedGamesCount} de 3 jogos concluídos
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
