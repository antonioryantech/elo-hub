// Tokens de tema centralizados conforme diretrizes de design do Hub
// Base: Duolingo Dark com estética tátil 3D e respeito rigoroso à regra 60-30-10

export const THEME = {
  bg: {
    base: '#111827', // Fundo escuro grafite/chumbo oficial
    surface: '#1F2937', // Cartões, cabeçalhos e superfícies secundárias
    surfaceLight: '#283548', // Hover e elevações
    border: '#374151', // Borda padrão sutil
    borderLight: '#4B5563',
  },
  text: {
    primary: '#F9FAFB',
    secondary: '#9CA3AF',
    muted: '#9CA3AF',
    inverse: '#111827',
  },
  accents: {
    quiz: {
      id: 'quiz',
      name: 'Quiz',
      badgeName: 'Compreender',
      main: '#58CC02',
      dark: '#46A302',
      light: '#76DC28',
      surface: '#1A3311',
      border: '#2E5E1B',
      text: '#58CC02',
      buttonText: '#111827',
      focusRing: '#58CC02',
    },
    entreLinhas: {
      id: 'entre-linhas',
      name: 'Entre Linhas',
      badgeName: 'Acolher',
      main: '#CE82FF',
      dark: '#A560D9',
      light: '#DC9EFF',
      surface: '#331B42',
      border: '#5D2E7C',
      text: '#CE82FF',
      buttonText: '#111827',
      focusRing: '#CE82FF',
    },
    triagem: {
      id: 'triagem',
      name: 'Triagem',
      badgeName: 'Encaminhar',
      main: '#1CB0F6',
      dark: '#1899D6',
      light: '#47C2F8',
      surface: '#122D42',
      border: '#1D537A',
      text: '#1CB0F6',
      buttonText: '#111827',
      focusRing: '#1CB0F6',
    },
    stars: {
      id: 'stars',
      main: '#FFC800',
      dark: '#D9A700',
      light: '#FFD733',
      surface: '#3F3207',
      border: '#7A600D',
      text: '#FFC800',
      buttonText: '#111827',
      focusRing: '#FFC800',
    },
    lives: {
      id: 'lives',
      main: '#FF4B4B',
      dark: '#EA2B2B',
      light: '#FF6E6E',
      surface: '#3D1515',
      border: '#782424',
      text: '#FF4B4B',
      buttonText: '#111827',
      focusRing: '#FF4B4B',
    },
    neutral: {
      id: 'neutral',
      name: 'Neutro',
      badgeName: 'Neutro',
      main: '#374151',
      dark: '#1F2937',
      light: '#4B5563',
      surface: '#1F2937',
      border: '#374151',
      text: '#F9FAFB',
      buttonText: '#F9FAFB',
      focusRing: '#9CA3AF',
    },
    guide: {
      id: 'guide',
      name: 'Guia de Bolso',
      badgeName: 'Agente de Apoio',
      main: '#FFC800',
      dark: '#D9A700',
      light: '#FFD733',
      surface: '#302607',
      border: '#6B540A',
      text: '#FFC800',
      buttonText: '#111827',
      focusRing: '#FFC800',
    },
  },
} as const;

export type AccentType = 'quiz' | 'entreLinhas' | 'triagem' | 'stars' | 'lives' | 'neutral' | 'guide';

// Configuração semântica de cores, contraste e estados do componente Button3D
export const BUTTON_THEME = {
  variants: {
    quiz: {
      bg: THEME.accents.quiz.main,
      hoverBg: THEME.accents.quiz.light,
      shadow: THEME.accents.quiz.dark,
      border: THEME.accents.quiz.dark,
      text: THEME.accents.quiz.buttonText,
      focusRing: THEME.accents.quiz.focusRing,
    },
    entreLinhas: {
      bg: THEME.accents.entreLinhas.main,
      hoverBg: THEME.accents.entreLinhas.light,
      shadow: THEME.accents.entreLinhas.dark,
      border: THEME.accents.entreLinhas.dark,
      text: THEME.accents.entreLinhas.buttonText,
      focusRing: THEME.accents.entreLinhas.focusRing,
    },
    triagem: {
      bg: THEME.accents.triagem.main,
      hoverBg: THEME.accents.triagem.light,
      shadow: THEME.accents.triagem.dark,
      border: THEME.accents.triagem.dark,
      text: THEME.accents.triagem.buttonText,
      focusRing: THEME.accents.triagem.focusRing,
    },
    stars: {
      bg: THEME.accents.stars.main,
      hoverBg: THEME.accents.stars.light,
      shadow: THEME.accents.stars.dark,
      border: THEME.accents.stars.dark,
      text: THEME.accents.stars.buttonText,
      focusRing: THEME.accents.stars.focusRing,
    },
    lives: {
      bg: THEME.accents.lives.main,
      hoverBg: THEME.accents.lives.light,
      shadow: THEME.accents.lives.dark,
      border: THEME.accents.lives.dark,
      text: THEME.accents.lives.buttonText,
      focusRing: THEME.accents.lives.focusRing,
    },
    neutral: {
      bg: THEME.accents.neutral.main,
      hoverBg: THEME.accents.neutral.light,
      shadow: THEME.accents.neutral.dark,
      border: THEME.accents.neutral.dark,
      text: THEME.accents.neutral.buttonText,
      focusRing: THEME.accents.neutral.focusRing,
    },
    guide: {
      bg: THEME.accents.guide.main,
      hoverBg: THEME.accents.guide.light,
      shadow: THEME.accents.guide.dark,
      border: THEME.accents.guide.dark,
      text: THEME.accents.guide.buttonText,
      focusRing: THEME.accents.guide.focusRing,
    },
  },
  disabled: {
    bg: '#252F3E',
    hoverBg: '#252F3E',
    shadow: '#1F2937',
    border: '#374151',
    text: '#9CA3AF',
    focusRing: '#374151',
  },
} as const;

// Configuração centralizada de apresentação para o Quiz
export const QUIZ_THEME = {
  colors: {
    bg: THEME.bg.base,
    surface: THEME.bg.surface,
    border: THEME.bg.border,
    textPrimary: THEME.text.primary,
    textSecondary: THEME.text.secondary,
    accent: THEME.accents.quiz.main,
    accentDark: THEME.accents.quiz.dark,
    feedbackCorrectSurface: '#1B2C24',
    feedbackWrongSurface: '#302127',
  },
  typography: {
    // Frase introdutória: 20 px, entrelinha 28 px, peso 600
    introPhrase: 'text-[20px] leading-[28px] font-semibold text-[#F9FAFB]',
    // Enunciado: 18 px no mobile e 20 px no desktop, entrelinha 1,5, peso 600
    questionPrompt: 'text-[18px] md:text-[20px] leading-[1.5] font-semibold text-[#F9FAFB]',
    // Texto das alternativas: 16 px, entrelinha 24 px, peso 600
    optionText: 'text-[16px] leading-[24px] font-semibold text-[#F9FAFB]',
    // Explicação após responder: 14 px, entrelinha 21 px, peso 400
    explanation: 'text-[14px] leading-[21px] font-normal',
    // Rótulos “Correto!” e “Atenção:”: 14 px, peso 700 (caixa normal)
    feedbackLabel: 'text-[14px] font-bold',
    // Metadados de nível e questão: 12 px, entrelinha 16 px, peso 600
    metadata: 'text-[12px] leading-[16px] font-semibold',
    // Títulos das telas de revisão e conclusão: 24 px, entrelinha 32 px, peso 700
    screenTitle: 'text-[24px] leading-[32px] font-bold text-[#F9FAFB]',
  },
  spacing: {
    optionsGap: 'space-y-3', // 12 px
    blocksGap: 'space-y-6',  // 24 px
  },
} as const;

