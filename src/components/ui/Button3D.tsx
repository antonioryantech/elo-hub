import React from 'react';
import { AccentType, BUTTON_THEME } from '../../theme/tokens';

export interface Button3DProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: AccentType;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  pulse?: boolean;
  children: React.ReactNode;
}

export const Button3D = React.forwardRef<HTMLButtonElement, Button3DProps>(({
  variant = 'neutral',
  size = 'md',
  fullWidth = false,
  pulse = false,
  disabled = false,
  className = '',
  style,
  children,
  ...props
}, ref) => {
  const colors = disabled
    ? BUTTON_THEME.disabled
    : BUTTON_THEME.variants[variant] || BUTTON_THEME.variants.neutral;

  // Escala tipográfica estrita:
  // sm: 14 px, entrelinha 20 px, altura mínima de 44 px
  // md: 16 px, entrelinha 24 px, altura mínima de 48 px
  // lg: 16 px, entrelinha 24 px, altura mínima de 54 px
  const sizeStyles = {
    sm: 'text-[14px] leading-[20px] min-h-[44px] py-2 px-3.5',
    md: 'text-[16px] leading-[24px] min-h-[48px] py-2.5 px-5',
    lg: 'text-[16px] leading-[24px] min-h-[54px] py-3.5 px-6',
  }[size];

  return (
    <button
      ref={ref}
      type="button"
      disabled={disabled}
      className={`
        group relative inline-flex items-center justify-center font-extrabold select-none
        rounded-2xl outline-none
        transition-[transform,box-shadow,background-color,border-color] duration-150 ease-out
        focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] focus-visible:ring-[var(--btn-focus-ring)]
        ${
          disabled
            ? 'cursor-not-allowed opacity-60 bg-[var(--btn-bg)] text-[var(--btn-text)] border-[1.5px] border-[var(--btn-border)] shadow-none'
            : `cursor-pointer bg-[var(--btn-bg)] hover:bg-[var(--btn-hover-bg)] text-[var(--btn-text)] border-[1.5px] border-[var(--btn-border)] shadow-[0_4px_0_var(--btn-shadow)] hover:scale-[1.01] active:scale-[0.99] active:translate-y-[4px] active:shadow-none motion-reduce:transform-none motion-reduce:transition-none motion-reduce:active:translate-y-0
               ${pulse ? 'animate-btn-pulse motion-reduce:animate-none' : ''}`
        }
        ${fullWidth ? 'w-full' : ''}
        ${sizeStyles}
        ${className}
      `}
      style={
        {
          '--btn-bg': colors.bg,
          '--btn-hover-bg': colors.hoverBg,
          '--btn-shadow': colors.shadow,
          '--btn-border': colors.border,
          '--btn-text': colors.text,
          '--btn-focus-ring': colors.focusRing,
          '--btn-glow-color': colors.bg?.startsWith('#') ? `${colors.bg}66` : 'rgba(88, 204, 2, 0.4)',
          ...style,
        } as React.CSSProperties
      }
      {...props}
    >
      <span className="flex items-center justify-center gap-2 text-center text-inherit font-inherit">
        {children}
      </span>
    </button>
  );
});

Button3D.displayName = 'Button3D';
