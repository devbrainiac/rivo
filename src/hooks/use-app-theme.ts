import { useColorScheme } from 'react-native';

import { colors } from '@/components/ui';

export function useAppTheme() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const modeColors = isDark ? colors.dark : colors.light;

  return {
    isDark,
    modeColors,
  };
}
