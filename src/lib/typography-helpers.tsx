import type { TextStyle } from 'react-native';

import {
  typography as typographyTokens,
  type TypographyVariant,
  type TypographyWeight,
} from './typography-tokens';

// Type for variants excluding 'mono' (which has different structure)
type StandardTypographyVariant = Exclude<TypographyVariant, 'mono'>;

/**
 * Get typography style from variant and weight
 * @param variant - Typography variant (e.g., 'headingH1', 'bodyLarge')
 * @param weight - Font weight ('regular', 'medium', 'semiBold')
 * @returns TextStyle object with font properties
 */
export function getTypographyStyle(
  variant: StandardTypographyVariant,
  weight: TypographyWeight = 'regular'
): TextStyle {
  const token = typographyTokens[variant][weight];
  // Note: Don't include fontWeight when using custom fonts in React Native
  // The weight is already baked into the font file (e.g., NeueMachine-UltraBold)
  return {
    fontFamily: token.fontFamily,
    fontSize: token.fontSize,
    lineHeight: token.lineHeight,
  };
}

/**
 * Get typography style for mono variants (special case with different weight structure)
 */
export function getMonoTypographyStyle(
  size: 'small',
  weight: 'regular' | 'medium' = 'regular'
): TextStyle {
  const token = typographyTokens.mono[size][weight];
  // Note: Don't include fontWeight when using custom fonts in React Native
  return {
    fontFamily: token.fontFamily,
    fontSize: token.fontSize,
    lineHeight: token.lineHeight,
  };
}

/**
 * Common typography styles for easy access
 * Usage: typography.h1 or typography.bodyLarge
 */
export const typography = {
  // Headings - Default to semiBold for headings
  h1: getTypographyStyle('headingH1', 'semiBold'),
  h1Regular: getTypographyStyle('headingH1', 'regular'),
  h1Medium: getTypographyStyle('headingH1', 'medium'),
  h1SemiBold: getTypographyStyle('headingH1', 'semiBold'),

  h2: getTypographyStyle('headingH2', 'semiBold'),
  h2Regular: getTypographyStyle('headingH2', 'regular'),
  h2Medium: getTypographyStyle('headingH2', 'medium'),
  h2SemiBold: getTypographyStyle('headingH2', 'semiBold'),

  h3: getTypographyStyle('headingH3', 'semiBold'),
  h3Regular: getTypographyStyle('headingH3', 'regular'),
  h3Medium: getTypographyStyle('headingH3', 'medium'),
  h3SemiBold: getTypographyStyle('headingH3', 'semiBold'),

  h4: getTypographyStyle('headingH4', 'semiBold'),
  h4Regular: getTypographyStyle('headingH4', 'regular'),
  h4Medium: getTypographyStyle('headingH4', 'medium'),
  h4SemiBold: getTypographyStyle('headingH4', 'semiBold'),

  h5: getTypographyStyle('headingH5', 'semiBold'),
  h5Regular: getTypographyStyle('headingH5', 'regular'),
  h5Medium: getTypographyStyle('headingH5', 'medium'),
  h5SemiBold: getTypographyStyle('headingH5', 'semiBold'),

  // Body - Default to regular for body text
  bodyXLarge: getTypographyStyle('bodyXLarge', 'regular'),
  bodyXLargeRegular: getTypographyStyle('bodyXLarge', 'regular'),
  bodyXLargeMedium: getTypographyStyle('bodyXLarge', 'medium'),
  bodyXLargeSemiBold: getTypographyStyle('bodyXLarge', 'semiBold'),

  bodyLarge: getTypographyStyle('bodyLarge', 'regular'),
  bodyLargeRegular: getTypographyStyle('bodyLarge', 'regular'),
  bodyLargeMedium: getTypographyStyle('bodyLarge', 'medium'),
  bodyLargeSemiBold: getTypographyStyle('bodyLarge', 'semiBold'),

  bodyMedium: getTypographyStyle('bodyMedium', 'regular'),
  bodyMediumRegular: getTypographyStyle('bodyMedium', 'regular'),
  bodyMediumMedium: getTypographyStyle('bodyMedium', 'medium'),
  bodyMediumSemiBold: getTypographyStyle('bodyMedium', 'semiBold'),

  bodySmall: getTypographyStyle('bodySmall', 'regular'),
  bodySmallRegular: getTypographyStyle('bodySmall', 'regular'),
  bodySmallMedium: getTypographyStyle('bodySmall', 'medium'),
  bodySmallSemiBold: getTypographyStyle('bodySmall', 'semiBold'),

  // Labels - Default to medium for labels
  labelXLarge: getTypographyStyle('labelXLarge', 'medium'),
  labelXLargeRegular: getTypographyStyle('labelXLarge', 'regular'),
  labelXLargeMedium: getTypographyStyle('labelXLarge', 'medium'),
  labelXLargeSemiBold: getTypographyStyle('labelXLarge', 'semiBold'),

  labelLarge: getTypographyStyle('labelLarge', 'medium'),
  labelLargeRegular: getTypographyStyle('labelLarge', 'regular'),
  labelLargeMedium: getTypographyStyle('labelLarge', 'medium'),
  labelLargeSemiBold: getTypographyStyle('labelLarge', 'semiBold'),

  labelMedium: getTypographyStyle('labelMedium', 'medium'),
  labelMediumRegular: getTypographyStyle('labelMedium', 'regular'),
  labelMediumMedium: getTypographyStyle('labelMedium', 'medium'),
  labelMediumSemiBold: getTypographyStyle('labelMedium', 'semiBold'),

  labelSmall: getTypographyStyle('labelSmall', 'medium'),
  labelSmallRegular: getTypographyStyle('labelSmall', 'regular'),
  labelSmallMedium: getTypographyStyle('labelSmall', 'medium'),
  labelSmallSemiBold: getTypographyStyle('labelSmall', 'semiBold'),
} as const;

/**
 * Dynamic typography style getter
 * @example
 * // Get a specific style
 * const style = getStyle('headingH1', 'semiBold');
 *
 * // Use in component
 * <Text style={getStyle('bodyLarge', 'regular')}>Hello</Text>
 */
export const getStyle = getTypographyStyle;
