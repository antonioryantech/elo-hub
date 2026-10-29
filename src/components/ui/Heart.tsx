import React from 'react';
import { Heart as HeartIcon } from 'lucide-react';
import { THEME } from '../../theme/tokens';

export interface HeartProps {
  filled?: boolean;
  size?: number;
  className?: string;
}

export const Heart: React.FC<HeartProps> = ({
  filled = true,
  size = 24,
  className = '',
}) => {
  return (
    <div
      className={`relative inline-flex items-center justify-center transition-transform duration-200 select-none ${className}`}
      style={{ width: size, height: size }}
    >
      <HeartIcon
        size={size}
        className={`transition-all duration-200 ${
          filled
            ? 'fill-[#FF4B4B] text-[#EA2B2B] drop-shadow-[0_2px_0_#991B1B]'
            : 'fill-transparent text-[#4B5563]'
        }`}
        strokeWidth={2.5}
      />
    </div>
  );
};

export interface LivesCounterProps {
  lives: number;
  maxLives?: number;
  className?: string;
}

export const LivesCounter: React.FC<LivesCounterProps> = ({
  lives,
  maxLives = 3,
  className = '',
}) => {
  return (
    <div
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-[#1F2937] border-2 border-[#374151] ${className}`}
      aria-label={`${lives} de ${maxLives} vidas restantes`}
      style={{ boxShadow: '0 2px 0 #151D2A' }}
    >
      <Heart filled={lives > 0} size={20} />
      <span className="font-black text-sm tracking-wide text-[#F9FAFB]">
        {lives}
        <span className="text-[#9CA3AF] font-bold text-xs ml-0.5">/{maxLives}</span>
      </span>
    </div>
  );
};
