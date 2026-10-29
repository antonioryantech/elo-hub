import React from 'react';
import { Map, Award, BookOpen } from 'lucide-react';
import { ScreenState } from '../../App';
import { THEME } from '../../theme/tokens';
import { HubProgressState } from '../../types/progress';
import { EloLogo } from '../ui/EloLogo';
import { PWAInstallButton } from '../ui/PWAInstallButton';

export interface SidebarNavProps {
  currentScreen: ScreenState;
  onNavigate: (screen: ScreenState) => void;
  onOpenBadgesModal?: () => void;
  progress: HubProgressState;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({
  currentScreen,
  onNavigate,
  progress,
}) => {
  const navItems = [
    {
      id: 'hub' as ScreenState,
      label: 'Trilha',
      icon: <Map className="w-6 h-6" strokeWidth={2.5} />,
      active: currentScreen === 'hub',
      onClick: () => onNavigate('hub'),
      accentColor: THEME.accents.quiz.main,
      accentDark: THEME.accents.quiz.dark,
    },
    {
      id: 'badges' as ScreenState,
      label: 'Selos',
      icon: <Award className="w-6 h-6" strokeWidth={2.5} />,
      active: currentScreen === 'badges',
      onClick: () => onNavigate('badges'),
      accentColor: THEME.accents.entreLinhas.main,
      accentDark: THEME.accents.entreLinhas.dark,
      badgeCount: `${Object.values(progress.badges).filter((b) => b !== 'locked').length}/4`,
    },
    {
      id: 'guide' as ScreenState,
      label: 'Guia de Bolso',
      icon: <BookOpen className="w-6 h-6" strokeWidth={2.5} />,
      active: currentScreen === 'guide',
      onClick: () => onNavigate('guide'),
      accentColor: THEME.accents.stars.main,
      accentDark: THEME.accents.stars.dark,
      isUnlocked: progress.guideUnlocked,
    },
  ];

  return (
    <aside className="w-64 shrink-0 flex flex-col justify-between p-5 border-r-2 border-[#1F2937] bg-[#111827] sticky top-0 h-screen select-none">
      <div className="space-y-8">
        {/* Brand / Logo com botão nativo acessível e sem rótulos genéricos */}
        <button
          type="button"
          onClick={() => onNavigate('hub')}
          aria-label="ELO - Hub de Proteção"
          className="w-full text-left cursor-pointer flex items-center gap-3.5 px-3 py-2 -mx-1 rounded-2xl transition-all duration-150 hover:bg-[#1F2937]/50 active:translate-y-[1px] outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] focus-visible:ring-white/30"
        >
          <EloLogo size="md" />
          <div className="flex flex-col">
            <span className="text-lg font-extrabold text-[#F9FAFB] tracking-tight leading-none">
              ELO
            </span>
            <span className="text-xs font-semibold text-[#9CA3AF] mt-1">
              Hub de Proteção
            </span>
          </div>
        </button>

        {/* Abas de navegação no estilo Duolingo desktop */}
        <nav className="space-y-3">
          {navItems.map((item) => {
            const isActive = item.active;
            return (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                aria-current={isActive ? 'page' : undefined}
                className={`
                  w-full grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2.5 px-3.5 py-3 rounded-2xl font-extrabold text-[14px]
                  transition-all duration-150 cursor-pointer outline-none select-none text-left
                  focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827]
                  ${
                    isActive
                      ? 'bg-[#1F2937] text-[#F9FAFB] border-2 shadow-[0_4px_0_#151D2A]'
                      : 'text-[#9CA3AF] hover:text-[#F9FAFB] hover:bg-[#1F2937]/60 border-2 border-transparent'
                  }
                `}
                style={{
                  borderColor: isActive ? item.accentColor : 'transparent',
                  ['--tw-ring-color' as string]: item.accentColor,
                }}
              >
                <span
                  className="shrink-0 flex items-center justify-center"
                  style={{
                    color: isActive ? item.accentColor : '#9CA3AF',
                  }}
                >
                  {item.icon}
                </span>

                <span className="text-left leading-tight break-words min-w-0">
                  {item.label}
                </span>

                <div className="shrink-0 justify-self-end flex items-center">
                  {item.badgeCount && (
                    <span className="text-xs font-extrabold px-2 py-0.5 rounded-lg bg-[#374151] text-[#F9FAFB] shrink-0">
                      {item.badgeCount}
                    </span>
                  )}

                  {item.id === 'guide' && (
                    <span
                      className={`text-xs font-extrabold px-2 py-0.5 rounded-lg shrink-0 ${
                        item.isUnlocked
                          ? 'bg-[#FFC800]/20 text-[#FFC800]'
                          : 'bg-[#374151] text-[#9CA3AF]'
                      }`}
                    >
                      {item.isUnlocked ? 'Liberado' : 'Bloqueado'}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Ação de instalação PWA para acesso offline */}
      <div className="pt-3 border-t border-[#1F2937]/80">
        <PWAInstallButton variant="full" />
      </div>
    </aside>
  );
};
