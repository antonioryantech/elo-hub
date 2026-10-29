import React, { useEffect, useState, useRef } from 'react';
import { Star } from 'lucide-react';
import { THEME } from '../../theme/tokens';
import { RULES } from '../../config/rules';

export interface StarCounterProps {
  stars: number;
  maxStars?: number;
  className?: string;
  onClick?: () => void;
}

export const StarCounter: React.FC<StarCounterProps> = ({
  stars,
  maxStars = RULES.stars.maxTotalStars,
  className = '',
  onClick,
}) => {
  const [bumping, setBumping] = useState(false);
  const prevStarsRef = useRef<number>(stars);
  const isFirstMountRef = useRef<boolean>(true);

  useEffect(() => {
    // Não anima no primeiro carregamento
    if (isFirstMountRef.current) {
      isFirstMountRef.current = false;
      prevStarsRef.current = stars;
      return;
    }

    // Anime somente quando o valor numérico aumentar
    if (stars > prevStarsRef.current) {
      setBumping(true);
      const timer = setTimeout(() => {
        setBumping(false);
      }, 200); // Retorna ao tamanho normal em até 200 ms
      prevStarsRef.current = stars;
      return () => clearTimeout(timer);
    }

    prevStarsRef.current = stars;
  }, [stars]);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Total de estrelas: ${stars} de ${maxStars}. Clique para ver selos.`}
      className={`
        flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-2xl bg-[#1F2937] border-2 border-[#374151]
        hover:border-[#FFC800]/50 transition-all duration-150 motion-reduce:transition-none cursor-pointer select-none shrink-0
        active:translate-y-[2px] motion-reduce:active:translate-y-0 outline-none
        focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] focus-visible:ring-[#FFC800]
        ${className}
      `}
      style={{
        boxShadow: '0 2px 0 #151D2A',
      }}
    >
      <div
        className={`transition-transform duration-200 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
          bumping ? 'scale-[1.08] motion-reduce:scale-100' : 'scale-100'
        }`}
      >
        <Star
          className="w-5 h-5 fill-[#FFC800] text-[#D9A700]"
          strokeWidth={2.5}
        />
      </div>

      <span className="font-extrabold text-sm text-[#F9FAFB]">
        {stars}
        <span className="text-[#9CA3AF] font-bold text-xs ml-0.5">/{maxStars}</span>
      </span>
    </button>
  );
};
