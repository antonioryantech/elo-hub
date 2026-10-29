import React from 'react';
import { TrustBondIcon } from './EntreLinhasIcons';

export interface TrustMeterProps {
  confidence: number; // 0 a 100
  delta?: number | null; // e.g. +20 ou -20 para micro-animação
}

export const TrustMeter: React.FC<TrustMeterProps> = ({ confidence, delta }) => {
  const clamped = Math.max(0, Math.min(100, confidence));

  const getColor = () => {
    if (clamped >= 80) return { bar: '#CE82FF', border: '#A560D9', text: '#CE82FF' };
    if (clamped >= 50) return { bar: '#A855F7', border: '#7E22CE', text: '#D8B4FE' };
    return { bar: '#FF4B4B', border: '#EA2B2B', text: '#FCA5A5' };
  };

  const colors = getColor();

  return (
    <div
      role="meter"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`Vínculo de confiança: ${clamped}%`}
      className="flex items-center gap-2.5 select-none w-full sm:w-auto"
    >
      {/* Novo ícone próprio de vínculo de confiança (sem caixa decorativa desnecessária) */}
      <div className="shrink-0 flex items-center justify-center text-[#CE82FF]">
        <TrustBondIcon size={24} style={{ color: colors.text }} />
      </div>

      {/* Rótulo, Percentual e Barra Contínua de 8 px */}
      <div className="flex flex-col flex-1 sm:w-[170px] md:w-[190px]">
        {/* Linha superior: Rótulo à esquerda e Percentual à direita com distância mínima de 12 px */}
        <div className="flex justify-between items-center gap-3 mb-1">
          <span className="text-[12px] leading-[16px] font-semibold text-[#9CA3AF] whitespace-nowrap">
            Vínculo de confiança
          </span>

          <div
            className="flex items-center gap-1 font-extrabold text-[14px] leading-[18px] tabular-nums shrink-0"
            style={{ color: colors.text }}
          >
            <span>{clamped}%</span>
            {delta !== null && delta !== undefined && (
              <span
                className={`text-xs font-extrabold animate-in fade-in zoom-in-75 duration-200 ${
                  delta > 0 ? 'text-[#58CC02]' : 'text-[#FF4B4B]'
                }`}
              >
                {delta > 0 ? `+${delta}%` : `${delta}%`}
              </span>
            )}
          </div>
        </div>

        {/* Trilho e preenchimento contínuo com ~8 px de altura (h-2) */}
        <div className="w-full h-2 rounded-full bg-[#1F2937] overflow-hidden border border-[#374151]">
          <div
            className="h-full rounded-full transition-all duration-300 ease-out"
            style={{
              width: `${clamped}%`,
              backgroundColor: colors.bar,
            }}
          />
        </div>
      </div>
    </div>
  );
};
