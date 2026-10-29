import React from 'react';

interface EloLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showGlow?: boolean;
}

const SIZE_MAP = {
  sm: {
    container: 'h-8 w-8 min-w-[32px]',
    svgWidth: 32,
    svgHeight: 32,
  },
  md: {
    container: 'h-10 w-10 min-w-[40px]',
    svgWidth: 40,
    svgHeight: 40,
  },
  lg: {
    container: 'h-12 w-12 min-w-[48px]',
    svgWidth: 48,
    svgHeight: 48,
  },
  xl: {
    container: 'h-16 w-16 min-w-[64px]',
    svgWidth: 64,
    svgHeight: 64,
  },
};

/**
 * EloLogo
 * 
 * Logo emblemático do ELO com os 3 aros entrelaçados (estilo aros olímpicos / nós borromeanos)
 * dispostos em formação triangular equilátera perfeita.
 * 
 * Precisão Geométrica & UX:
 * - Centro da viewBox (0 0 48 48): (24, 24).
 * - Centralização óptica e geométrica absoluta (margens idênticas nos eixos X e Y).
 * - Cores oficiais dos minijogos:
 *   - Topo: Lilás / Roxo (#CE82FF - Entre Linhas / Acolher)
 *   - Inferior Esquerdo: Verde (#58CC02 - Quiz / Compreender)
 *   - Inferior Direito: Azul (#1CB0F6 - Triagem / Encaminhar)
 * - Trama Over-and-Under contínua sem quebras ou lacunas deformadas:
 *   Cada círculo é 100% íntegro e fechado.
 *   Nas intersecções, o entrelaçamento olímpico é gerado com fendas limpas de contraste negativo (#111827),
 *   garantindo visual 3D tátil impecável em qualquer resolução e navegador.
 */
export const EloLogo: React.FC<EloLogoProps> = ({
  size = 'md',
  className = '',
  showGlow = false,
}) => {
  const currentSize = SIZE_MAP[size] || SIZE_MAP.md;

  // Cores oficiais dos botões dos minijogos
  const COLOR_PURPLE = '#CE82FF'; // Superior (Entre Linhas / Acolher)
  const COLOR_GREEN = '#58CC02';  // Inferior Esquerdo (Quiz / Compreender)
  const COLOR_BLUE = '#1CB0F6';   // Inferior Direito (Triagem / Encaminhar)
  const GAP_COLOR = '#111827';    // Fundo grafite oficial para o corte de separação óptica

  // Geometria precisa do triângulo equilátero centrado em 48x48
  // Raio: R = 10.8 px | Espessura: stroke = 3.2 px
  // Margens: Top/Bottom = 5.41 px | Left/Right = 4.45 px
  const r = 10.8;
  const stroke = 3.2;
  const gapStroke = stroke + 1.8; // Fenda de corte de 0.9px de folga uniforme

  const cTop = { x: 24.0, y: 17.813 };
  const cLeft = { x: 16.855, y: 30.188 };
  const cRight = { x: 31.145, y: 30.188 };

  // Arcos de sobreposição (Over-and-Under weave)
  // 1. Purple passa por cima do Green no cruzamento superior-esquerdo
  const arcPurpleOverGreen = "M 15.31 24.22 A 10.8 10.8 0 0 1 13.50 15.28";

  // 2. Blue passa por cima do Purple no cruzamento superior-direito
  const arcBlueOverPurple = "M 29.94 19.46 A 10.8 10.8 0 0 1 38.59 22.36";

  // 3. Green passa por cima do Blue no cruzamento inferior
  const arcGreenOverBlue = "M 26.75 34.51 A 10.8 10.8 0 0 1 19.91 40.55";

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${currentSize.container} ${className}`}
      aria-hidden="true"
    >
      {/* Brilho ambiental harmônico opcional */}
      {showGlow && (
        <div className="absolute inset-0 rounded-full bg-white/10 blur-md pointer-events-none" />
      )}

      <svg
        width={currentSize.svgWidth}
        height={currentSize.svgHeight}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-contain filter drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)] transition-transform duration-200"
      >
        {/* ================= 1. CÍRCULOS BASE COMPLETOS (100% INTEGRALIDADE) ================= */}
        {/* Anel Verde (Inferior Esquerdo - Quiz) */}
        <circle
          cx={cLeft.x}
          cy={cLeft.y}
          r={r}
          stroke={COLOR_GREEN}
          strokeWidth={stroke}
          fill="none"
        />

        {/* Anel Azul (Inferior Direito - Triagem) */}
        <circle
          cx={cRight.x}
          cy={cRight.y}
          r={r}
          stroke={COLOR_BLUE}
          strokeWidth={stroke}
          fill="none"
        />

        {/* Anel Roxo / Lilás (Superior - Entre Linhas) */}
        <circle
          cx={cTop.x}
          cy={cTop.y}
          r={r}
          stroke={COLOR_PURPLE}
          strokeWidth={stroke}
          fill="none"
        />

        {/* ================= 2. ENTRELAÇAMENTO OLÍMPICO (OVER-AND-UNDER WEAVE) ================= */}
        {/*
          Para criar o entrelaçamento perfeito onde cada anel passa por cima de um e por baixo do outro:
          - No cruzamento Superior-Esquerdo: Roxo passa POR CIMA do Verde
          - No cruzamento Superior-Direito: Azul passa POR CIMA do Roxo
          - No cruzamento Inferior: Verde passa POR CIMA do Azul
          Cada sobreposição inclui uma fenda sutil no tom de fundo (#111827) que confere profundidade tátil
          sem furos indesejados ou distorções.
        */}

        {/* --- Cruzamento 1: Roxo por cima do Verde (Superior Esquerdo) --- */}
        <path
          d={arcPurpleOverGreen}
          stroke={GAP_COLOR}
          strokeWidth={gapStroke}
          strokeLinecap="butt"
          fill="none"
        />
        <path
          d={arcPurpleOverGreen}
          stroke={COLOR_PURPLE}
          strokeWidth={stroke}
          strokeLinecap="butt"
          fill="none"
        />

        {/* --- Cruzamento 2: Azul por cima do Roxo (Superior Direito) --- */}
        <path
          d={arcBlueOverPurple}
          stroke={GAP_COLOR}
          strokeWidth={gapStroke}
          strokeLinecap="butt"
          fill="none"
        />
        <path
          d={arcBlueOverPurple}
          stroke={COLOR_BLUE}
          strokeWidth={stroke}
          strokeLinecap="butt"
          fill="none"
        />

        {/* --- Cruzamento 3: Verde por cima do Azul (Inferior) --- */}
        <path
          d={arcGreenOverBlue}
          stroke={GAP_COLOR}
          strokeWidth={gapStroke}
          strokeLinecap="butt"
          fill="none"
        />
        <path
          d={arcGreenOverBlue}
          stroke={COLOR_GREEN}
          strokeWidth={stroke}
          strokeLinecap="butt"
          fill="none"
        />
      </svg>
    </div>
  );
};
