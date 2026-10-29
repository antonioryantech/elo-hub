import React, { useEffect, useRef, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button3D } from '../ui/Button3D';

export interface HubTourProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

interface TourStep {
  title: string;
  stepNumberText: string;
  accentColor: string;
  body: string;
  targetId: string;
  targetShape: 'circle' | 'rounded-rect';
  preferredPlacement: 'top' | 'bottom';
}

const TOUR_STEPS: TourStep[] = [
  {
    title: 'Jornada na Trilha',
    stepNumberText: '1 de 3',
    accentColor: '#58CC02',
    body: 'Avanço gradual: Quiz → Entre Linhas → Triagem. Cada jogo concluído libera o próximo.',
    targetId: 'trail-node-quiz',
    targetShape: 'circle',
    preferredPlacement: 'bottom',
  },
  {
    title: 'Estrelas e Selos',
    stepNumberText: '2 de 3',
    accentColor: '#FFC800',
    body: 'Indicam seu progresso e aprofundamento em cada tema, sem competição. O avanço não exige pontuação máxima.',
    targetId: 'tour-target-stars-badges',
    targetShape: 'rounded-rect',
    preferredPlacement: 'bottom',
  },
  {
    title: 'Guia de Bolso',
    stepNumberText: '3 de 3',
    accentColor: '#FFC800',
    body: 'Ao concluir os 3 jogos da trilha, este guia é liberado para consulta e download dos canais de apoio.',
    targetId: 'tour-target-guide',
    targetShape: 'rounded-rect',
    preferredPlacement: 'top',
  },
];

interface CutoutGeometry {
  x: number;
  y: number;
  width: number;
  height: number;
  radius: number;
}

interface CalloutPosition {
  top: number;
  left: number;
  width: number;
  arrowLeft?: number;
  arrowTop?: number;
  placement: 'top' | 'bottom' | 'left';
}

export const HubTour: React.FC<HubTourProps> = ({
  isOpen,
  onClose,
  onComplete,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [cutout, setCutout] = useState<CutoutGeometry | null>(null);
  const [calloutPos, setCalloutPos] = useState<CalloutPosition | null>(null);

  const calloutRef = useRef<HTMLDivElement>(null);
  const primaryActionRef = useRef<HTMLButtonElement>(null);

  // Reinicia para o passo inicial sempre que aberto
  useEffect(() => {
    if (isOpen) {
      setCurrentStep(0);
    }
  }, [isOpen]);

  // Atualização geométrica da chamada contextual ancorada ao elemento alvo
  const updateGeometry = useCallback(() => {
    if (!isOpen) return;

    const step = TOUR_STEPS[currentStep];
    const el = document.getElementById(step.targetId);

    const vw = typeof window !== 'undefined' ? window.innerWidth : 1024;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 768;
    const isMobile = vw < 768;
    // Largura compacta: até 280px no desktop e com margens de pelo menos 16px no mobile
    const calloutWidth = isMobile ? Math.min(270, vw - 32) : 280;

    if (!el) {
      setCutout(null);
      setCalloutPos({
        top: Math.max(80, Math.round(vh / 2 - 60)),
        left: Math.max(16, Math.round((vw - calloutWidth) / 2)),
        width: calloutWidth,
        arrowLeft: Math.round(calloutWidth / 2),
        placement: 'bottom',
      });
      return;
    }

    const r = el.getBoundingClientRect();
    const isCircle = step.targetShape === 'circle';
    const padding = isCircle ? 5 : 5;

    let x: number, y: number, width: number, height: number, radius: number;

    if (isCircle) {
      const diameter = Math.max(r.width, r.height) + padding * 2;
      const centerX = r.left + r.width / 2;
      const centerY = r.top + r.height / 2;
      x = centerX - diameter / 2;
      y = centerY - diameter / 2;
      width = diameter;
      height = diameter;
      radius = diameter / 2;
    } else {
      x = r.left - padding;
      y = r.top - padding;
      width = r.width + padding * 2;
      height = r.height + padding * 2;
      // Concentricidade com border-radius do cartão (rounded-2xl = 16px + 5px padding = 21px)
      radius = step.targetId === 'tour-target-guide' ? 21 : 14;
    }

    setCutout({ x, y, width, height, radius });

    const estimatedHeight = calloutRef.current?.offsetHeight || 116;
    const targetCenterX = x + width / 2;
    const spacing = 10;
    const topSafe = 64; // TopBar fixa
    const bottomNav = document.querySelector('nav[aria-label="Navegação móvel"]');
    const navHeight = isMobile && bottomNav ? bottomNav.getBoundingClientRect().height : (isMobile ? 74 : 0);
    const bottomSafe = isMobile ? navHeight + 12 : 20;

    let placement: 'top' | 'bottom' | 'left' = step.preferredPlacement;
    let top: number;
    let left: number;
    let arrowLeft: number | undefined;
    let arrowTop: number | undefined;

    // Etapa 1 (Quiz): Posicionamento refinado para evitar cobrir conector e Etapa 2
    if (step.targetId === 'trail-node-quiz') {
      if (!isMobile) {
        // Desktop: Posiciona à ESQUERDA do nó do Quiz, no espaço vazio entre a barra lateral e o mapa
        placement = 'left';
        left = x - calloutWidth - 14;
        if (left >= 260) {
          top = y + (height - estimatedHeight) / 2;
          top = Math.max(topSafe, Math.min(vh - bottomSafe - estimatedHeight, top));
          arrowTop = Math.round(estimatedHeight / 2);
        } else {
          placement = 'bottom';
          left = Math.max(16, Math.min(vw - calloutWidth - 16, targetCenterX - calloutWidth / 2));
          top = y + height + spacing;
          arrowLeft = Math.max(20, Math.min(calloutWidth - 20, targetCenterX - left));
        }
      } else {
        // Mobile: Desloca o popover para a DIREITA do Quiz (abaixo do texto da Seção 1)
        // Isso preserva totalmente o nome do Quiz, estrelas, o conector e o texto da Etapa 2 à esquerda!
        placement = 'bottom';
        left = Math.min(vw - calloutWidth - 16, Math.max(16, targetCenterX + 16));
        top = y + height + 6;
        arrowLeft = Math.max(20, Math.min(calloutWidth - 20, targetCenterX - left));
      }
    } else if (placement === 'bottom') {
      top = y + height + spacing;
      left = targetCenterX - calloutWidth / 2;
      left = Math.max(16, Math.min(vw - calloutWidth - 16, left));
      arrowLeft = Math.max(20, Math.min(calloutWidth - 20, targetCenterX - left));
    } else {
      // placement === 'top' (Etapa 3 - Guia de Bolso)
      top = y - spacing - estimatedHeight;
      left = targetCenterX - calloutWidth / 2;
      left = Math.max(16, Math.min(vw - calloutWidth - 16, left));
      arrowLeft = Math.max(20, Math.min(calloutWidth - 20, targetCenterX - left));
    }

    // Trava de segurança nos limites da viewport para posicionamentos verticais
    if (placement !== 'left') {
      top = Math.max(topSafe, Math.min(vh - bottomSafe - estimatedHeight, top));
    }

    setCalloutPos({
      top,
      left,
      width: calloutWidth,
      arrowLeft,
      arrowTop,
      placement,
    });
  }, [isOpen, currentStep]);

  // Posiciona o alvo na tela antes de apresentar a dica (respeitando prefers-reduced-motion)
  useEffect(() => {
    if (!isOpen) return;

    const step = TOUR_STEPS[currentStep];
    const el = document.getElementById(step.targetId);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (step.targetId === 'trail-node-quiz') {
      // Etapa 1: rola suavemente a trilha para o topo inicial
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    } else if (step.targetId === 'tour-target-guide' && el) {
      // Etapa 3: rola garantindo que o cartão do Guia fique INTEIRAMENTE visível acima da barra móvel
      const isMobile = window.innerWidth < 768;
      const bottomNav = document.querySelector('nav[aria-label="Navegação móvel"]');
      const navHeight = isMobile && bottomNav ? bottomNav.getBoundingClientRect().height : (isMobile ? 74 : 0);
      const bottomMargin = isMobile ? navHeight + 16 : 24;

      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const desiredBottom = vh - bottomMargin;
      const delta = r.bottom - desiredBottom;

      if (Math.abs(delta) > 4) {
        window.scrollBy({
          top: delta,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      }
    }

    updateGeometry();
    const timer1 = setTimeout(updateGeometry, 100);
    const timer2 = setTimeout(updateGeometry, 280);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [isOpen, currentStep, updateGeometry]);

  // Sincronização contínua com redimensionamento e rolagem
  useEffect(() => {
    if (!isOpen) return;

    let rafId: number;
    const handleScrollOrResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateGeometry);
    };

    window.addEventListener('resize', handleScrollOrResize, { passive: true });
    window.addEventListener('scroll', handleScrollOrResize, { passive: true, capture: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleScrollOrResize);
      window.removeEventListener('scroll', handleScrollOrResize, true);
    };
  }, [isOpen, updateGeometry]);

  // Foco no botão principal ao avançar de etapa
  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      primaryActionRef.current?.focus();
    }, 80);
    return () => clearTimeout(timer);
  }, [isOpen, currentStep]);

  // Teclado: Escape fecha o tour; Setas direita/esquerda navegam
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight' && currentStep < TOUR_STEPS.length - 1) {
        setCurrentStep((prev) => prev + 1);
      } else if (e.key === 'ArrowLeft' && currentStep > 0) {
        setCurrentStep((prev) => prev - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentStep, onClose]);

  if (!isOpen) return null;

  const step = TOUR_STEPS[currentStep];
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === TOUR_STEPS.length - 1;

  const handleNext = () => {
    if (isLastStep) {
      onComplete();
    } else {
      setCurrentStep((prev) => Math.min(TOUR_STEPS.length - 1, prev + 1));
    }
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(0, prev - 1));
  };

  return (
    <div
      role="region"
      aria-label="Tutorial contextual do Hub"
      className="fixed inset-0 z-50 select-none"
    >
      {/* Leitor de tela: anúncio acessível da etapa atual */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {`Etapa ${step.stepNumberText}: ${step.title}. ${step.body}`}
      </div>

      {/* 1. Máscara SVG: escurece a interface moderadamente (60%), mantendo o elemento real 100% nítido (sem desfoque) */}
      <svg
        className="fixed inset-0 w-full h-full pointer-events-auto z-40 select-none"
        aria-hidden="true"
        onClick={onClose}
      >
        <defs>
          <mask id="hub-tour-spotlight-mask">
            <rect x="0" y="0" width="100%" height="100%" fill="white" />
            {cutout && (
              <rect
                x={cutout.x}
                y={cutout.y}
                width={cutout.width}
                height={cutout.height}
                rx={cutout.radius}
                ry={cutout.radius}
                fill="black"
              />
            )}
          </mask>
        </defs>
        <rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          fill="rgba(10, 15, 26, 0.60)"
          mask="url(#hub-tour-spotlight-mask)"
        />
      </svg>

      {/* 2. Contorno externo de destaque, discreto e claramente separado (sem segunda borda duplicada ou glow) */}
      {cutout && (
        <div
          className="fixed pointer-events-none z-40 transition-all duration-150 motion-reduce:transition-none"
          style={{
            left: cutout.x,
            top: cutout.y,
            width: cutout.width,
            height: cutout.height,
            borderRadius: cutout.radius,
            border: `1.5px solid ${step.accentColor}`,
          }}
          aria-hidden="true"
        />
      )}

      {/* 3. Popover Contextual Compacto ligado ao alvo */}
      {calloutPos && (
        <div
          ref={calloutRef}
          onClick={(e) => e.stopPropagation()}
          className="fixed z-50 bg-[#1F2937] border border-[#374151] rounded-xl p-3 shadow-xl flex flex-col text-left select-none animate-in fade-in-50 zoom-in-95 duration-150 motion-reduce:animate-none"
          style={{
            top: calloutPos.top,
            left: calloutPos.left,
            width: calloutPos.width,
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
          }}
        >
          {/* Indicador visual sutil em formato de seta apontando para o alvo */}
          {calloutPos.placement === 'bottom' && (
            <div
              className="absolute -top-1.5 w-3 h-1.5 pointer-events-none"
              style={{ left: `${calloutPos.arrowLeft}px`, transform: 'translateX(-50%)' }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 12 6" className="w-3 h-1.5 block">
                <path
                  d="M 0 6 L 6 0 L 12 6 Z"
                  fill="#1F2937"
                  stroke="#374151"
                  strokeWidth="1.2"
                />
                <rect x="0.5" y="5" width="11" height="1" fill="#1F2937" />
              </svg>
            </div>
          )}

          {calloutPos.placement === 'top' && (
            <div
              className="absolute -bottom-1.5 w-3 h-1.5 pointer-events-none"
              style={{ left: `${calloutPos.arrowLeft}px`, transform: 'translateX(-50%)' }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 12 6" className="w-3 h-1.5 block">
                <path
                  d="M 0 0 L 6 6 L 12 0 Z"
                  fill="#1F2937"
                  stroke="#374151"
                  strokeWidth="1.2"
                />
                <rect x="0.5" y="0" width="11" height="1" fill="#1F2937" />
              </svg>
            </div>
          )}

          {calloutPos.placement === 'left' && (
            <div
              className="absolute -right-1.5 w-1.5 h-3 pointer-events-none"
              style={{ top: `${calloutPos.arrowTop}px`, transform: 'translateY(-50%)' }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 6 12" className="w-1.5 h-3 block">
                <path
                  d="M 0 0 L 6 6 L 0 12 Z"
                  fill="#1F2937"
                  stroke="#374151"
                  strokeWidth="1.2"
                />
                <rect x="0" y="0.5" width="1" height="11" fill="#1F2937" />
              </svg>
            </div>
          )}

          {/* Cabeçalho enxuto: Indicador de etapa único à esquerda e Saída única à direita */}
          <div className="flex items-center justify-between pb-1">
            <span className="text-xs font-bold tracking-wider text-[#9CA3AF] uppercase">
              {step.stepNumberText}
            </span>

            <button
              type="button"
              onClick={onClose}
              className="text-[11.5px] font-semibold text-[#9CA3AF] hover:text-[#F9FAFB] transition-colors cursor-pointer py-0.5 px-1.5 -mr-1 rounded outline-none focus-visible:ring-1 focus-visible:ring-[#58CC02]"
              aria-label="Pular apresentação do Hub"
            >
              Pular
            </button>
          </div>

          {/* Hierarquia curta: Título e Texto condensado de orientação */}
          <div>
            <h3 className="text-[13.5px] md:text-[14px] font-extrabold text-[#F9FAFB] tracking-tight leading-snug">
              {step.title}
            </h3>

            <p className="text-[12px] leading-[17px] text-[#D1D5DB] mt-0.5">
              {step.body}
            </p>
          </div>

          {/* Rodapé de Ações: Navegação anterior / próximo / ação final */}
          <div className="flex items-center justify-between pt-2 mt-1 border-t border-[#374151]/50">
            <div>
              {!isFirstStep ? (
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Passo anterior"
                  className="min-h-[30px] px-2 py-0.5 rounded-lg bg-[#111827] border border-[#374151] hover:border-[#4B5563] text-[#D1D5DB] hover:text-[#F9FAFB] flex items-center gap-1 text-[11.5px] font-bold transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#58CC02]"
                >
                  <ChevronLeft size={13} strokeWidth={2.5} />
                  <span>Anterior</span>
                </button>
              ) : (
                <span className="w-1" aria-hidden="true" />
              )}
            </div>

            <div>
              {isLastStep ? (
                <Button3D
                  ref={primaryActionRef}
                  variant="quiz"
                  size="sm"
                  pulse={true}
                  onClick={handleNext}
                  className="px-2.5 py-1 text-[12px]"
                >
                  Começar a trilha
                </Button3D>
              ) : (
                <Button3D
                  ref={primaryActionRef}
                  variant="quiz"
                  size="sm"
                  onClick={handleNext}
                  className="flex items-center gap-0.5 px-2.5 py-1 text-[12px]"
                >
                  <span>Próximo</span>
                  <ChevronRight size={13} strokeWidth={2.5} />
                </Button3D>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
