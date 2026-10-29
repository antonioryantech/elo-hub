import React, { useState } from 'react';
import { Download, Share2, PlusSquare, X, Check } from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'full';
  className?: string;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'compact',
  className = '',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSModal, setShowIOSModal] = useState(false);

  // Se já estiver rodando instalado em modo standalone, esconde o botão
  if (isInstalled) {
    return null;
  }

  // Se não for instalável nem iOS, não renderiza
  if (!isInstallable && !isIOS) {
    return null;
  }

  const handleInstallClick = async () => {
    if (isInstallable) {
      await install();
    } else if (isIOS) {
      setShowIOSModal(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleInstallClick}
        aria-label="Instalar aplicativo para acesso offline"
        className={`
          flex items-center justify-center gap-2 rounded-2xl font-black text-xs uppercase tracking-wider
          transition-all duration-150 cursor-pointer outline-none select-none
          active:translate-y-[2px] active:shadow-none
          ${
            variant === 'full'
              ? 'w-full py-3 px-4 bg-[#1F2937] hover:bg-[#283548] text-[#F9FAFB] border-2 border-[#374151] hover:border-[#4B5563] shadow-[0_3px_0_#151D2A]'
              : 'py-2 px-3 bg-[#1F2937] hover:bg-[#283548] text-[#F9FAFB] border border-[#374151] shadow-[0_2px_0_#151D2A]'
          }
          focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] focus-visible:ring-[#1CB0F6]
          ${className}
        `}
      >
        <Download className="w-4 h-4 text-[#1CB0F6] shrink-0" strokeWidth={2.5} />
        <span className="leading-none">Instalar App Offline</span>
      </button>

      {/* Modal instrucional para iOS Safari */}
      {showIOSModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111827]/80 backdrop-blur-sm animate-in fade-in duration-150 select-none"
        >
          <div className="w-full max-w-sm p-6 rounded-3xl bg-[#1F2937] border-2 border-[#374151] shadow-2xl flex flex-col text-left space-y-4 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between">
              <h3 id="ios-install-title" className="text-lg font-black text-[#F9FAFB] tracking-tight">
                Instalar no iPhone / iPad
              </h3>
              <button
                type="button"
                onClick={() => setShowIOSModal(false)}
                className="w-8 h-8 rounded-xl bg-[#111827] border border-[#374151] text-[#9CA3AF] hover:text-[#F9FAFB] flex items-center justify-center cursor-pointer outline-none"
                aria-label="Fechar"
              >
                <X size={16} />
              </button>
            </div>

            <p className="text-xs text-[#9CA3AF] font-semibold leading-relaxed">
              O Safari do iOS permite instalar o ELO Hub na tela inicial com suporte offline completo:
            </p>

            <div className="space-y-3 pt-1">
              <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#111827] border border-[#374151]">
                <div className="w-7 h-7 rounded-xl bg-[#1F2937] flex items-center justify-center shrink-0">
                  <Share2 size={16} className="text-[#1CB0F6]" />
                </div>
                <div className="text-xs font-bold text-[#F9FAFB] leading-tight">
                  1. Toque no botão <span className="text-[#1CB0F6]">Compartilhar</span> na barra do Safari.
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#111827] border border-[#374151]">
                <div className="w-7 h-7 rounded-xl bg-[#1F2937] flex items-center justify-center shrink-0">
                  <PlusSquare size={16} className="text-[#58CC02]" />
                </div>
                <div className="text-xs font-bold text-[#F9FAFB] leading-tight">
                  2. Role para baixo e selecione <span className="text-[#58CC02]">Adicionar à Tela de Início</span>.
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowIOSModal(false)}
              className="w-full mt-2 py-2.5 rounded-2xl bg-[#58CC02] hover:bg-[#76DC28] text-[#111827] font-black text-xs uppercase tracking-wider shadow-[0_3px_0_#46A302] active:translate-y-[2px] active:shadow-none cursor-pointer outline-none"
            >
              Entendi
            </button>
          </div>
        </div>
      )}
    </>
  );
};
