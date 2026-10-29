// Mapeamento oficial das artes definitivas dos selos em public/selos
export type BadgeKey = 'compreender' | 'acolher' | 'encaminhar' | 'agente-apoio';

export const BADGE_IMAGES: Record<
  BadgeKey,
  Record<'bronze' | 'silver' | 'gold', string>
> = {
  compreender: {
    bronze: '/selos/Compreender-Bronze.png',
    silver: '/selos/Compreender-Prata.png',
    gold: '/selos/Compreender-Ouro.png',
  },
  acolher: {
    bronze: '/selos/Acolher-Bronze.png',
    silver: '/selos/Acolher-Prata.png',
    gold: '/selos/Acolher-Ouro.png',
  },
  encaminhar: {
    bronze: '/selos/Encaminhar-Bronze.png',
    silver: '/selos/Encaminhar-Prata.png',
    gold: '/selos/Encaminhar-Ouro.png',
  },
  'agente-apoio': {
    bronze: '/selos/Agente-de-Apoio-Bronze.png',
    silver: '/selos/Agente-de-Apoio-Prata.png',
    gold: '/selos/Agente-de-Apoio-Ouro.png',
  },
};

/**
 * Retorna o caminho público da arte do selo correspondente à quantidade de estrelas obtida
 * na partida que está sendo concluída:
 * 1 estrela -> Bronze (scooper)
 * 2 estrelas -> Prata (silver)
 * 3 estrelas -> Ouro (gold)
 */
export function getBadgeImageForStars(
  badgeId: 'compreender' | 'acolher' | 'encaminhar',
  stars: number
): string | null {
  if (stars >= 3) return BADGE_IMAGES[badgeId].gold;
  if (stars === 2) return BADGE_IMAGES[badgeId].silver;
  if (stars === 1) return BADGE_IMAGES[badgeId].bronze;
  return null;
}
