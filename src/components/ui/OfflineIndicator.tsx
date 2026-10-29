import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <aside
      aria-label="Aviso de conexão offline"
      className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#1F2937] border-2 border-[#1CB0F6]/40 shadow-2xl text-left select-none animate-in fade-in slide-in-from-bottom-2 duration-200"
    >
      <div className="w-7 h-7 rounded-xl bg-[#122D42] border border-[#1D537A] flex items-center justify-center shrink-0">
        <WifiOff size={16} className="text-[#1CB0F6]" />
      </div>
      <div className="flex flex-col min-w-0">
        <span className="text-xs font-black text-[#F9FAFB] tracking-tight">
          Modo Offline Ativo
        </span>
        <span className="text-[11px] font-semibold text-[#9CA3AF] leading-tight">
          Trilha e Guia de Bolso disponíveis sem internet.
        </span>
      </div>
      <span className="w-2 h-2 rounded-full bg-[#1CB0F6] animate-pulse shrink-0 ml-1" />
    </aside>
  );
};
