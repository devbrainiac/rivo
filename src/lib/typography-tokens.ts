/**
 * Typography Design System
 * Neue Machina — Modern, distinctive UI with monospace-like character and inktraps
 * Single typeface for a cohesive, unique look across headings, body, and labels
 */

// --------------------------------------------------
// Base font size tokens
// --------------------------------------------------
const fontSize = {
  12: 12,
  14: 14,
  16: 16,
  18: 18,
  20: 20,
  24: 24,
  28: 28,
  32: 32,
} as const;

// --------------------------------------------------
// Base line height tokens
// --------------------------------------------------
const lineHeight = {
  16: 16,
  20: 20,
  22: 22,
  24: 24,
  26: 26,
  28: 28,
  32: 32,
  36: 36,
  40: 40,
} as const;

// --------------------------------------------------
// Font weight tokens
// --------------------------------------------------
const fontWeight = {
  regular: '400',
  medium: '500',
  semiBold: '600',
} as const;

// --------------------------------------------------
// Font family tokens — Neue Machina (Pangram Pangram)
// Light / Regular / UltraBold for hierarchy
// --------------------------------------------------
const fontFamily = {
  // Neue Machina — Primary typeface (headings, body, labels)
  neueMachineLight: 'NeueMachine-Light',
  neueMachineRegular: 'NeueMachine-Regular',
  neueMachineUltraBold: 'NeueMachine-UltraBold',

  // Monospace (code / data)
  dmMonoRegular: 'DMMono-Regular',
  dmMonoMedium: 'DMMono-Medium',
} as const;

// --------------------------------------------------
// Typography tokens
// --------------------------------------------------
export const typography = {
  // =========================
  // Headings — Neue Machina
  // =========================
  headingH1: {
    regular: {
      fontFamily: fontFamily.neueMachineLight,
      fontWeight: fontWeight.regular,
      fontSize: fontSize[32],
      lineHeight: lineHeight[40],
    },
    medium: {
      fontFamily: fontFamily.neueMachineRegular,
      fontWeight: fontWeight.medium,
      fontSize: fontSize[32],
      lineHeight: lineHeight[40],
    },
    semiBold: {
      fontFamily: fontFamily.neueMachineUltraBold,
      fontWeight: fontWeight.semiBold,
      fontSize: fontSize[32],
      lineHeight: lineHeight[40],
    },
  },

  headingH2: {
    regular: {
      fontFamily: fontFamily.neueMachineLight,
      fontWeight: fontWeight.regular,
      fontSize: fontSize[28],
      lineHeight: lineHeight[36],
    },
    medium: {
      fontFamily: fontFamily.neueMachineRegular,
      fontWeight: fontWeight.medium,
      fontSize: fontSize[28],
      lineHeight: lineHeight[36],
    },
    semiBold: {
      fontFamily: fontFamily.neueMachineUltraBold,
      fontWeight: fontWeight.semiBold,
      fontSize: fontSize[28],
      lineHeight: lineHeight[36],
    },
  },

  headingH3: {
    regular: {
      fontFamily: fontFamily.neueMachineLight,
      fontWeight: fontWeight.regular,
      fontSize: fontSize[24],
      lineHeight: lineHeight[32],
    },
    medium: {
      fontFamily: fontFamily.neueMachineRegular,
      fontWeight: fontWeight.medium,
      fontSize: fontSize[24],
      lineHeight: lineHeight[32],
    },
    semiBold: {
      fontFamily: fontFamily.neueMachineUltraBold,
      fontWeight: fontWeight.semiBold,
      fontSize: fontSize[24],
      lineHeight: lineHeight[32],
    },
  },

  headingH4: {
    regular: {
      fontFamily: fontFamily.neueMachineLight,
      fontWeight: fontWeight.regular,
      fontSize: fontSize[20],
      lineHeight: lineHeight[28],
    },
    medium: {
      fontFamily: fontFamily.neueMachineRegular,
      fontWeight: fontWeight.medium,
      fontSize: fontSize[20],
      lineHeight: lineHeight[28],
    },
    semiBold: {
      fontFamily: fontFamily.neueMachineUltraBold,
      fontWeight: fontWeight.semiBold,
      fontSize: fontSize[20],
      lineHeight: lineHeight[28],
    },
  },

  headingH5: {
    regular: {
      fontFamily: fontFamily.neueMachineLight,
      fontWeight: fontWeight.regular,
      fontSize: fontSize[18],
      lineHeight: lineHeight[28],
    },
    medium: {
      fontFamily: fontFamily.neueMachineRegular,
      fontWeight: 600,
      fontSize: fontSize[18],
      lineHeight: lineHeight[28],
    },
    semiBold: {
      fontFamily: fontFamily.neueMachineUltraBold,
      fontWeight: fontWeight.semiBold,
      fontSize: fontSize[18],
      lineHeight: lineHeight[28],
    },
  },

  // =========================
  // Body — Neue Machina
  // =========================
  bodyXLarge: {
    regular: {
      fontFamily: fontFamily.neueMachineRegular,
      fontWeight: fontWeight.regular,
      fontSize: fontSize[18],
      lineHeight: lineHeight[26],
    },
    medium: {
      fontFamily: fontFamily.neueMachineRegular,
      fontWeight: fontWeight.medium,
      fontSize: fontSize[18],
      lineHeight: lineHeight[26],
    },
    semiBold: {
      fontFamily: fontFamily.neueMachineUltraBold,
      fontWeight: fontWeight.semiBold,
      fontSize: fontSize[18],
      lineHeight: lineHeight[26],
    },
  },

  bodyLarge: {
    regular: {
      fontFamily: fontFamily.neueMachineRegular,
      fontWeight: fontWeight.regular,
      fontSize: fontSize[16],
      lineHeight: lineHeight[24],
    },
    medium: {
      fontFamily: fontFamily.neueMachineRegular,
      fontWeight: fontWeight.medium,
      fontSize: fontSize[16],
      lineHeight: lineHeight[24],
    },
    semiBold: {
      fontFamily: fontFamily.neueMachineUltraBold,
      fontWeight: fontWeight.semiBold,
      fontSize: fontSize[16],
      lineHeight: lineHeight[24],
    },
  },

  bodyMedium: {
    regular: {
      fontFamily: fontFamily.neueMachineRegular,
      fontWeight: fontWeight.regular,
      fontSize: fontSize[14],
      lineHeight: lineHeight[20],
    },
    medium: {
      fontFamily: fontFamily.neueMachineRegular,
      fontWeight: fontWeight.medium,
      fontSize: fontSize[14],
      lineHeight: lineHeight[20],
    },
    semiBold: {
      fontFamily: fontFamily.neueMachineUltraBold,
      fontWeight: fontWeight.semiBold,
      fontSize: fontSize[14],
      lineHeight: lineHeight[20],
    },
  },

  bodySmall: {
    regular: {
      fontFamily: fontFamily.neueMachineRegular,
      fontWeight: fontWeight.regular,
      fontSize: fontSize[12],
      lineHeight: lineHeight[16],
    },
    medium: {
      fontFamily: fontFamily.neueMachineRegular,
      fontWeight: fontWeight.medium,
      fontSize: fontSize[12],
      lineHeight: lineHeight[16],
    },
    semiBold: {
      fontFamily: fontFamily.neueMachineUltraBold,
      fontWeight: fontWeight.semiBold,
      fontSize: fontSize[12],
      lineHeight: lineHeight[16],
    },
  },

  // =========================
  // Labels — Neue Machina
  // =========================
  labelXLarge: {
    regular: {
      fontFamily: fontFamily.neueMachineRegular,
      fontWeight: fontWeight.regular,
      fontSize: fontSize[18],
      lineHeight: lineHeight[24],
    },
    medium: {
      fontFamily: fontFamily.neueMachineRegular,
      fontWeight: fontWeight.medium,
      fontSize: fontSize[18],
      lineHeight: lineHeight[24],
    },
    semiBold: {
      fontFamily: fontFamily.neueMachineUltraBold,
      fontWeight: fontWeight.semiBold,
      fontSize: fontSize[18],
      lineHeight: lineHeight[24],
    },
  },

  labelLarge: {
    regular: {
      fontFamily: fontFamily.neueMachineRegular,
      fontWeight: fontWeight.regular,
      fontSize: fontSize[16],
      lineHeight: lineHeight[22],
    },
    medium: {
      fontFamily: fontFamily.neueMachineRegular,
      fontWeight: fontWeight.medium,
      fontSize: fontSize[16],
      lineHeight: lineHeight[22],
    },
    semiBold: {
      fontFamily: fontFamily.neueMachineUltraBold,
      fontWeight: fontWeight.semiBold,
      fontSize: fontSize[16],
      lineHeight: lineHeight[22],
    },
  },

  labelMedium: {
    regular: {
      fontFamily: fontFamily.neueMachineLight,
      fontWeight: fontWeight.regular,
      fontSize: fontSize[14],
      lineHeight: lineHeight[20],
    },
    medium: {
      fontFamily: fontFamily.neueMachineRegular,
      fontWeight: fontWeight.medium,
      fontSize: fontSize[14],
      lineHeight: lineHeight[20],
    },
    semiBold: {
      fontFamily: fontFamily.neueMachineUltraBold,
      fontWeight: fontWeight.semiBold,
      fontSize: fontSize[14],
      lineHeight: lineHeight[20],
    },
  },

  labelSmall: {
    regular: {
      fontFamily: fontFamily.neueMachineRegular,
      fontWeight: fontWeight.regular,
      fontSize: fontSize[12],
      lineHeight: lineHeight[16],
    },
    medium: {
      fontFamily: fontFamily.neueMachineRegular,
      fontWeight: fontWeight.medium,
      fontSize: fontSize[12],
      lineHeight: lineHeight[16],
    },
    semiBold: {
      fontFamily: fontFamily.neueMachineUltraBold,
      fontWeight: fontWeight.semiBold,
      fontSize: fontSize[12],
      lineHeight: lineHeight[16],
    },
  },

  // =========================
  // Monospace — unchanged
  // =========================
  mono: {
    small: {
      regular: {
        fontFamily: fontFamily.dmMonoRegular,
        fontWeight: fontWeight.regular,
        fontSize: fontSize[14],
        lineHeight: lineHeight[20],
      },
      medium: {
        fontFamily: fontFamily.dmMonoMedium,
        fontWeight: fontWeight.medium,
        fontSize: fontSize[14],
        lineHeight: lineHeight[20],
      },
    },
  },
} as const;

// --------------------------------------------------
// Token exports
// --------------------------------------------------
export const typographyTokens = {
  fontSize,
  lineHeight,
  fontWeight,
  fontFamily,
} as const;

// --------------------------------------------------
// Types
// --------------------------------------------------
export type TypographyVariant = keyof typeof typography;
export type TypographyWeight = 'regular' | 'medium' | 'semiBold';
export type FontSize = keyof typeof fontSize;
export type LineHeight = keyof typeof lineHeight;
export type FontWeight = keyof typeof fontWeight;
