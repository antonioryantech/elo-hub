import React, { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { QuizQuestion } from '../../../data/quizQuestions';
import {
  generateQuizMatchPlan,
  shuffleQuestionAlternatives,
  QuizMatchPlan,
  ShuffledQuestionOptions,
} from '../../../data/quizSessionManager';
import { RULES } from '../../../config/rules';
import { THEME, QUIZ_THEME } from '../../../theme/tokens';
import { Button3D } from '../../ui/Button3D';
import { QuizOption } from './QuizOption';
import { LivesCounter } from '../../ui/Heart';
import {
  ArrowRight,
  RotateCcw,
  Star,
  Lightbulb,
} from 'lucide-react';
import { getBadgeImageForStars } from '../../../data/badgeImages';
import { CelebrationEffect } from '../../ui/CelebrationEffect';

export interface QuizScreenProps {
  currentStars: number;
  onBack: () => void;
  onGameStateChange?: (inProgress: boolean) => void;
  onComplete: (stars: number, accuracyPct: number) => void;
}

// Configuração das fases com frase única de impacto (identidade unificada verde)
interface PhaseConfig {
  phaseNumber: number;
  impactPhrase: string;
  buttonLabel: string;
}

const PHASE_CONFIGS: Record<1 | 2 | 3, PhaseConfig> = {
  1: {
    phaseNumber: 1,
    impactPhrase:
      'Você irá se deparar com 5 questões para reconhecer os tipos de violência. Está preparado?',
    buttonLabel: 'Começar fase 1',
  },
  2: {
    phaseNumber: 2,
    impactPhrase:
      'Você irá se deparar com 5 dilemas sobre acolhimento e postura ética sem julgamento. Pronto para avançar?',
    buttonLabel: 'Começar fase 2',
  },
  3: {
    phaseNumber: 3,
    impactPhrase:
      'Você irá se deparar com 5 decisões de encaminhamento entre UEPA por Elas e SOS Mulher 190. Pronto para o desafio final?',
    buttonLabel: 'Começar fase final',
  },
};

export const QuizScreen: React.FC<QuizScreenProps> = ({
  currentStars,
  onBack,
  onGameStateChange,
  onComplete,
}) => {
  // Estado do jogo
  const [currentLevel, setCurrentLevel] = useState<1 | 2 | 3>(1);
  const [showingLevelIntro, setShowLevelIntro] = useState<boolean>(true);
  const [questionIndexInLevel, setQuestionIndexInLevel] = useState(0);
  const [lives, setLives] = useState<number>(RULES.quiz.defaultLives);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [totalErrors, setTotalErrors] = useState(0);
  const [totalQuestionsAnswered, setTotalQuestionsAnswered] = useState(0);

  // Estado da Revisão por Pistas
  const [isReviewingHints, setIsReviewingHints] = useState(false);
  const [hintConcept, setHintConcept] = useState<string>('');

  // Estado da tela de celebração final
  const [isFinished, setIsFinished] = useState(false);

  // Referência imutável às estrelas pré-partida para avaliar nova conquista (isNewBadge)
  // mesmo após a persistência imediata atualizar as estrelas no store central
  const initialStarsRef = useRef<number>(currentStars);

  // Trava de ciclo de vida para garantir exatamente um registro por partida concluída
  const hasRecordedCompletionRef = useRef<boolean>(false);

  // Configuração da fase atual
  const currentPhaseConfig = PHASE_CONFIGS[currentLevel];

  // Plano de questões da partida: 5 questões por nível (1 por grupo temático)
  // Gerado exclusivamente no início real da partida para evitar consumo indevido por renderização ou StrictMode
  const [matchPlan, setMatchPlan] = useState<QuizMatchPlan | null>(null);

  // Perguntas do nível atual
  const levelQuestions = matchPlan ? matchPlan[currentLevel] : [];

  const currentQuestion = levelQuestions[questionIndexInLevel] || levelQuestions[0];

  // Alternativas embaralhadas da pergunta atual
  const [shuffledData, setShuffledData] = useState<ShuffledQuestionOptions | null>(null);

  // Quando muda de pergunta ou reinicia nível
  const loadQuestion = useCallback((question: QuizQuestion) => {
    setShuffledData(shuffleQuestionAlternatives(question));
    setSelectedOptionIndex(null);
    setHasAnswered(false);
  }, []);

  // Iniciar a fase após o card introdutório (ponto explícito de início da partida)
  const handleStartPhase = () => {
    let plan = matchPlan;
    if (!plan) {
      plan = generateQuizMatchPlan();
      setMatchPlan(plan);
    }
    setShowLevelIntro(false);
    loadQuestion(plan[currentLevel][0]);
  };

  // Ponto de início de segurança caso showingLevelIntro seja desativado diretamente
  useEffect(() => {
    if (!showingLevelIntro && !matchPlan) {
      const plan = generateQuizMatchPlan();
      setMatchPlan(plan);
      loadQuestion(plan[currentLevel][0]);
    }
  }, [showingLevelIntro, matchPlan, currentLevel, loadQuestion]);

  // Manipulador de clique em alternativa
  const handleSelectOption = (index: number) => {
    if (hasAnswered || !shuffledData || !currentQuestion) return;

    setSelectedOptionIndex(index);
    setHasAnswered(true);
    setTotalQuestionsAnswered((prev) => prev + 1);

    const isCorrect = index === shuffledData.correctIndex;

    if (!isCorrect) {
      setTotalErrors((prev) => prev + 1);
      const remainingLives = lives - 1;
      setLives(remainingLives);

      // Se zerou as vidas -> Aciona a Revisão por Pistas
      if (remainingLives <= 0) {
        setHintConcept(currentQuestion.conceito);
      }
    }
  };

  // Avançar para a próxima pergunta ou concluir
  const handleNext = () => {
    // Se vidas zeraram, abre a tela pedagógica de Revisão por Pistas
    if (lives <= 0) {
      setIsReviewingHints(true);
      return;
    }

    if (questionIndexInLevel < levelQuestions.length - 1) {
      // Próxima pergunta do mesmo nível
      const nextIndex = questionIndexInLevel + 1;
      setQuestionIndexInLevel(nextIndex);
      loadQuestion(levelQuestions[nextIndex]);
    } else {
      // Concluiu as 5 perguntas do nível
      if (currentLevel < 3) {
        // Avança para o próximo nível e abre o card introdutório correspondente
        const nextLevel = (currentLevel + 1) as 1 | 2 | 3;
        setCurrentLevel(nextLevel);
        setQuestionIndexInLevel(0);
        setShowLevelIntro(true); // Exibe o card introdutório direto e limpo da nova fase
      } else {
        // Concluiu os 3 níveis (15 perguntas)!
        setIsFinished(true);
      }
    }
  };

  // Reiniciar o nível atual com vidas restauradas após Revisão por Pistas
  const handleRestartLevelFromHints = () => {
    setLives(RULES.quiz.defaultLives);
    setIsReviewingHints(false);
    setQuestionIndexInLevel(0);
    loadQuestion(levelQuestions[0]);
  };

  // Cálculo das estrelas ao finalizar
  const calculateResultStars = () => {
    const errorPct = (totalErrors / 15) * 100;
    if (totalErrors === 0) return 3; // Ouro
    if (errorPct <= RULES.stars.thresholds.twoStarsThresholdPct) return 2; // Prata (até 25% de erros)
    return 1; // Bronze (Progressão flexível)
  };

  // Consolidação única do resultado final da partida
  const matchResult = useMemo(() => {
    if (!isFinished) return null;
    const starsEarned = calculateResultStars();
    const accuracyPct =
      totalQuestionsAnswered > 0
        ? Math.round(((totalQuestionsAnswered - totalErrors) / totalQuestionsAnswered) * 100)
        : 100;
    return { starsEarned, accuracyPct };
  }, [isFinished, totalErrors, totalQuestionsAnswered]);

  useEffect(() => {
    const isGameplayActive = !showingLevelIntro && !isFinished;
    onGameStateChange?.(isGameplayActive);
  }, [showingLevelIntro, isFinished, onGameStateChange]);

  // Registra e persiste a conclusão imediatamente ao atingir a tela final,
  // sem depender do clique no botão de saída e protegido contra re-renderizações ou StrictMode
  useEffect(() => {
    if (isFinished && matchResult && !hasRecordedCompletionRef.current) {
      hasRecordedCompletionRef.current = true;
      onComplete(matchResult.starsEarned, matchResult.accuracyPct);
    }
  }, [isFinished, matchResult, onComplete]);

  // ================= 1. CARD INTRODUTÓRIO DA FASE =================
  if (showingLevelIntro) {
    const cfg = currentPhaseConfig;
    return (
      <div className="w-full max-w-xl mx-auto px-4 py-8 md:py-16 flex flex-col items-center justify-center min-h-[70vh] bg-[#111827] rounded-3xl select-none">
        <div className="w-full max-w-md rounded-3xl p-6 md:p-8 bg-[#1F2937] border border-[#374151] flex flex-col text-center shadow-lg animate-in zoom-in-95 duration-200">
          {/* Metadados de nível: 12 px, entrelinha 16 px, peso 600 */}
          <span className={`${QUIZ_THEME.typography.metadata} text-[#9CA3AF] mb-4`}>
            Fase {cfg.phaseNumber} de 3
          </span>

          {/* Frase introdutória: 20 px, entrelinha 28 px, peso 600 */}
          <p className={`${QUIZ_THEME.typography.introPhrase} leading-[28px] mb-8`}>
            {cfg.impactPhrase}
          </p>

          {/* Botão de Início Reutilizando Button3D com altura mínima, foco visível e pulso gamificado */}
          <Button3D
            variant="quiz"
            size="lg"
            fullWidth
            pulse={true}
            onClick={handleStartPhase}
            className="flex items-center justify-center gap-2 group"
          >
            <span>{cfg.buttonLabel}</span>
            <ArrowRight size={18} strokeWidth={2.5} className="transition-transform duration-150 group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0" />
          </Button3D>
        </div>
      </div>
    );
  }

  // ================= 2. TELA DE REVISÃO POR PISTAS =================
  if (isReviewingHints) {
    const defaultLives: number = RULES.quiz.defaultLives;
    const livesRestoredText =
      defaultLives === 1
        ? 'Sua 1 vida será restaurada'
        : `Suas ${defaultLives} vidas serão restauradas`;

    return (
      <div className="w-full min-h-[70vh] flex flex-col justify-center items-center px-4 py-8 md:py-12 select-none animate-in fade-in duration-200">
        <div className="w-full max-w-[544px] p-5 md:p-8 rounded-3xl bg-[#1F2937] border border-[#374151] text-left">
          {/* Título com ícone de apoio da lâmpada (sem caixa decorativa) */}
          <div className="flex items-center gap-2.5">
            <Lightbulb size={28} className="text-[#FFC800] shrink-0" strokeWidth={2.5} />
            <h1 className="text-[26px] md:text-[28px] leading-[1.2] font-bold text-[#F9FAFB]">
              Revisão por Pistas
            </h1>
          </div>

          {/* Conceito pedagógico direto sobre a superfície de leitura */}
          <p className="text-[18px] md:text-[20px] leading-[1.5] font-medium text-[#F9FAFB] mt-6">
            {hintConcept}
          </p>

          {/* Ação principal de recomeço */}
          <div className="mt-8">
            <Button3D
              variant="quiz"
              size="lg"
              fullWidth
              onClick={handleRestartLevelFromHints}
              className="flex items-center justify-center gap-2"
            >
              <RotateCcw size={18} className="shrink-0" />
              <span>Recomeçar nível</span>
            </Button3D>

            {/* Informação discreta sobre restauração das vidas */}
            <p className="text-[14px] leading-[21px] text-[#9CA3AF] text-center mt-3">
              {livesRestoredText}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ================= 3. TELA DE CONCLUSÃO DO QUIZ =================
  if (isFinished && matchResult) {
    const { starsEarned, accuracyPct } = matchResult;
    const badgeImage = getBadgeImageForStars('compreender', starsEarned);
    // Preserva a comparação contra as estrelas que o jogador tinha ANTES desta partida
    const isNewBadge = starsEarned > initialStarsRef.current;

    const getTierTitle = () => {
      if (starsEarned === 3) return 'Patamar Ouro';
      if (starsEarned === 2) return 'Patamar Prata';
      return 'Patamar Bronze';
    };

    return (
      <div className="w-full min-h-[70vh] flex-1 my-auto flex flex-col justify-center items-center px-4 py-6 md:py-10 select-none animate-in fade-in duration-300">
        <div className="w-full max-w-[544px] p-5 md:p-7 rounded-3xl bg-[#1F2937] border border-[#374151] flex flex-col items-center text-center relative overflow-hidden">
          {/* Efeito elegante de celebração com partículas e cintilações */}
          <CelebrationEffect gameVariant="quiz" />

          {/* Arte oficial do selo conquistado na partida com aura e animação festiva */}
          <div className="relative mt-2">
            <div className="absolute -inset-3 rounded-full bg-[#58CC02]/20 blur-xl animate-celebration-glow pointer-events-none" />
            <div
              className="relative w-[80px] h-[80px] md:w-[96px] md:h-[96px] flex items-center justify-center shrink-0 select-none animate-celebration-badge motion-reduce:animate-none"
            >
              {badgeImage && (
                <img
                  src={badgeImage}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="w-full h-full object-contain pointer-events-none drop-shadow-[0_4px_12px_rgba(255,200,0,0.3)]"
                />
              )}
            </div>
          </div>

          {/* Nome do Selo: 8 px de distância da arte */}
          <span className="text-[17px] md:text-[18px] leading-[24px] font-semibold text-[#F9FAFB] mt-2 relative z-10">
            Compreender
          </span>

          {/* Título de Conclusão: 26 px mobile / 28 px desktop, entrelinha ~1.2, margem superior de 16 px */}
          <h1 className="text-[26px] md:text-[28px] leading-[1.2] font-bold text-[#F9FAFB] mt-4 relative z-10">
            Quiz concluído
          </h1>

          {/* Três estrelas reais com animação escalonada festiva */}
          <div
            className="flex items-center gap-2 mt-4 relative z-10"
            aria-label={`${starsEarned} de 3 estrelas conquistadas`}
          >
            {[1, 2, 3].map((starIndex) => {
              const isEarned = starIndex <= starsEarned;
              const delayMs = (starIndex - 1) * 160 + 200;
              return (
                <div
                  key={starIndex}
                  className={isEarned ? 'animate-celebration-star motion-reduce:animate-none' : 'opacity-40'}
                  style={{
                    animationDelay: isEarned ? `${delayMs}ms` : '0ms',
                  }}
                >
                  <Star
                    size={36}
                    className={
                      isEarned
                        ? 'fill-[#FFC800] text-[#D9A700] drop-shadow-[0_2px_8px_rgba(255,200,0,0.4)]'
                        : 'fill-transparent text-[#9CA3AF]'
                    }
                    strokeWidth={2}
                  />
                </div>
              );
            })}
          </div>

          {/* Patamar atual: 14 px, entrelinha 20 px, 6 px de distância das estrelas */}
          <span className="text-[14px] leading-[20px] font-normal text-[#9CA3AF] mt-1.5 relative z-10">
            {getTierTitle()}
          </span>

          {/* Botão de retorno e navegação: cumpre apenas a função de saída */}
          <div className="w-full mt-6 relative z-10">
            <Button3D
              variant="quiz"
              size="lg"
              fullWidth
              pulse={true}
              onClick={onBack}
            >
              Voltar para a trilha
            </Button3D>
          </div>
        </div>
      </div>
    );
  }

  // ================= 4. TELA PRINCIPAL DE PERGUNTAS =================
  if (!currentQuestion || !shuffledData) {
    return null;
  }

  const levelProgressPct = Math.round(
    ((questionIndexInLevel + 1) / levelQuestions.length) * 100
  );

  return (
    <div className="w-full max-w-[640px] mx-auto px-0 md:px-4 py-4 md:py-6 flex flex-col md:justify-between md:min-h-[80vh] rounded-3xl bg-[#111827]">
      {/* Topo do Quiz: Indicador da Fase, Barra de Progresso e Vidas em Corações */}
      <div className="w-full space-y-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span
              className={`${QUIZ_THEME.typography.metadata} px-2.5 py-1 rounded-xl bg-[#58CC02] text-[#111827]`}
            >
              Fase {currentLevel} de 3
            </span>
            <span className={`${QUIZ_THEME.typography.metadata} text-[#9CA3AF]`}>
              {currentQuestion.nivelNome}
            </span>
          </div>

          {/* Contador de vidas com corações 3D táteis */}
          <LivesCounter lives={lives} maxLives={RULES.quiz.defaultLives} />
        </div>

        {/* Barra de Progresso do Nível com a tonalidade verde do Quiz */}
        <div className="w-full h-3 rounded-full bg-[#1F2937] overflow-hidden p-0.5 border border-[#374151]">
          <div
            className="h-full rounded-full transition-all duration-300 bg-[#58CC02]"
            style={{
              width: `${levelProgressPct}%`,
            }}
          />
        </div>
      </div>

      {/* Região de anúncio acessível para leitores de tela */}
      {hasAnswered && (
        <div className="sr-only" aria-live="polite">
          {selectedOptionIndex === shuffledData.correctIndex
            ? `Correto! ${currentQuestion.notaExplicativa}`
            : `Atenção: ${currentQuestion.notaExplicativa}`}
        </div>
      )}

      {/* Área da Pergunta: Espaçamento de 24 px entre os blocos principais */}
      <div className={`mt-6 mb-0 md:mb-6 ${QUIZ_THEME.spacing.blocksGap}`}>
        {/* Enunciado: Superfície neutra, borda neutra de 1 px, sem sombra inferior que pareça botão */}
        <div className="p-5 md:p-6 rounded-3xl bg-[#1F2937] border border-[#374151]">
          {/* Metadados da questão: 12 px, entrelinha 16 px, peso 600 */}
          <span className={`${QUIZ_THEME.typography.metadata} block mb-2 text-[#58CC02]`}>
            Questão {questionIndexInLevel + 1} de {levelQuestions.length}
          </span>
          {/* Enunciado: 18 px no mobile e 20 px no desktop, entrelinha 1,5, peso 600 */}
          <h1 className={QUIZ_THEME.typography.questionPrompt}>
            {currentQuestion.enunciado}
          </h1>
        </div>

        {/* Lista de Alternativas: Espaçamento de 12 px entre alternativas */}
        <div className={QUIZ_THEME.spacing.optionsGap}>
          {shuffledData.options.map((opt, index) => {
            const isSelected = selectedOptionIndex === index;
            const isCorrectOption = index === shuffledData.correctIndex;

            return (
              <QuizOption
                key={index}
                index={index}
                text={opt.text}
                isCorrectOption={isCorrectOption}
                isSelected={isSelected}
                hasAnswered={hasAnswered}
                explanation={currentQuestion.notaExplicativa}
                onSelect={() => handleSelectOption(index)}
              />
            );
          })}
        </div>
      </div>

      {/* Barra de Ação Inferior: 24 px de distância da última alternativa no mobile */}
      <div className="w-full mt-6 md:mt-0 pt-0 md:pt-4 pb-2">
        {hasAnswered ? (
          <Button3D
            variant={lives <= 0 ? 'stars' : 'quiz'}
            size="lg"
            fullWidth
            onClick={handleNext}
            className="flex items-center justify-center gap-2"
          >
            <span>{lives <= 0 ? 'Ver Pista Pedagógica' : 'Continuar'}</span>
            <ArrowRight size={20} strokeWidth={2.5} />
          </Button3D>
        ) : (
          <div className="h-[54px] flex items-center justify-center text-xs font-semibold text-[#9CA3AF]">
            Escolha uma das 4 alternativas acima
          </div>
        )}
      </div>
    </div>
  );
};
