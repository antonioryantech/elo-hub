/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Map, Award, BookOpen } from 'lucide-react';
import { useProgressStore, isGameUnlocked } from './state/useProgressStore';
import { TopBar } from './components/hub/TopBar';
import { TrailMap } from './components/hub/TrailMap';
import { BadgesScreen } from './components/hub/BadgesScreen';
import { SidebarNav } from './components/hub/SidebarNav';
import { HubTour } from './components/hub/HubTour';
import { QuizScreen } from './components/games/quiz/QuizScreen';
import { EntreLinhasScreen } from './components/games/entre-linhas/EntreLinhasScreen';
import { TriagemScreen } from './components/games/triagem/TriagemScreen';
import { GuideScreen } from './components/guide/GuideScreen';
import { Button3D } from './components/ui/Button3D';
import { OfflineIndicator } from './components/ui/OfflineIndicator';
import { GameId } from './types/progress';

export type ScreenState = 'hub' | 'badges' | 'quiz' | 'entre-linhas' | 'triagem' | 'guide';

export default function App() {
  const {
    state: progress,
    isHydrated,
    updateGameResult,
    resetProgress,
    setHasSeenHubTour,
  } = useProgressStore();

  const [currentScreen, setCurrentScreen] = useState<ScreenState>('hub');
  const [justCompletedGame, setJustCompletedGame] = useState<GameId | null>(null);

  // Tour de introdução: exibido no Hub na primeira visita do usuário (após hidratação do storage)
  const isTourVisible = isHydrated && progress.hasSeenHubTour === false && currentScreen === 'hub';

  // Direcionar foco visível ao Quiz após o tour fechar (sem iniciar o jogo automaticamente)
  const focusQuizNode = () => {
    setTimeout(() => {
      const quizButton = document.getElementById('trail-node-quiz');
      if (quizButton) {
        const prefersReducedMotion =
          typeof window !== 'undefined' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        quizButton.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'center',
        });
        quizButton.focus({ preventScroll: true });
      }
    }, 50);
  };

  const handleCloseTour = () => {
    setHasSeenHubTour(true);
  };

  const handleCompleteTour = () => {
    setHasSeenHubTour(true);
    focusQuizNode();
  };

  // Rolagem ao topo respeitando a preferência de movimento reduzido
  const scrollToTop = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const [isGameInProgress, setIsGameInProgress] = useState(false);

  const handleSelectGame = (gameId: GameId) => {
    // Validação defensiva: nós bloqueados não podem iniciar o jogo
    if (!isGameUnlocked(gameId, progress.games)) {
      return;
    }
    setIsGameInProgress(false);
    setCurrentScreen(gameId);
    scrollToTop();
  };

  const [showExitConfirmModal, setShowExitConfirmModal] = useState(false);

  const handleSelectGuide = () => {
    setIsGameInProgress(false);
    setCurrentScreen('guide');
    scrollToTop();
  };

  const handleSelectBadges = () => {
    setIsGameInProgress(false);
    setCurrentScreen('badges');
    scrollToTop();
  };

  const handleBackToHub = () => {
    if (isGameInProgress) {
      setShowExitConfirmModal(true);
      return;
    }

    setIsGameInProgress(false);
    setCurrentScreen('hub');
    scrollToTop();
  };

  const handleConfirmExit = () => {
    setShowExitConfirmModal(false);
    setIsGameInProgress(false);
    setCurrentScreen('hub');
    scrollToTop();
  };

  const getActiveGameVariant = (): 'quiz' | 'entreLinhas' | 'triagem' => {
    if (currentScreen === 'entre-linhas') return 'entreLinhas';
    if (currentScreen === 'triagem') return 'triagem';
    return 'quiz';
  };

  const getScreenTitle = () => {
    switch (currentScreen) {
      case 'quiz':
        return 'Quiz';
      case 'entre-linhas':
        return 'Entre Linhas';
      case 'triagem':
        return 'Triagem';
      case 'guide':
        return 'Guia de Bolso';
      case 'badges':
        return 'Selos';
      default:
        return undefined;
    }
  };

  return (
    <div className="min-h-screen bg-[#111827] text-[#F9FAFB] flex selection:bg-[#58CC02]/30 selection:text-[#F9FAFB]">
      {/* 1. Sidebar Fixa à Esquerda no Desktop (>= md: 768px) */}
      <div className="hidden md:block w-64 shrink-0">
        <SidebarNav
          currentScreen={currentScreen}
          onNavigate={(screen) => {
            setCurrentScreen(screen);
            scrollToTop();
          }}
          progress={progress}
        />
      </div>

      {/* 2. Conteúdo Principal Fluido (ocupa todo o espaço restante) */}
      <div className="flex-1 flex flex-col min-h-screen min-w-0">
        {/* TopBar conectada em toda a largura do conteúdo */}
        <TopBar
          currentScreen={currentScreen}
          totalStars={progress.totalStars}
          onBack={handleBackToHub}
          onOpenBadges={handleSelectBadges}
          titleOverride={getScreenTitle()}
        />

        {/* Área Central de Visualização */}
        <main
          className={`flex-1 flex flex-col w-full px-4 md:px-6 py-4 md:py-6 ${
            currentScreen === 'hub' || currentScreen === 'badges' || currentScreen === 'guide'
              ? 'pb-[calc(6rem+env(safe-area-inset-bottom,0px))] md:pb-6'
              : ''
          }`}
        >
          {currentScreen === 'hub' && (
            <div className="w-full max-w-[640px] mx-auto flex flex-col items-center">
              <TrailMap
                progress={progress}
                justCompletedGame={justCompletedGame}
                onClearJustCompleted={() => setJustCompletedGame(null)}
                onSelectGame={handleSelectGame}
                onSelectGuide={handleSelectGuide}
              />
            </div>
          )}

          {currentScreen === 'badges' && (
            <BadgesScreen
              progress={progress}
              onNavigateToGuide={handleSelectGuide}
              onBack={handleBackToHub}
            />
          )}

          {currentScreen !== 'hub' && currentScreen !== 'badges' && (
            <div className="w-full max-w-4xl mx-auto flex-1 flex flex-col justify-center">
              {currentScreen === 'quiz' && (
                <QuizScreen
                  currentStars={progress.games.quiz.stars}
                  onBack={handleBackToHub}
                  onGameStateChange={setIsGameInProgress}
                  onComplete={(stars, accuracyPct) => {
                    const wasCompleted = progress.games.quiz.completed;
                    const willBeCompleted = stars > 0 || wasCompleted;
                    if (!wasCompleted && willBeCompleted) {
                      setJustCompletedGame('quiz');
                    }
                    updateGameResult('quiz', stars, accuracyPct);
                  }}
                />
              )}

              {currentScreen === 'entre-linhas' && (
                <EntreLinhasScreen
                  currentStars={progress.games['entre-linhas'].stars}
                  onBack={handleBackToHub}
                  onGameStateChange={setIsGameInProgress}
                  onComplete={(stars, accuracyPct) => {
                    const wasCompleted = progress.games['entre-linhas'].completed;
                    const willBeCompleted = stars > 0 || wasCompleted;
                    if (!wasCompleted && willBeCompleted) {
                      setJustCompletedGame('entre-linhas');
                    }
                    updateGameResult('entre-linhas', stars, accuracyPct);
                  }}
                />
              )}

              {currentScreen === 'triagem' && (
                <TriagemScreen
                  currentStars={progress.games.triagem.stars}
                  isGuideUnlocked={progress.guideUnlocked}
                  onBack={handleBackToHub}
                  onGameStateChange={setIsGameInProgress}
                  onComplete={(stars: number, accuracyPct: number) => {
                    const wasCompleted = progress.games.triagem.completed;
                    const willBeCompleted = stars > 0 || wasCompleted;
                    if (!wasCompleted && willBeCompleted) {
                      setJustCompletedGame('triagem');
                    }
                    updateGameResult('triagem', stars, accuracyPct);
                  }}
                />
              )}

              {currentScreen === 'guide' && (
                <GuideScreen progress={progress} onBack={handleBackToHub} />
              )}
            </div>
          )}
        </main>

        {/* Barra de Navegação Inferior para Mobile (visível nas telas de 1º nível: Trilha, Selos e Guia) */}
        {(currentScreen === 'hub' || currentScreen === 'badges' || currentScreen === 'guide') && (
          <nav
            aria-label="Navegação móvel"
            className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#111827]/95 backdrop-blur-md border-t-2 border-[#1F2937] px-6 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))] flex items-center justify-around select-none shadow-xl"
          >
            <button
              type="button"
              onClick={() => handleBackToHub()}
              aria-current={currentScreen === 'hub' ? 'page' : undefined}
              className={`min-w-[48px] min-h-[48px] py-1 px-3 flex flex-col items-center justify-center gap-1 outline-none cursor-pointer rounded-xl transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] focus-visible:ring-[#58CC02] ${
                currentScreen === 'hub'
                  ? 'text-[#58CC02]'
                  : 'text-[#9CA3AF] hover:text-[#F9FAFB] active:text-[#F9FAFB]'
              }`}
            >
              <Map
                className={`w-6 h-6 ${currentScreen === 'hub' ? 'text-[#58CC02]' : 'text-[#9CA3AF]'}`}
                strokeWidth={2.5}
              />
              <span className="text-[12px] font-extrabold tracking-tight">Trilha</span>
            </button>

            <button
              type="button"
              onClick={handleSelectBadges}
              aria-current={currentScreen === 'badges' ? 'page' : undefined}
              className={`min-w-[48px] min-h-[48px] py-1 px-3 flex flex-col items-center justify-center gap-1 outline-none cursor-pointer rounded-xl transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] focus-visible:ring-[#CE82FF] ${
                currentScreen === 'badges'
                  ? 'text-[#CE82FF]'
                  : 'text-[#9CA3AF] hover:text-[#F9FAFB] active:text-[#F9FAFB]'
              }`}
            >
              <Award
                className={`w-6 h-6 ${currentScreen === 'badges' ? 'text-[#CE82FF]' : 'text-[#9CA3AF]'}`}
                strokeWidth={2.5}
              />
              <span className="text-[12px] font-extrabold tracking-tight">Selos</span>
            </button>

            <button
              type="button"
              onClick={handleSelectGuide}
              aria-current={currentScreen === 'guide' ? 'page' : undefined}
              className={`min-w-[48px] min-h-[48px] py-1 px-3 flex flex-col items-center justify-center gap-1 outline-none cursor-pointer rounded-xl transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827] focus-visible:ring-[#FFC800] ${
                currentScreen === 'guide'
                  ? 'text-[#FFC800]'
                  : 'text-[#9CA3AF] hover:text-[#F9FAFB] active:text-[#F9FAFB]'
              }`}
            >
              <BookOpen
                className={`w-6 h-6 ${currentScreen === 'guide' ? 'text-[#FFC800]' : 'text-[#9CA3AF]'}`}
                strokeWidth={2.5}
              />
              <span className="text-[12px] font-extrabold tracking-tight">Guia</span>
            </button>
          </nav>
        )}
      </div>

      {/* Tour inicial de boas-vindas na primeira visita ao Hub */}
      <HubTour
        isOpen={isTourVisible}
        onClose={handleCloseTour}
        onComplete={handleCompleteTour}
      />

      {/* Modal de Confirmação de Saída de Partida em Andamento */}
      {showExitConfirmModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111827]/80 backdrop-blur-sm animate-in fade-in duration-150 select-none"
        >
          <div className="w-full max-w-md p-6 rounded-3xl bg-[#1F2937] border-2 border-[#374151] shadow-2xl flex flex-col text-left space-y-4 animate-in zoom-in-95 duration-200">
            <h2 id="exit-modal-title" className="text-xl font-extrabold text-[#F9FAFB] tracking-tight">
              Sair da partida em andamento?
            </h2>
            <p className="text-sm leading-relaxed text-[#9CA3AF]">
              Seu progresso nesta partida será perdido. Deseja realmente interromper o jogo e voltar para a Trilha?
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <Button3D
                variant={getActiveGameVariant()}
                fullWidth
                size="md"
                onClick={() => setShowExitConfirmModal(false)}
              >
                Continuar jogando
              </Button3D>
              <Button3D
                variant="neutral"
                fullWidth
                size="md"
                onClick={handleConfirmExit}
              >
                Sair do jogo
              </Button3D>
            </div>
          </div>
        </div>
      )}

      {/* Indicador de conectividade e funcionamento offline */}
      <OfflineIndicator />
    </div>
  );
}
