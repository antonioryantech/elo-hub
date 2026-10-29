import { useState, useEffect, useCallback } from 'react';
import { RULES } from '../config/rules';
import { GameId, BadgeId, BadgeTier, HubProgressState } from '../types/progress';
import { resetQuizSessionQueues } from '../data/quizSessionManager';
import { resetTriagemSessionQueues } from '../data/triagemSessionManager';

export const INITIAL_STATE: HubProgressState = {
  schemaVersion: RULES.version.schemaVersion,
  totalStars: 0,
  games: {
    quiz: {
      gameId: 'quiz',
      stars: 0,
      completed: false,
      timesPlayed: 0,
    },
    'entre-linhas': {
      gameId: 'entre-linhas',
      stars: 0,
      completed: false,
      timesPlayed: 0,
    },
    triagem: {
      gameId: 'triagem',
      stars: 0,
      completed: false,
      timesPlayed: 0,
    },
  },
  badges: {
    compreender: 'locked',
    acolher: 'locked',
    encaminhar: 'locked',
    'agente-apoio': 'locked',
  },
  guideUnlocked: false,
  hasSeenHubTour: false,
};

function starsToTier(stars: number): BadgeTier {
  if (stars >= 3) return 'gold';
  if (stars >= 2) return 'silver';
  if (stars >= 1) return 'bronze';
  return 'locked';
}

function computeGlobalTier(tiers: BadgeTier[]): BadgeTier {
  if (tiers.some((t) => t === 'locked')) return 'locked';
  if (tiers.every((t) => t === 'gold')) return 'gold';
  if (tiers.every((t) => t === 'silver' || t === 'gold')) return 'silver';
  return 'bronze';
}

/**
 * Desbloqueio progressivo derivado do estado de conclusão:
 * - Quiz: sempre desbloqueado (etapa 1).
 * - Entre Linhas: desbloqueado se o Quiz foi concluído (ou se já havia progresso registrado).
 * - Triagem: desbloqueada se Entre Linhas foi concluído (ou se já havia progresso registrado).
 */
export function isGameUnlocked(gameId: GameId, games: HubProgressState['games']): boolean {
  if (gameId === 'quiz') return true;
  if (gameId === 'entre-linhas') {
    // Liberado se Quiz foi concluído ou se Entre Linhas já possui histórico (compatibilidade defensiva)
    return Boolean(games.quiz.completed || games['entre-linhas'].completed || games['entre-linhas'].stars > 0);
  }
  if (gameId === 'triagem') {
    // Liberado se Entre Linhas foi concluído ou se Triagem já possui histórico (compatibilidade defensiva)
    return Boolean(games['entre-linhas'].completed || games.triagem.completed || games.triagem.stars > 0);
  }
  return false;
}

/**
 * Mensagem explicativa sobre o que falta para liberar o jogo
 */
export function getGameUnlockRequirement(gameId: GameId): string {
  if (gameId === 'quiz') return '';
  if (gameId === 'entre-linhas') return 'Conclua o Quiz para liberar este jogo.';
  if (gameId === 'triagem') return 'Conclua o Entre Linhas para liberar este jogo.';
  return '';
}

function calculateDerivedState(games: HubProgressState['games']): {
  totalStars: number;
  badges: Record<BadgeId, BadgeTier>;
  guideUnlocked: boolean;
} {
  const quizStars = games.quiz.stars;
  const entreLinhasStars = games['entre-linhas'].stars;
  const triagemStars = games.triagem.stars;

  const totalStars = quizStars + entreLinhasStars + triagemStars;

  const compreenderTier = starsToTier(quizStars);
  const acolherTier = starsToTier(entreLinhasStars);
  const encaminharTier = starsToTier(triagemStars);

  const globalTier = computeGlobalTier([compreenderTier, acolherTier, encaminharTier]);

  // O Guia de Bolso é liberado após a conclusão da Triagem,
  // desacoplado da conquista de 3 estrelas ou do patamar do selo Agente de Apoio.
  const guideUnlocked = Boolean(games.triagem.completed || games.triagem.stars > 0);

  return {
    totalStars,
    badges: {
      compreender: compreenderTier,
      acolher: acolherTier,
      encaminhar: encaminharTier,
      'agente-apoio': globalTier,
    },
    guideUnlocked,
  };
}

function loadStateFromStorage(): HubProgressState {
  try {
    const raw = localStorage.getItem(RULES.version.storageKey);
    if (!raw) return INITIAL_STATE;

    const parsed = JSON.parse(raw);
    if (!parsed || parsed.schemaVersion !== RULES.version.schemaVersion || !parsed.games) {
      return INITIAL_STATE;
    }

    // Revalidação defensiva para garantir que todos os jogos existem
    const safeGames: HubProgressState['games'] = {
      quiz: {
        gameId: 'quiz',
        stars: Math.min(3, Math.max(0, Number(parsed.games.quiz?.stars || 0))),
        completed: Boolean(parsed.games.quiz?.completed),
        timesPlayed: Number(parsed.games.quiz?.timesPlayed || 0),
        bestAccuracyPct: parsed.games.quiz?.bestAccuracyPct,
      },
      'entre-linhas': {
        gameId: 'entre-linhas',
        stars: Math.min(3, Math.max(0, Number(parsed.games['entre-linhas']?.stars || 0))),
        completed: Boolean(parsed.games['entre-linhas']?.completed),
        timesPlayed: Number(parsed.games['entre-linhas']?.timesPlayed || 0),
        bestAccuracyPct: parsed.games['entre-linhas']?.bestAccuracyPct,
      },
      triagem: {
        gameId: 'triagem',
        stars: Math.min(3, Math.max(0, Number(parsed.games.triagem?.stars || 0))),
        completed: Boolean(parsed.games.triagem?.completed),
        timesPlayed: Number(parsed.games.triagem?.timesPlayed || 0),
        bestAccuracyPct: parsed.games.triagem?.bestAccuracyPct,
      },
    };

    const derived = calculateDerivedState(safeGames);

    // Validação de primeira visita: se o registro existir sem flag, preserva como visto; caso contrário, respeita valor salvo
    let hasSeenTour = false;
    if (typeof parsed.hasSeenHubTour === 'boolean') {
      hasSeenTour = parsed.hasSeenHubTour;
    } else {
      hasSeenTour = true;
    }

    return {
      schemaVersion: RULES.version.schemaVersion,
      totalStars: derived.totalStars,
      games: safeGames,
      badges: derived.badges,
      guideUnlocked: derived.guideUnlocked,
      hasSeenHubTour: hasSeenTour,
      lastPlayedGameId: parsed.lastPlayedGameId,
    };
  } catch (err) {
    console.error('Failed to load progress from localStorage:', err);
    return INITIAL_STATE;
  }
}

export function useProgressStore() {
  const [state, setState] = useState<HubProgressState>(() => loadStateFromStorage());
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(RULES.version.storageKey, JSON.stringify(state));
    } catch (err) {
      console.error('Failed to save progress to localStorage:', err);
    }
  }, [state]);

  const updateGameResult = useCallback(
    (gameId: GameId, newStars: number, accuracyPct?: number) => {
      setState((prev) => {
        const currentGame = prev.games[gameId];
        const bestStars = Math.max(currentGame.stars, Math.min(3, Math.max(0, newStars)));
        const bestAccuracy = Math.max(currentGame.bestAccuracyPct || 0, accuracyPct || 0);

        const updatedGames = {
          ...prev.games,
          [gameId]: {
            ...currentGame,
            stars: bestStars,
            completed: bestStars > 0 || currentGame.completed,
            completedAt: new Date().toISOString(),
            bestAccuracyPct: bestAccuracy,
            timesPlayed: currentGame.timesPlayed + 1,
          },
        };

        const derived = calculateDerivedState(updatedGames);

        return {
          ...prev,
          games: updatedGames,
          totalStars: derived.totalStars,
          badges: derived.badges,
          guideUnlocked: derived.guideUnlocked,
          lastPlayedGameId: gameId,
        };
      });
    },
    []
  );

  const resetProgress = useCallback(() => {
    try {
      localStorage.removeItem(RULES.version.storageKey);
    } catch (err) {
      console.error('Failed to clear storage:', err);
    }
    // Reinicia as filas de sorteio em memória dos jogos
    resetQuizSessionQueues();
    resetTriagemSessionQueues();
    setState(INITIAL_STATE);
  }, []);

  const setHasSeenHubTour = useCallback((seen: boolean) => {
    setState((prev) => ({
      ...prev,
      hasSeenHubTour: seen,
    }));
  }, []);

  return {
    state,
    isHydrated,
    updateGameResult,
    resetProgress,
    setHasSeenHubTour,
  };
}
