import React from 'react';
import { BookMarked, ChevronDown, ChevronUp } from 'lucide-react';
import { THEME } from '../../../theme/tokens';
import { SignalRecordedIcon } from './EntreLinhasIcons';

export interface ListeningNote {
  turnId: string;
  caseNumero: number;
  personagem: string;
  categoria: string;
  trecho: string;
  insight: string;
}

export interface ListeningNotebookProps {
  notes: ListeningNote[];
  isOpen: boolean;
  onToggle: () => void;
}

export const ListeningNotebook: React.FC<ListeningNotebookProps> = ({
  notes,
  isOpen,
  onToggle,
}) => {
  return (
    <div
      className="w-full my-2 transition-all select-none rounded-2xl border bg-[#1F2937] border-[#374151] overflow-hidden"
    >
      {/* Botão de alternância do Caderno de Escuta (topo da superfície unificada) */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Fechar caderno de escuta' : 'Abrir caderno de escuta'}
        className="w-full min-h-[44px] py-2.5 px-3.5 sm:px-4 flex items-center justify-between gap-3 cursor-pointer outline-none transition-colors hover:bg-[#283548]/50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#CE82FF] rounded-2xl"
      >
        {/* Grupo de identificação com flex: 1 e min-width: 0 */}
        <div className="flex items-center gap-2.5 flex-1 min-w-0">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center font-bold shrink-0"
            style={{
              backgroundColor: `${THEME.accents.entreLinhas.main}25`,
              color: THEME.accents.entreLinhas.main,
            }}
          >
            <BookMarked size={16} strokeWidth={2.5} />
          </div>
          <div className="text-left flex-1 min-w-0">
            {/* Título: 14 px, peso 800, quebra natural quando necessária */}
            <span className="text-[14px] font-extrabold text-[#F9FAFB] leading-tight block">
              Caderno de Escuta
            </span>
            {/* Contagem de sinais: 12 px */}
            <span className="text-[12px] text-[#9CA3AF] leading-tight block mt-0.5">
              {notes.length} {notes.length === 1 ? 'sinal registrado' : 'sinais registrados'}
            </span>
          </div>
        </div>

        {/* Grupo da ação e chevron sem encolhimento */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <span
            className="text-xs font-bold px-2.5 py-1 rounded-xl transition-colors whitespace-nowrap shrink-0"
            style={{
              backgroundColor: isOpen ? '#374151' : THEME.accents.entreLinhas.main,
              color: isOpen ? '#F9FAFB' : '#111827',
            }}
          >
            <span className="md:hidden">{isOpen ? 'Fechar' : 'Abrir'}</span>
            <span className="hidden md:inline">{isOpen ? 'Fechar caderno' : 'Abrir caderno'}</span>
          </span>
          {isOpen ? (
            <ChevronUp size={16} className="text-[#9CA3AF] shrink-0" />
          ) : (
            <ChevronDown size={16} className="text-[#9CA3AF] shrink-0" />
          )}
        </div>
      </button>

      {/* Conteúdo expandido do Caderno integrado na mesma superfície */}
      {isOpen && (
        <div className="border-t border-[#374151]/60 px-4 py-3.5 animate-in slide-in-from-top-1 duration-150">
          {notes.length === 0 ? (
            <p className="text-[13px] text-[#9CA3AF] font-normal py-1 text-left">
              Identifique sinais nas mensagens para registrá-los aqui.
            </p>
          ) : (
            <div className="space-y-3.5 divide-y divide-[#374151]/50">
              {notes.map((note) => (
                <div
                  key={note.turnId}
                  className="pt-3.5 first:pt-0 space-y-1.5 text-left"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {/* Categoria da anotação: 14 px, peso 800, sem transformação forçada para maiúsculas */}
                      <span className="text-[14px] font-extrabold text-[#CE82FF]">
                        {note.categoria}
                      </span>
                      {/* Personagem e caso: 12 px, cor secundária */}
                      <span className="text-[12px] text-[#9CA3AF]">
                        · {note.personagem} (Caso {note.caseNumero})
                      </span>
                    </div>

                    {/* Ícone próprio de sinal registrado: marcador de página com check em 20 px */}
                    <SignalRecordedIcon size={20} className="text-[#CE82FF] shrink-0" />
                  </div>

                  {/* Trecho: 15 px, entrelinha de 22 px, peso 600 (sem aspas adicionadas pelo componente) */}
                  <p className="text-[15px] leading-[22px] font-semibold text-[#F9FAFB]">
                    {note.trecho}
                  </p>

                  {/* Explicação: 14 px, entrelinha de 21 px, peso regular (sem símbolo decorativo "↳") */}
                  <p className="text-[14px] leading-[21px] font-normal text-[#D1D5DB]">
                    <span className="text-[#F9FAFB] font-medium">Significado: </span>
                    {note.insight}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
