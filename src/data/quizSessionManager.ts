// Módulo de Gerenciamento da Sessão e Sorteio do Quiz (Selo Compreender)
// Controla em memória a rotação de questões por grupo temático e o embaralhamento Fisher-Yates

import { QUIZ_QUESTIONS, QuizQuestion } from './quizQuestions';

export interface ShuffledQuestionOptions {
  options: { text: string }[];
  correctIndex: number;
}

export interface QuizMatchPlan {
  1: QuizQuestion[];
  2: QuizQuestion[];
  3: QuizQuestion[];
}

// Algoritmo Fisher-Yates puro e imutável
export function shuffleArray<T>(array: readonly T[], random: () => number = Math.random): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// Embaralhador estável de alternativas que preserva a identidade da opção correta
export function shuffleQuestionAlternatives(
  question: QuizQuestion,
  random: () => number = Math.random
): ShuffledQuestionOptions {
  const indexed = question.alternativas.map((text, originalIndex) => ({
    text,
    isCorrect: originalIndex === question.correta,
  }));

  const shuffled = shuffleArray(indexed, random);

  return {
    options: shuffled.map((item) => ({ text: item.text })),
    correctIndex: shuffled.findIndex((item) => item.isCorrect),
  };
}

// Definição dos 5 grupos temáticos por nível
export const QUIZ_GROUPS_BY_LEVEL = {
  1: ['q1-fisica', 'q1-psicologica', 'q1-sexual', 'q1-patrimonial', 'q1-moral'],
  2: ['q2-culpabilizacao', 'q2-escuta', 'q2-autonomia', 'q2-privacidade', 'q2-limites'],
  3: ['q3-uepa-papel', 'q3-ouvidoria', 'q3-urgencia', 'q3-sos-despacho', 'q3-sos-web'],
} as const;

interface GroupQueueState {
  queue: string[];
  lastConsumedId: string | null;
}

// Estado em memória das filas durante a sessão do usuário
const sessionGroupQueues: Map<string, GroupQueueState> = new Map();

// Reinicia o estado das filas em memória ao reiniciar o progresso da aplicação
export function resetQuizSessionQueues(): void {
  sessionGroupQueues.clear();
}

// Obtém o próximo ID de um grupo temático respeitando o ciclo de 6 questões e sem repetição imediata
function consumeNextQuestionIdForGroup(
  grupoId: string,
  random: () => number = Math.random
): string {
  let state = sessionGroupQueues.get(grupoId);

  if (!state) {
    state = {
      queue: [],
      lastConsumedId: null,
    };
    sessionGroupQueues.set(grupoId, state);
  }

  // Se a fila do ciclo atual acabou, reabastece e reembaralha os 6 IDs
  if (state.queue.length === 0) {
    const groupQuestionIds = QUIZ_QUESTIONS.filter((q) => q.grupoId === grupoId).map(
      (q) => q.id
    );

    if (groupQuestionIds.length === 0) {
      throw new Error(`Nenhuma questão encontrada para o grupo ${grupoId}`);
    }

    const shuffled = shuffleArray(groupQuestionIds, random);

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

// Gera o plano de 15 questões de uma nova partida
// - 5 questões no Nível 1 (1 de cada grupo, com ordem das 5 embaralhada)
// - 5 questões no Nível 2 (1 de cada grupo, com ordem das 5 embaralhada)
// - 5 questões no Nível 3 (1 de cada grupo, com ordem das 5 embaralhada)
export function generateQuizMatchPlan(
  random: () => number = Math.random
): QuizMatchPlan {
  const getQuestionsForLevel = (nivel: 1 | 2 | 3): QuizQuestion[] => {
    const groups = QUIZ_GROUPS_BY_LEVEL[nivel];
    const selected: QuizQuestion[] = [];

    for (const grupoId of groups) {
      const questionId = consumeNextQuestionIdForGroup(grupoId, random);
      const question = QUIZ_QUESTIONS.find((q) => q.id === questionId);

      if (!question) {
        throw new Error(`Questão com ID ${questionId} não localizada no banco.`);
      }

      selected.push(question);
    }

    // Embaralha a ordem de apresentação das 5 questões dentro da fase
    return shuffleArray(selected, random);
  };

  return {
    1: getQuestionsForLevel(1),
    2: getQuestionsForLevel(2),
    3: getQuestionsForLevel(3),
  };
}
