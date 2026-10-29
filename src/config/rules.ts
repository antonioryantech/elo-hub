// Constantes de regras do jogo e da progressão
// Todas as métricas, limiares de estrelas, vidas e timers ficam centralizados aqui.

export const RULES = {
  version: {
    schemaVersion: 1,
    storageKey: 'hub_educacional_protecao_mulher_progress_v1',
  },
  stars: {
    maxPerGame: 3,
    totalGames: 3,
    maxTotalStars: 9,
    // Limiares de aproveitamento para conquista de estrelas
    thresholds: {
      threeStarsThresholdPct: 0, // 0% de respostas inadequadas
      twoStarsThresholdPct: 25, // Até 25% de respostas inadequadas
      oneStarThresholdPct: 100, // Conclusão do jogo
    },
  },
  quiz: {
    levelsCount: 3,
    questionsPerLevel: 5,
    totalQuestions: 15,
    defaultLives: 3,
  },
  entreLinhas: {
    totalCases: 2,
    initialTrust: 50,
    minTrust: 0,
    maxTrust: 100,
  },
  triagem: {
    scenariosCount: 8,
    timerSecondsPerScenario: 15,
  },
  badges: {
    totalBadges: 4,
    tiers: ['locked', 'bronze', 'silver', 'gold'] as const,
    // O Guia de Bolso é liberado pela conclusão do percurso (Triagem),
    // desacoplado da pontuação de estrelas ou do patamar do selo agente-apoio.
    guideUnlockBadge: 'agente-apoio',
    guideUnlockTier: 'bronze',
  },
  ui: {
    mobileMaxWidthPx: 480,
    button3DDepthPx: 4,
    nodeSizePx: 84,
  },
} as const;
