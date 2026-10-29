// Tipos para estado de progresso, estrelas, selos e trilha

export type GameId = 'quiz' | 'entre-linhas' | 'triagem';

export type BadgeTier = 'locked' | 'bronze' | 'silver' | 'gold';

export interface GameProgress {
  gameId: GameId;
  stars: number; // 0 a 3
  completed: boolean;
  completedAt?: string;
  bestAccuracyPct?: number;
  timesPlayed: number;
}

export type BadgeId = 'compreender' | 'acolher' | 'encaminhar' | 'agente-apoio';

export interface BadgeInfo {
  id: BadgeId;
  title: string;
  subtitle: string;
  gameId?: GameId;
  tier: BadgeTier;
  description: string;
  howToEarn: string;
  iconName: string;
}

export interface HubProgressState {
  schemaVersion: number;
  totalStars: number; // 0 a 9
  games: Record<GameId, GameProgress>;
  badges: Record<BadgeId, BadgeTier>;
  guideUnlocked: boolean;
  hasSeenHubTour?: boolean;
  lastPlayedGameId?: GameId;
}

export interface TrailNodeData {
  id: GameId | 'guide-reward';
  type: 'game' | 'reward';
  sectionNumber: number;
  sectionTitle: string;
  title: string;
  subtitle: string;
  accent: 'quiz' | 'entreLinhas' | 'triagem' | 'guide';
  stars: number;
  isCompleted: boolean;
  isUnlocked: boolean;
  isRecommended: boolean;
  statusText: string;
}
