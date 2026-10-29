// Módulo de Gerenciamento da Sessão e Sorteio da Triagem (Selo Encaminhar)
// Controla em memória a rotação de cenários por família pedagógica e o embaralhamento Fisher-Yates
// Garante exatamente 8 cenários por partida (1 de cada uma das 8 famílias pedagógicas: 4 UEPA e 4 SOS Mulher)

import { TRIAGEM_SCENARIOS, TriagemScenario } from './triagemScenarios';
import { RULES } from '../config/rules';

// Algoritmo Fisher-Yates puro e imutável
export function shuffleArray<T>(array: readonly T[], random: () => number = Math.random): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// As 8 famílias pedagógicas oficiais (4 UEPA por Elas e 4 SOS Mulher 190)
export const TRIAGEM_FAMILIES = [
  'f-uepa-condicionamento',
  'f-sos-perseguicao-imediata',
  'f-uepa-importunacao',
  'f-sos-invasao-abrigo',
  'f-uepa-historico-registro',
  'f-sos-silencioso-impossibilidade',
  'f-uepa-pos-fato-seguro',
  'f-sos-escalada-urgente',
] as const;

interface FamilyQueueState {
  queue: string[];
  lastConsumedId: string | null;
}

// Estado em memória das filas das famílias durante a sessão do usuário
const sessionFamilyQueues: Map<string, FamilyQueueState> = new Map();

// Reinicia o estado das filas em memória ao reiniciar o progresso da aplicação
export function resetTriagemSessionQueues(): void {
  sessionFamilyQueues.clear();
}

// Obtém o próximo ID de uma família pedagógica respeitando o ciclo de 4 variantes e sem repetição imediata
export function consumeNextScenarioIdForFamily(
  familiaId: string,
  random: () => number = Math.random
): string {
  let state = sessionFamilyQueues.get(familiaId);

  if (!state) {
    state = {
      queue: [],
      lastConsumedId: null,
    };
    sessionFamilyQueues.set(familiaId, state);
  }

  // Se a fila do ciclo atual acabou, reabastece e reembaralha os 4 IDs da família
  if (state.queue.length === 0) {
    const familyScenarioIds = TRIAGEM_SCENARIOS.filter((s) => s.familiaId === familiaId).map(
      (s) => s.id
    );

    if (familyScenarioIds.length === 0) {
      throw new Error(`Nenhum cenário encontrado para a família pedagógica ${familiaId}`);
    }

    const shuffled = shuffleArray(familyScenarioIds, random);

    // Evita repetição imediata entre o último consumido do ciclo anterior e o primeiro do novo
    if (
      state.lastConsumedId !== null &&
      shuffled.length > 1 &&
      shuffled[0] === state.lastConsumedId
    ) {
      // Troca o primeiro elemento com o último do ciclo
      const lastIndex = shuffled.length - 1;
      [shuffled[0], shuffled[lastIndex]] = [shuffled[lastIndex], shuffled[0]];
    }

    state.queue = shuffled;
  }

  const nextId = state.queue.shift()!;
  state.lastConsumedId = nextId;
  return nextId;
}

// Gera a seleção oficial de exatamente 8 cenários para uma nova partida:
// - Exatamente 1 cenário de cada uma das 8 famílias pedagógicas
// - Exatamente 4 cenários com destino UEPA por Elas
// - Exatamente 4 cenários com destino SOS Mulher 190
// - Ordem final embaralhada, sem alternância obrigatória entre destinos
// - Nenhum ID repetido na partida
export function generateTriagemMatchPlan(
  random: () => number = Math.random
): TriagemScenario[] {
  const selectedScenarios: TriagemScenario[] = [];

  for (const familiaId of TRIAGEM_FAMILIES) {
    const scenarioId = consumeNextScenarioIdForFamily(familiaId, random);
    const scenario = TRIAGEM_SCENARIOS.find((s) => s.id === scenarioId);
    if (!scenario) {
      throw new Error(`Cenário com ID ${scenarioId} não localizado no banco.`);
    }
    selectedScenarios.push(scenario);
  }

  if (selectedScenarios.length !== RULES.triagem.scenariosCount) {
    throw new Error(
      `Seleção gerou ${selectedScenarios.length} cenários, esperado ${RULES.triagem.scenariosCount}`
    );
  }

  // Embaralha a ordem final dos 8 cenários sem impor padrão previsível de alternância
  return shuffleArray(selectedScenarios, random);
}
