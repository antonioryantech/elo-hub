import React from 'react';
import { THEME, AccentType } from '../../theme/tokens';

export interface Card3DProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: AccentType;
  isSelected?: boolean;
  isCorrect?: boolean;
  isWrong?: boolean;
  clickable?: boolean;
  elevation?: 'flat' | 'raised';
  children: React.ReactNode;
}

export const Card3D: React.FC<Card3DProps> = ({
  variant = 'neutral',
  isSelected = false,
  isCorrect = false,
  isWrong = false,
  clickable = false,
  elevation = 'raised',
  className = '',
  children,
  onClick,
  ...props
}) => {
  const accent = THEME.accents[variant];

  // Determina cores de acordo com o estado semântico
  const getCardStyle = () => {
    if (isCorrect) {
      return {
        bg: '#1A3311',
        border: THEME.accents.quiz.main,
        shadow: THEME.accents.quiz.dark,
        text: '#F9FAFB',
      };
    }
    if (isWrong) {
      return {
        bg: '#3D1515',
        border: THEME.accents.lives.main,
        shadow: THEME.accents.lives.dark,
        text: '#F9FAFB',
      };
    }
    if (isSelected) {
      return {
        bg: accent.surface,
        border: accent.main,
        shadow: accent.dark,
        text: '#F9FAFB',
      };
    }
    return {
      bg: THEME.bg.surface,
      border: THEME.bg.border,
      shadow: '#151D2A',
      text: THEME.text.primary,
    };
  };

  const style = getCardStyle();
  const hasShadow = elevation === 'raised';

  return (
    <div
      onClick={onClick}
      role={clickable ? 'button' : undefined}
      tabIndex={clickable ? 0 : undefined}
      className={`
        rounded-2xl transition-all duration-150 p-4 outline-none select-none
        ${clickable ? 'cursor-pointer active:translate-y-[3px]' : ''}
        ${clickable ? 'focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] focus-visible:ring-[#58CC02]' : ''}
        ${className}
      `}
      style={{
        backgroundColor: style.bg,
        border: `2px solid ${style.border}`,
        boxShadow: hasShadow ? `0 4px 0 ${style.shadow}` : 'none',
        color: style.text,
      }}
      onKeyDown={(e) => {
        if (clickable && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick?.(e as any);
        }
      }}
      {...props}
    >
      {children}
    </div>
  );
};
