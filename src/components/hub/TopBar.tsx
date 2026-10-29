import React from 'react';
import { ArrowLeft, Award } from 'lucide-react';
import { StarCounter } from '../ui/StarCounter';
import { RULES } from '../../config/rules';
import { EloLogo } from '../ui/EloLogo';
import { PWAInstallButton } from '../ui/PWAInstallButton';
import { ScreenState } from '../../App';

export interface TopBarProps {
  currentScreen: ScreenState;
  totalStars: number;
  onBack?: () => void;
  onOpenBadges: () => void;
  titleOverride?: string;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentScreen,
  totalStars,
  onBack,
  onOpenBadges,
  titleOverride,
}) => {
  const isHub = currentScreen === 'hub';

  return (
    <header className="sticky top-0 z-30 w-full bg-[#111827]/95 backdrop-blur-md border-b-2 border-[#1F2937]">
      <div className="w-full max-w-4xl mx-auto h-14 md:h-16 px-4 md:px-6 flex items-center justify-between gap-3">
        {/* Esquerda: Botão Voltar (se fora do Hub) ou Logo no Mobile */}
        <div className="flex items-center gap-3 min-w-[44px]">
          {!isHub ? (
            <button
              type="button"
              onClick={onBack}
              aria-label="Voltar para a trilha"
              className="w-11 h-11 min-w-[44px] min-h-[44px] shrink-0 rounded-2xl bg-[#1F2937] border-2 border-[#374151] hover:border-[#4B5563] text-[#F9FAFB] flex items-center justify-center transition-all cursor-pointer active:translate-y-[2px] outline-none focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] focus-visible:ring-[#58CC02]"
              style={{ boxShadow: '0 2px 0 #151D2A' }}
            >
              <ArrowLeft size={22} strokeWidth={2.5} />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="ELO - Voltar ao topo"
              className="flex md:hidden items-center cursor-pointer p-1 -m-1 rounded-xl transition-all duration-150 active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-white/30"
            >
              <EloLogo size="md" />
            </button>
          )}

          {titleOverride && !isHub && (
            <span className="text-base md:text-lg font-extrabold text-[#F9FAFB] truncate">
              {titleOverride}
            </span>
          )}
        </div>

        {/* Direita: Botão de instalação + Contador de Estrelas + Botão de Selos */}
        <div id="tour-target-stars-badges" className="flex items-center gap-2.5 shrink-0">
          <PWAInstallButton variant="compact" className="hidden sm:flex" />

          {/* Contador de estrelas com animação tátil */}
          <StarCounter
            stars={totalStars}
            maxStars={RULES.stars.maxTotalStars}
            onClick={onOpenBadges}
          />

          {/* Botão de Selos / Conquistas com alvo mínimo de 44x44px */}
          <button
            type="button"
            onClick={onOpenBadges}
            aria-label={currentScreen === 'badges' ? 'Página Meus Selos ativa' : 'Abrir página Meus Selos'}
            className={`w-11 h-11 min-w-[44px] min-h-[44px] shrink-0 rounded-2xl bg-[#1F2937] border-2 transition-all cursor-pointer active:translate-y-[2px] outline-none focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] focus-visible:ring-[#CE82FF] flex items-center justify-center ${
              currentScreen === 'badges'
                ? 'border-[#CE82FF] text-[#CE82FF]'
                : 'border-[#374151] hover:border-[#CE82FF]/60 text-[#CE82FF]'
            }`}
            style={{
              boxShadow: currentScreen === 'badges' ? '0 2px 0 #9333EA' : '0 2px 0 #151D2A',
            }}
          >
            <Award size={20} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </header>
  );
};
