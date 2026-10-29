import React from 'react';
import { Star, Check, Lock } from 'lucide-react';
import { THEME, AccentType } from '../../theme/tokens';

export interface TrailNodeProps {
  id: string;
  name: string; // "Quiz", "Entre Linhas", "Triagem"
  iconType: 'quiz' | 'chat' | 'triage' | 'guide';
  variant: AccentType;
  stars: number; // 0 a 3
  isCompleted: boolean;
  isLocked?: boolean;
  lockRequirementText?: string;
  isRecommended: boolean;
  isSelected?: boolean;
  shouldAnimateRecommendation?: boolean;
  onClick: () => void;
  onHoverChange?: (hovered: boolean) => void;
}

// Ícones unificados: desenho linear, traço 2.5, pontas arredondadas e ocupação visual equivalente
const renderTrailIcon = (type: 'quiz' | 'chat' | 'triage' | 'guide') => {
  const iconClasses = 'w-8 h-8 md:w-9 md:h-9 text-[#111827] transition-transform duration-200 group-hover:scale-110 motion-reduce:group-hover:scale-100';

  switch (type) {
    case 'quiz':
      // Interrogação dentro de um círculo com traço 2.5
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={iconClasses}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9.5" />
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      );

    case 'chat':
      // Balão de conversa com três pontos
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={iconClasses}
          aria-hidden="true"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          <circle cx="8" cy="10" r="1.2" fill="#111827" stroke="none" />
          <circle cx="12" cy="10" r="1.2" fill="#111827" stroke="none" />
          <circle cx="16" cy="10" r="1.2" fill="#111827" stroke="none" />
        </svg>
      );

    case 'triage':
      // Duas setas horizontais em sentidos opostos, representando encaminhamento
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={iconClasses}
          aria-hidden="true"
        >
          <path d="M15 4l5 4-5 4" />
          <path d="M4 8h16" />
          <path d="M9 20l-5-4 5-4" />
          <path d="M20 16H4" />
        </svg>
      );

    case 'guide':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={iconClasses}
          aria-hidden="true"
        >
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
          <path d="M6 6h10" />
          <path d="M6 10h10" />
        </svg>
      );
  }
};

export const TrailNode: React.FC<TrailNodeProps> = ({
  id,
  name,
  iconType,
  variant,
  stars,
  isCompleted,
  isLocked = false,
  lockRequirementText,
  isRecommended,
  isSelected = false,
  shouldAnimateRecommendation = false,
  onClick,
  onHoverChange,
}) => {
  const accent = THEME.accents[variant];

  // Controle local de hover e foco estritamente sobre os botões do mini-jogo (nó circular ou balão)
  const [isHovered, setIsHovered] = React.useState(false);
  const [isFocused, setIsFocused] = React.useState(false);

  const handleMouseEnter = () => {
    if (isLocked) return;
    setIsHovered(true);
    onHoverChange?.(true);
  };

  const handleMouseLeave = () => {
    if (isLocked) return;
    setIsHovered(false);
    onHoverChange?.(false);
  };

  const handleFocus = () => {
    if (isLocked) return;
    setIsFocused(true);
    onHoverChange?.(true);
  };

  const handleBlur = () => {
    if (isLocked) return;
    setIsFocused(false);
    onHoverChange?.(false);
  };

  // Regra de ativação:
  // - Quando concluído (opção 'Melhorar'): a animação e o balão SÓ aparecem ao passar o mouse ou focar
  //   diretamente sobre os botões do mini-jogo, e NUNCA na área toda ao redor (ex: texto do cartão ou trilha).
  // - Quando ainda não concluído (opção 'Começar'): o nó recomendado permanece ativo por padrão para guiar
  //   o jogador na trilha sequencial, ou ao ser focado/hovered.
  const isDirectlyActive = isHovered || isFocused || isSelected;
  const isActive =
    !isLocked &&
    (isCompleted ? isDirectlyActive : isRecommended || isDirectlyActive);

  // Texto descritivo para leitores de tela
  const ariaLabelText = isLocked
    ? `${name}. Bloqueado. ${lockRequirementText || 'Conclua a etapa anterior para liberar.'}`
    : `${name}. ${stars} de 3 estrelas.${isCompleted ? ' Concluído.' : ''}`;

  return (
    <div className="relative flex flex-col items-center select-none w-[104px]">
      {/* Indicador flutuante 'Começar' / 'Melhorar' (com transição suave de fade-in ao hover/foco) */}
      {!isLocked && (
        <div
          className={`absolute -top-7.5 z-20 transition-[opacity,transform] duration-250 ease-out motion-reduce:transition-none ${
            isActive
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 translate-y-1 pointer-events-none'
          } ${shouldAnimateRecommendation ? 'animate-indicator-enter' : ''}`}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <button
            type="button"
            onClick={onClick}
            onFocus={handleFocus}
            onBlur={handleBlur}
            aria-label={`${isCompleted ? 'Melhorar' : 'Começar'} ${name}`}
            className="group/badge animate-float-bob motion-reduce:animate-none cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] focus-visible:ring-white rounded-lg transition-transform duration-150 hover:scale-108 active:scale-95"
          >
            <div
              className="px-2.5 py-0.5 rounded-lg font-extrabold text-[12px] leading-tight text-[#111827] bg-white flex items-center justify-center relative group-hover/badge:bg-[#F3F4F6] transition-colors"
              style={{
                boxShadow: `0 2px 10px rgba(0,0,0,0.35), 0 0 12px 1px ${accent.main}55`,
              }}
            >
              <span className="tracking-tight">{isCompleted ? 'Melhorar' : 'Começar'}</span>
              <div
                className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0 border-x-3 border-x-transparent border-t-4 border-t-white group-hover/badge:border-t-[#F3F4F6] transition-colors"
              />
            </div>
          </button>
        </div>
      )}

      {/* Área do botão do mini-jogo: contém a circunferência de aura perfeitamente centralizada */}
      <div
        className="relative flex items-center justify-center"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Circunferência e ondas de pulso gamificadas: transição suave de fade-in gradual para que o pulso não comece bruscamente */}
        {!isLocked && (
          <div
            className={`absolute left-1/2 top-[calc(50%+3px)] -translate-x-1/2 -translate-y-1/2 w-[76px] h-[76px] md:w-[84px] md:h-[84px] pointer-events-none z-0 transition-[opacity,transform] duration-350 ease-out motion-reduce:transition-none ${
              isActive
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-90'
            }`}
            aria-hidden="true"
          >
            {/* Onda de pulso expansiva 1: inset-0 e origin-center garantem concentricidade geométrica absoluta */}
            <div
              className="absolute inset-0 rounded-full border border-[var(--node-wave-color)] animate-pulse-wave-1 motion-reduce:hidden origin-center"
              style={
                {
                  '--node-wave-color': accent.main,
                  boxShadow: `0 0 10px 1px ${accent.main}40`,
                } as React.CSSProperties
              }
            />

            {/* Onda de pulso expansiva 2 (ritmo alternado) */}
            <div
              className="absolute inset-0 rounded-full border border-[var(--node-wave-color)] animate-pulse-wave-2 motion-reduce:hidden origin-center"
              style={
                {
                  '--node-wave-color': accent.main,
                  boxShadow: `0 0 12px 1px ${accent.main}30`,
                } as React.CSSProperties
              }
            />

            {/* Circunferência e aura central nítida e luminosa contornando o botão */}
            <div
              className="absolute -inset-1 rounded-full animate-node-aura motion-reduce:hidden origin-center"
              style={
                {
                  '--node-aura-color': accent.main,
                  '--node-aura-glow': `${accent.main}55`,
                } as React.CSSProperties
              }
            />
          </div>
        )}

        {/* Botão 3D Circular Principal: 72px no mobile e 80px no desktop */}
        <button
          id={`trail-node-${id}`}
          type="button"
          disabled={isLocked}
          aria-disabled={isLocked}
          onClick={isLocked ? undefined : onClick}
          onFocus={handleFocus}
          onBlur={handleBlur}
          aria-label={ariaLabelText}
          aria-describedby={isLocked ? `locked-desc-${id}` : undefined}
          className={`
            group relative z-10 w-[72px] h-[72px] md:w-[80px] md:h-[80px] rounded-full flex items-center justify-center
            transition-[transform,box-shadow,background-color] duration-200 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:active:translate-y-0
            outline-none select-none
            ${
              isLocked
                ? 'cursor-not-allowed bg-[#1F2937] shadow-[0_4px_0_#151D2A] border-2 border-[#374151]'
                : `cursor-pointer focus-visible:ring-3 focus-visible:ring-offset-4 focus-visible:ring-offset-[#111827] focus-visible:ring-[var(--node-focus-ring)]
                   bg-[var(--node-bg)] hover:bg-[var(--node-hover-bg)]
                   shadow-[0_6px_0_var(--node-shadow)] hover:scale-105 active:scale-95 active:translate-y-[3px] active:shadow-[0_3px_0_var(--node-shadow)]`
            }
          `}
          style={
            isLocked
              ? undefined
              : ({
                  '--node-bg': accent.main,
                  '--node-hover-bg': accent.light,
                  '--node-shadow': accent.dark,
                  '--node-focus-ring': accent.focusRing,
                  border: '2px solid rgba(255, 255, 255, 0.25)',
                } as React.CSSProperties)
          }
        >
          {isLocked ? (
            /* Estado bloqueado: ícone com opacidade reduzida e cadeado sólido central */
            <div className="relative flex items-center justify-center w-full h-full">
              <div className="opacity-20 grayscale pointer-events-none text-[#9CA3AF]">
                {renderTrailIcon(iconType)}
              </div>
              <div
                className="absolute inset-0 flex items-center justify-center text-[#9CA3AF]"
                aria-hidden="true"
              >
                <div className="w-8 h-8 rounded-full bg-[#111827]/80 flex items-center justify-center border border-[#374151]">
                  <Lock size={16} strokeWidth={2.5} className="text-[#9CA3AF]" />
                </div>
              </div>
            </div>
          ) : (
            <>
              {renderTrailIcon(iconType)}

              {/* Selo discreto de conclusão */}
              {isCompleted && (
                <div
                  className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#111827] border-2 flex items-center justify-center shadow-sm"
                  style={{ borderColor: accent.main }}
                  aria-hidden="true"
                >
                  <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                </div>
              )}
            </>
          )}
        </button>
      </div>

      {/* Nome do mini-jogo (14px, entrelinha 20px, peso 800) e estrelas */}
      <div className="relative z-20 mt-2.5 md:mt-3 flex flex-col items-center text-center">
        <span
          className={`text-[14px] leading-[20px] font-extrabold ${
            isLocked ? 'text-[#9CA3AF]' : 'text-[#F9FAFB]'
          }`}
        >
          {name}
        </span>

        {/* Estrelas: 16px (ou indicação de bloqueado) */}
        {isLocked ? (
          <div className="flex items-center gap-1 mt-1" aria-hidden="true">
            {[1, 2, 3].map((starIndex) => (
              <Star
                key={starIndex}
                size={16}
                className="fill-none text-[#374151]"
                strokeWidth={1.75}
              />
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-1 mt-1" aria-label={`${stars} de 3 estrelas`}>
            {[1, 2, 3].map((starIndex) => (
              <Star
                key={starIndex}
                size={16}
                className={`transition-all duration-150 motion-reduce:transition-none ${
                  starIndex <= stars
                    ? 'fill-[#FFC800] text-[#D9A700]'
                    : 'fill-none text-[#9CA3AF]'
                }`}
                strokeWidth={1.75}
              />
            ))}
          </div>
        )}

        {/* Texto acessível oculto de instrução para o leitor de tela */}
        {isLocked && lockRequirementText && (
          <span id={`locked-desc-${id}`} className="sr-only">
            {lockRequirementText}
          </span>
        )}
      </div>
    </div>
  );
};
