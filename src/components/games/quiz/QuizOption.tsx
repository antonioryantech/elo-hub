import React from 'react';
import { Check, X } from 'lucide-react';

export interface QuizOptionProps {
  index: number;
  text: string;
  isCorrectOption: boolean;
  isSelected: boolean;
  hasAnswered: boolean;
  explanation: string;
  onSelect: () => void;
}

export const QuizOption: React.FC<QuizOptionProps> = ({
  index,
  text,
  isCorrectOption,
  isSelected,
  hasAnswered,
  explanation,
  onSelect,
}) => {
  const letter = String.fromCharCode(65 + index);

  // Determinação dos estados semânticos do Quiz
  const isSelectedCorrect = hasAnswered && isSelected && isCorrectOption;
  const isSelectedWrong = hasAnswered && isSelected && !isCorrectOption;
  const isSecondaryCorrect = hasAnswered && !isSelected && isCorrectOption;
  const isUnselectedNeutral = hasAnswered && !isSelected && !isCorrectOption;

  // Estilos de superfície, borda de 2px e base sólida discreta de 3px
  let surfaceStyle = 'bg-[#1F2937] border-[#374151] shadow-[0_3px_0_#151D2A] text-[#F9FAFB]';
  let interactiveStyle = '';
  let markerStyle = 'bg-[#111827] text-[#9CA3AF] border-[#374151]';

  if (!hasAnswered) {
    interactiveStyle = `
      cursor-pointer
      hover:bg-[#283548] hover:border-[#4B5563]
      active:translate-y-[3px] active:shadow-[0_0px_0_transparent]
      transition-all duration-150 motion-reduce:transition-none motion-reduce:active:translate-y-0
    `;
  } else {
    interactiveStyle = 'cursor-default';
    if (isSelectedCorrect) {
      // Acerto selecionado: superfície verde muito escura (#1B2C24), borda verde, base discreta #46A302
      surfaceStyle = 'bg-[#1B2C24] border-[#58CC02] shadow-[0_3px_0_#46A302] text-[#F9FAFB]';
      markerStyle = 'bg-[#58CC02] text-[#111827] border-[#46A302]';
    } else if (isSelectedWrong) {
      // Erro selecionado: superfície vermelha muito escura (#302127), borda vermelha, base discreta #EA2B2B
      surfaceStyle = 'bg-[#302127] border-[#FF4B4B] shadow-[0_3px_0_#EA2B2B] text-[#F9FAFB]';
      markerStyle = 'bg-[#FF4B4B] text-[#111827] border-[#EA2B2B]';
    } else if (isSecondaryCorrect) {
      // Correta indicada secundariamente: superfície neutra, borda verde discreta, base neutra
      surfaceStyle = 'bg-[#1F2937] border-[#58CC02]/80 shadow-[0_3px_0_#151D2A] text-[#F9FAFB]';
      markerStyle = 'bg-[#111827] text-[#58CC02] border-[#58CC02]';
    } else if (isUnselectedNeutral) {
      // Opções não selecionadas: mantém cartão legível sem opacity-50, com texto secundário #9CA3AF
      surfaceStyle = 'bg-[#1F2937] border-[#374151] shadow-[0_3px_0_#151D2A] text-[#9CA3AF]';
      markerStyle = 'bg-[#111827] text-[#9CA3AF] border-[#374151]';
    }
  }

  // Descrição acessível discreta para leitores de tela
  let accessibleStatus = '';
  if (isSelectedCorrect) {
    accessibleStatus = 'Selecionada. Correto!';
  } else if (isSelectedWrong) {
    accessibleStatus = 'Selecionada. Resposta incorreta.';
  } else if (isSecondaryCorrect) {
    accessibleStatus = 'Resposta correta.';
  }

  return (
    <button
      type="button"
      onClick={() => {
        if (!hasAnswered) {
          onSelect();
        }
      }}
      aria-disabled={hasAnswered}
      aria-label={`Alternativa ${letter}: ${text}.${accessibleStatus ? ` ${accessibleStatus}` : ''}`}
      className={`
        w-full text-left rounded-2xl border-2 p-0 outline-none select-none
        min-h-[64px] px-4 py-3.5 flex flex-col justify-between
        focus-visible:ring-3 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] focus-visible:ring-[#58CC02]
        ${surfaceStyle}
        ${interactiveStyle}
      `}
    >
      <div className="w-full flex items-center justify-between gap-3">
        {/* Marcador alfabético e texto da alternativa */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {/* Marcador alfabético de 32 × 32 px */}
          <span
            className={`w-8 h-8 rounded-xl font-bold text-xs flex items-center justify-center shrink-0 border ${markerStyle}`}
            aria-hidden="true"
          >
            {letter}
          </span>

          {/* Texto em 16 px, entrelinha 24 px e peso 600 */}
          <span
            className={`text-[16px] leading-[24px] font-semibold break-words flex-1 min-w-0 ${
              isUnselectedNeutral ? 'text-[#9CA3AF]' : 'text-[#F9FAFB]'
            }`}
          >
            {text}
          </span>
        </div>

        {/* Ícone de feedback imediato sem encolhimento */}
        {hasAnswered && (
          <div className="shrink-0 flex items-center justify-center" aria-hidden="true">
            {isSelectedCorrect && (
              <div className="w-7 h-7 rounded-full bg-[#58CC02] text-[#111827] flex items-center justify-center">
                <Check size={18} strokeWidth={3} />
              </div>
            )}
            {isSelectedWrong && (
              <div className="w-7 h-7 rounded-full bg-[#FF4B4B] text-[#111827] flex items-center justify-center">
                <X size={18} strokeWidth={3} />
              </div>
            )}
            {isSecondaryCorrect && (
              <div className="w-7 h-7 rounded-full bg-[#58CC02]/20 border border-[#58CC02]/40 text-[#58CC02] flex items-center justify-center">
                <Check size={16} strokeWidth={2.5} />
              </div>
            )}
          </div>
        )}
      </div>

      {/* FEEDBACK INLINE: Expande dentro da alternativa escolhida */}
      {hasAnswered && isSelected && (
        <div
          className={`w-full mt-3 pt-3 border-t text-[14px] leading-[21px] font-normal animate-in fade-in-50 duration-200 ${
            isSelectedCorrect
              ? 'border-[#58CC02]/30 text-[#F9FAFB]'
              : 'border-[#FF4B4B]/30 text-[#F9FAFB]'
          }`}
        >
          {/* Rótulo “Correto!” ou “Atenção:”: 14 px, peso 700 */}
          <span
            className={`block mb-1 text-[14px] font-bold ${
              isSelectedCorrect ? 'text-[#58CC02]' : 'text-[#FF4B4B]'
            }`}
          >
            {isSelectedCorrect ? 'Correto!' : 'Atenção:'}
          </span>
          <p className="text-[14px] leading-[21px] text-[#F9FAFB] font-normal">
            {explanation}
          </p>
        </div>
      )}
    </button>
  );
};
