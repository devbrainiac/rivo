import { useIsFocused, useTheme } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import * as React from 'react';
import { Platform } from 'react-native';

type ThemeWithDark = { dark?: boolean };

type Props = { hidden?: boolean };
export const FocusAwareStatusBar = ({ hidden = false }: Props) => {
  const isFocused = useIsFocused();
  const theme = useTheme() as ThemeWithDark;
  const isDark = theme.dark === true;

  if (Platform.OS === 'web') return null;

  return isFocused ? (
    <StatusBar
      style={isDark ? 'light' : 'dark'}
      hidden={hidden}
      backgroundColor="transparent"
      translucent
    />
  ) : null;
};
