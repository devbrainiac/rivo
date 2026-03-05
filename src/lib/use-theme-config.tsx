import type { Theme } from '@react-navigation/native';
import {
  DarkTheme as _DarkTheme,
  DefaultTheme,
} from '@react-navigation/native';
import { useColorScheme } from 'nativewind';

import colors from '@/components/ui/colors';

const DarkTheme: Theme & { dark: true } = {
  ..._DarkTheme,
  dark: true,
  colors: {
    ..._DarkTheme.colors,
    primary: colors.dark.primary[500],
    background: colors.dark.neutral.background.white,
    text: colors.dark.neutral.text.normal,
    border: colors.dark.neutral.border.normal,
    card: colors.dark.neutral.background.primary,
  },
};

const LightTheme: Theme & { dark: false } = {
  ...DefaultTheme,
  dark: false,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.light.primary[500],
    background: colors.light.neutral.background.white,
    text: colors.light.neutral.text.normal,
    border: colors.light.neutral.border.normal,
    card: colors.light.neutral.background.primary,
  },
};

export function useThemeConfig() {
  const { colorScheme } = useColorScheme();

  if (colorScheme === 'dark') return DarkTheme;

  return LightTheme;
}
