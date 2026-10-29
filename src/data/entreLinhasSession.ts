// Módulo de Gerenciamento de Sessão e Embaralhamento do Entre Linhas (Selo Acolher)
// Responsável pelo embaralhamento Fisher-Yates das alternativas de cada turno por partida.

import { CaseScenario, DialogueOption } from './entreLinhasCases';

export type TurnOptionsMap = Record<string, DialogueOption[]>;

/**
 * Algoritmo Fisher-Yates puro e imutável.
 * Não utiliza sort(() => Math.random() - 0.5) e preserva o array original.
 */
export function shuffleArray<T>(array: readonly T[], random: () => number = Math.random): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Gera um mapa de alternativas embaralhadas para todos os turnos de uma partida.
 * A estrutura é indexada pelo turn.id (ex: 'c1-t1', 'c1-t2', 'c1-t3', 'c2-t1', 'c2-t2', 'c2-t3').
 * Os arrays originais de CaseScenario não são mutados.
 */
export function generateShuffledCasesOptions(
  cases: readonly CaseScenario[],
  random: () => number = Math.random
): TurnOptionsMap {
  const turnMap: TurnOptionsMap = {};

  for (const scenario of cases) {
    for (const turn of scenario.turnos) {
      turnMap[turn.id] = shuffleArray(turn.opcoes, random);
    }
  }

  return turnMap;
}
