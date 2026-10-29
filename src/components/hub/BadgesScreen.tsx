import React from 'react';
import { Star, ArrowLeft } from 'lucide-react';
import { Button3D } from '../ui/Button3D';
import { BadgeTier, HubProgressState } from '../../types/progress';
import { BADGE_IMAGES, BadgeKey } from '../../data/badgeImages';

export interface BadgesScreenProps {
  progress: HubProgressState;
  onNavigateToGuide: () => void;
  onBack: () => void;
}

interface GameBadgeMeta {
  id: 'compreender' | 'acolher' | 'encaminhar';
  name: string;
  gameName: string;
  gameId: 'quiz' | 'entre-linhas' | 'triagem';
}

const GAME_BADGES: GameBadgeMeta[] = [
  {
    id: 'compreender',
    name: 'Compreender',
    gameName: 'Quiz',
    gameId: 'quiz',
  },
  {
    id: 'acolher',
    name: 'Acolher',
    gameName: 'Entre Linhas',
    gameId: 'entre-linhas',
  },
  {
    id: 'encaminhar',
    name: 'Encaminhar',
    gameName: 'Triagem',
    gameId: 'triagem',
  },
];

// Componente para silhueta monocromática dos selos com profundidade 3D em SVG vetorial de alto desempenho
interface SealSilhouetteProps {
  maskUrl?: string;
}

const SealSilhouette: React.FC<SealSilhouetteProps> = ({ maskUrl }) => {
  if (maskUrl) {
    const maskStyle: React.CSSProperties = {
      WebkitMaskImage: `url(${maskUrl})`,
      maskImage: `url(${maskUrl})`,
      WebkitMaskSize: 'contain',
      maskSize: 'contain',
      WebkitMaskRepeat: 'no-repeat',
      maskRepeat: 'no-repeat',
      WebkitMaskPosition: 'center',
      maskPosition: 'center',
    };

    return (
      <div
        className="relative w-[76px] h-[76px] sm:w-[92px] sm:h-[92px] flex items-center justify-center shrink-0 select-none"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 translate-y-[2.5px] sm:translate-y-[3px] pointer-events-none"
          style={{
            ...maskStyle,
            backgroundColor: '#1E2530',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            ...maskStyle,
            backgroundColor: '#374151',
          }}
        />
      </div>
    );
  }

  return (
    <div
      className="relative w-[76px] h-[76px] sm:w-[92px] sm:h-[92px] flex items-center justify-center shrink-0 select-none"
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 100" fill="none" className="w-full h-full drop-shadow-[0_3px_0_#1E2530]">
        <circle cx="50" cy="50" r="44" fill="#374151" stroke="#4B5563" strokeWidth="2.5" />
        <circle cx="50" cy="50" r="36" fill="#1F2937" stroke="#374151" strokeWidth="2" strokeDasharray="4 3" />
        <rect x="38" y="46" width="24" height="18" rx="3" fill="#374151" stroke="#6B7280" strokeWidth="2" />
        <path d="M43 46v-5a7 7 0 0 1 14 0v5" stroke="#6B7280" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </div>
  );
};

// Componente para silhueta monocromática do Guia de Bolso com formato natural do medalhão
const GuideSilhouette: React.FC = () => {
  const maskUrl = '/selos/Guia-de-Bolso.png';
  const maskStyle: React.CSSProperties = {
    WebkitMaskImage: `url(${maskUrl})`,
    maskImage: `url(${maskUrl})`,
    WebkitMaskSize: 'contain',
    maskSize: 'contain',
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
    WebkitMaskPosition: 'center',
    maskPosition: 'center',
  };

  return (
    <div
      className="relative w-[76px] h-[76px] sm:w-[92px] sm:h-[92px] flex items-center justify-center shrink-0 select-none"
      aria-hidden="true"
    >
      {/* Camada inferior discretamente deslocada para relevo sutil da base */}
      <div
        className="absolute inset-0 translate-y-[2px] sm:translate-y-[2.5px] pointer-events-none"
        style={{
          ...maskStyle,
          backgroundColor: '#1E2530',
        }}
      />
      {/* Camada principal monocromática da silhueta em tom neutro escuro */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          ...maskStyle,
          backgroundColor: '#374151',
        }}
      />
    </div>
  );
};

// Componente local para renderizar a arte do selo ou silhueta refinada quando bloqueado
interface BadgeArtProps {
  badgeId: BadgeKey;
  tier: BadgeTier;
  eager?: boolean;
}

const BadgeArt: React.FC<BadgeArtProps> = ({
  badgeId,
  tier,
  eager = false,
}) => {
  // Estado "A conquistar": silhueta monocromática discreta baseada no asset oficial da medalha
  if (tier === 'locked') {
    const maskUrl = BADGE_IMAGES[badgeId]?.bronze || BADGE_IMAGES[badgeId]?.gold;
    return <SealSilhouette maskUrl={maskUrl} />;
  }

  const imageSrc = BADGE_IMAGES[badgeId]?.[tier];
  if (!imageSrc) return null;

  return (
    <div className="w-[76px] h-[76px] sm:w-[92px] sm:h-[92px] flex items-center justify-center shrink-0 select-none">
      <img
        src={imageSrc}
        alt=""
        aria-hidden="true"
        draggable={false}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="w-full h-full object-contain pointer-events-none"
      />
    </div>
  );
};

// Estilos e rótulos por patamar
const getTierBadgeStyle = (tier: BadgeTier) => {
  switch (tier) {
    case 'gold':
      return {
        label: 'Patamar Ouro',
        bg: '#3F3207',
        border: '#D9A700',
        text: '#FFC800',
        iconColor: 'text-[#FFC800]',
      };
    case 'silver':
      return {
        label: 'Patamar Prata',
        bg: '#252F3E',
        border: '#9CA3AF',
        text: '#E5E7EB',
        iconColor: 'text-[#E5E7EB]',
      };
    case 'bronze':
      return {
        label: 'Patamar Bronze',
        bg: '#3A2016',
        border: '#B45309',
        text: '#F59E0B',
        iconColor: 'text-[#F59E0B]',
      };
    default:
      return {
        label: 'A conquistar',
        bg: '#1F2937',
        border: '#374151',
        text: '#9CA3AF',
        iconColor: 'text-[#9CA3AF]',
      };
  }
};

// Orientação realista de próximo objetivo para os selos dos jogos
function getGameBadgeGuidance(
  badgeId: 'compreender' | 'acolher' | 'encaminhar',
  tier: BadgeTier
): string {
  if (tier === 'gold') {
    return 'Patamar máximo alcançado.';
  }

  if (badgeId === 'compreender') {
    if (tier === 'locked') return 'Conclua o Quiz para conquistar este selo.';
    if (tier === 'bronze') return 'Acerte mais questões no Quiz para alcançar o Patamar Prata.';
    if (tier === 'silver') return 'Acerte todas as 15 questões sem errar para alcançar o Patamar Ouro.';
  }

  if (badgeId === 'acolher') {
    if (tier === 'locked') return 'Conclua os 2 diálogos para conquistar este selo.';
    if (tier === 'bronze') return 'Mantenha o vínculo de confiança acima de 60% para alcançar o Patamar Prata.';
    if (tier === 'silver') return 'Faça 100% de escolhas empáticas para alcançar o Patamar Ouro.';
  }

  if (badgeId === 'encaminhar') {
    if (tier === 'locked') return 'Conclua a Triagem para conquistar este selo.';
    if (tier === 'bronze') return 'Tenha no máximo 2 respostas inadequadas para alcançar o Patamar Prata.';
    if (tier === 'silver') return 'Encaminhe todos os 8 cenários com precisão para alcançar o Patamar Ouro.';
  }

  return '';
}

// Orientação realista para o selo conjunto Agente de Apoio
function getAgenteDeApoioGuidance(
  tier: BadgeTier,
  progress: HubProgressState
): string {
  if (tier === 'gold') {
    return 'Patamar máximo alcançado.';
  }

  if (tier === 'locked') {
    const missing: string[] = [];
    if (progress.badges.compreender === 'locked') missing.push('Quiz');
    if (progress.badges.acolher === 'locked') missing.push('Entre Linhas');
    if (progress.badges.encaminhar === 'locked') missing.push('Triagem');

    if (missing.length === 3) {
      return 'Falta concluir o Quiz, o Entre Linhas e a Triagem.';
    }
    if (missing.length === 2) {
      return `Falta concluir o ${missing[0]} e o ${missing[1]}.`;
    }
    if (missing.length === 1) {
      return `Falta concluir o ${missing[0]}.`;
    }
    return 'Conclua os três jogos para conquistar este selo.';
  }

  if (tier === 'bronze') {
    const needingPrata: string[] = [];
    if (progress.badges.compreender === 'bronze') needingPrata.push('Compreender');
    if (progress.badges.acolher === 'bronze') needingPrata.push('Acolher');
    if (progress.badges.encaminhar === 'bronze') needingPrata.push('Encaminhar');

    if (needingPrata.length > 0) {
      return `Para alcançar Prata, eleve ao patamar Prata: ${needingPrata.join(', ')}.`;
    }
    return 'Avance os selos dos jogos para alcançar o Patamar Prata.';
  }

  if (tier === 'silver') {
    const needingOuro: string[] = [];
    if (progress.badges.compreender !== 'gold') needingOuro.push('Compreender');
    if (progress.badges.acolher !== 'gold') needingOuro.push('Acolher');
    if (progress.badges.encaminhar !== 'gold') needingOuro.push('Encaminhar');

    if (needingOuro.length > 0) {
      return `Para alcançar Ouro, eleve ao patamar Ouro: ${needingOuro.join(', ')}.`;
    }
    return 'Avance os selos dos jogos para alcançar o Patamar Ouro.';
  }

  return '';
}

export const BadgesScreen: React.FC<BadgesScreenProps> = ({
  progress,
  onNavigateToGuide,
  onBack,
}) => {
  // Contagem de jogos concluídos
  const completedGamesCount = [
    progress.games.quiz.completed || progress.games.quiz.stars >= 1,
    progress.games['entre-linhas'].completed || progress.games['entre-linhas'].stars >= 1,
    progress.games.triagem.completed || progress.games.triagem.stars >= 1,
  ].filter(Boolean).length;

  const agenteTier = progress.badges['agente-apoio'] || 'locked';
  const agenteTierStyle = getTierBadgeStyle(agenteTier);
  const agenteGuidance = getAgenteDeApoioGuidance(agenteTier, progress);

  return (
    <div className="w-full max-w-[640px] mx-auto px-0 md:px-2 pt-1 pb-8 flex flex-col select-none">
      {/* Título principal do conteúdo */}
      <div className="mb-4 sm:mb-6">
        <h1
          id="meus-selos-title"
          className="text-xl sm:text-2xl font-bold text-[#F9FAFB] tracking-tight"
        >
          Meus Selos
        </h1>
      </div>

      <div className="space-y-4">
        {/* ================= 1. PRIMEIRO BLOCO: SELOS DOS JOGOS ================= */}
        <div className="space-y-3">
          <span className="text-[13px] font-bold text-[#9CA3AF] block">
            Selos dos jogos
          </span>

          <div className="space-y-3">
            {GAME_BADGES.map((badge, badgeIndex) => {
              const currentTier = progress.badges[badge.id] || 'locked';
              const tierStyle = getTierBadgeStyle(currentTier);
              const stars = progress.games[badge.gameId]?.stars || 0;
              const guidance = getGameBadgeGuidance(badge.id, currentTier);

              return (
                <div
                  key={badge.id}
                  className="py-3.5 px-3.5 sm:py-4 sm:px-4 bg-[#1F2937] border border-[#374151] rounded-2xl sm:rounded-[18px] flex items-center gap-3.5 sm:gap-4.5 text-left"
                >
                  {/* Arte definitiva do selo ou espaço circular reservado com silhueta refinada */}
                  <BadgeArt
                    badgeId={badge.id}
                    tier={currentTier}
                    eager={badgeIndex === 0}
                  />

                  {/* Informações textuais */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-[16px] leading-[22px] font-extrabold text-[#F9FAFB]">
                        {badge.name}
                      </h2>
                      <span className="text-[12px] leading-[16px] text-[#9CA3AF]">
                        · {badge.gameName}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <span
                        className="text-xs font-bold px-2 py-0.5 rounded-lg border"
                        style={{
                          backgroundColor: tierStyle.bg,
                          borderColor: tierStyle.border,
                          color: tierStyle.text,
                        }}
                      >
                        {tierStyle.label}
                      </span>

                      {/* Estrelas atuais com descrição acessível */}
                      <div
                        className="flex items-center gap-1"
                        aria-label={
                          stars > 0
                            ? `${stars} de 3 estrelas conquistadas`
                            : 'Nenhuma estrela conquistada (0 de 3)'
                        }
                      >
                        {[1, 2, 3].map((sIndex) => (
                          <Star
                            key={sIndex}
                            size={14}
                            className={
                              sIndex <= stars
                                ? 'fill-[#FFC800] text-[#D9A700]'
                                : 'fill-transparent text-[#4B5563]'
                            }
                            strokeWidth={2}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Orientação curta sobre o próximo objetivo */}
                    <p className="text-[12px] sm:text-[13px] leading-[18px] text-[#9CA3AF] mt-1.5">
                      {guidance}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Divisória discreta */}
        <div className="border-t border-[#374151]/60 my-1" />

        {/* ================= 2. SEGUNDO BLOCO: AGENTE DE APOIO ================= */}
        <div className="space-y-2 sm:space-y-3">
          <span className="text-[13px] font-bold text-[#9CA3AF] block">
            Conquista conjunta
          </span>

          <div className="py-3.5 px-3.5 sm:py-4 sm:px-4 bg-[#1F2937] border border-[#374151] rounded-2xl sm:rounded-[18px] flex items-center gap-3.5 sm:gap-4.5 text-left">
            {/* Arte definitiva do selo global ou espaço circular reservado com silhueta refinada */}
            <BadgeArt
              badgeId="agente-apoio"
              tier={agenteTier}
            />

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-[16px] leading-[22px] font-extrabold text-[#F9FAFB]">
                  Agente de Apoio
                </h2>
                <span
                  className="text-xs font-bold px-2 py-0.5 rounded-lg border"
                  style={{
                    backgroundColor: agenteTierStyle.bg,
                    borderColor: agenteTierStyle.border,
                    color: agenteTierStyle.text,
                  }}
                >
                  {agenteTierStyle.label}
                </span>
              </div>

              {/* Explicação única */}
              <p className="text-[12px] sm:text-[13px] leading-[18px] text-[#9CA3AF] mt-1.5">
                Seu patamar acompanha o menor patamar entre os três selos dos jogos.
              </p>

              {/* Orientação de progresso */}
              <p className="text-[12px] sm:text-[13px] font-semibold text-[#CE82FF] mt-1.5 leading-[18px]">
                {agenteGuidance}
              </p>
            </div>
          </div>
        </div>

        {/* ================= 3. TERCEIRO BLOCO: GUIA DE BOLSO ================= */}
        <div className="space-y-2 sm:space-y-3">
          <div className="py-3.5 px-3.5 sm:py-4 sm:px-4 bg-[#1F2937] border border-[#374151] rounded-2xl sm:rounded-[18px] text-left">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
              <div className="flex items-start sm:items-center gap-3 sm:gap-4.5">
                {progress.guideUnlocked ? (
                  <div
                    className="w-[76px] h-[76px] sm:w-[92px] sm:h-[92px] flex items-center justify-center shrink-0 select-none"
                    aria-hidden="true"
                  >
                    <img
                      src="/selos/Guia-de-Bolso.png"
                      alt=""
                      draggable={false}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain pointer-events-none"
                    />
                  </div>
                ) : (
                  <GuideSilhouette />
                )}

                <div className="flex-1 min-w-0">
                  <h2 className="text-[16px] leading-[22px] font-extrabold text-[#F9FAFB]">
                    Guia de Bolso
                  </h2>

                  {progress.guideUnlocked ? (
                    <p className="text-[12px] sm:text-[13px] leading-[18px] text-[#9CA3AF] mt-1">
                      Disponível para consulta e download.
                    </p>
                  ) : (
                    <div>
                      <p className="text-[12px] sm:text-[13px] leading-[18px] text-[#9CA3AF] mt-1">
                        Conclua os três mini-jogos para liberar a consulta e o download.
                      </p>
                      <span className="text-xs font-semibold text-[#1CB0F6] block mt-1">
                        {completedGamesCount} de 3 mini-jogos concluídos
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {progress.guideUnlocked && (
                <div className="sm:shrink-0 self-start sm:self-center mt-1 sm:mt-0">
                  <Button3D
                    variant="stars"
                    size="sm"
                    className="min-h-[44px]"
                    onClick={onNavigateToGuide}
                  >
                    Abrir Guia de Bolso
                  </Button3D>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ================= 4. BOTÃO VOLTAR PARA A TRILHA ================= */}
        <div className="w-full mt-6 pt-4 border-t border-[#374151]/50">
          <Button3D
            variant="neutral"
            fullWidth
            size="lg"
            onClick={onBack}
            aria-label="Voltar para a Trilha"
          >
            <span className="flex items-center justify-center gap-2">
              <ArrowLeft size={18} strokeWidth={2.5} />
              <span>Voltar para a Trilha</span>
            </span>
          </Button3D>
        </div>
      </div>
    </div>
  );
};
