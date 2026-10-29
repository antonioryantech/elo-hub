import React from 'react';

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  className?: string;
}

/**
 * Vínculo de Confiança: dois balões de conversa interligados com caudas em direções opostas,
 * representando reciprocidade, acolhimento e escuta mútua (substitui o coração genérico).
 */
export const TrustBondIcon: React.FC<IconProps> = ({
  size = 24,
  className = '',
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`shrink-0 ${className}`}
    aria-hidden="true"
    {...props}
  >
    {/* Balão 1 (superior/esquerda, cauda à esquerda) */}
    <path d="M3 11.5V5.5A2.5 2.5 0 0 1 5.5 3h8A2.5 2.5 0 0 1 16 5.5v3.5a2.5 2.5 0 0 1-2.5 2.5H7L3 14v-2.5z" />
    {/* Balão 2 (inferior/direita, cauda à direita) */}
    <path d="M8 13.5a2.5 2.5 0 0 1 2.5-1.5h8A2.5 2.5 0 0 1 21 14.5v3.5a2.5 2.5 0 0 1-2.5 2.5H17l4 2.5v-2.5" />
    <path d="M17 18H10.5A2.5 2.5 0 0 1 8 15.5v-2" />
  </svg>
);

/**
 * Identificação de Sinal:
 * Metáfora principal: lupa com lente circular ampla, cabo curto na diagonal inferior direita,
 * e um único traço horizontal curto dentro da lente representando o trecho investigado.
 */
export const SignalDetectIcon: React.FC<IconProps> = ({
  size = 20,
  className = '',
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`shrink-0 ${className}`}
    aria-hidden="true"
    {...props}
  >
    {/* Lente circular ampla */}
    <circle cx="10" cy="10" r="7" />
    {/* Único traço horizontal curto representando o trecho investigado */}
    <path d="M7 10h6" />
    {/* Cabo curto na diagonal inferior direita */}
    <path d="m15 15 5.5 5.5" />
  </svg>
);

/**
 * Sinal Registrado:
 * Metáfora principal: marcador de página com uma confirmação.
 * Contorno vertical simples, cantos superiores arredondados, recorte inferior em V
 * e pequeno check central claramente separado do contorno.
 */
export const SignalRecordedIcon: React.FC<IconProps> = ({
  size = 20,
  className = '',
  ...props
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`shrink-0 ${className}`}
    aria-hidden="true"
    {...props}
  >
    {/* Contorno do marcador de página com cantos superiores arredondados e base em V */}
    <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16l-6-4-6 4z" />
    {/* Pequeno check central claramente separado do contorno */}
    <path d="m9.5 10.5 2 2 3.5-4" />
  </svg>
);
