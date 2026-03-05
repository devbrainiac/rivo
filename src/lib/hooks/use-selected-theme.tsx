import React from 'react';
import { Appearance } from 'react-native';
import { useMMKVString } from 'react-native-mmkv';

import { storage } from '../storage';

const SELECTED_THEME = 'SELECTED_THEME';
export type ColorSchemeType = 'light' | 'dark' | 'system';

/**
 * This hook should only be used while selecting the theme.
 * It stores the selected theme in MMKV and syncs it with React Native's Appearance API.
 * selectedTheme will be one of: 'light', 'dark', or 'system'
 *
 * To style components based on the theme, use useColorScheme from react-native instead.
 */
export const useSelectedTheme = () => {
  const [theme, _setTheme] = useMMKVString(SELECTED_THEME, storage);

  const setSelectedTheme = React.useCallback(
    (t: ColorSchemeType) => {
      // null tells React Native to follow the system setting
      Appearance.setColorScheme(t === 'system' ? null : t);
      _setTheme(t);
    },
    [_setTheme]
  );

  const selectedTheme = (theme ?? 'system') as ColorSchemeType;
  return { selectedTheme, setSelectedTheme } as const;
};

// To be used in the root file to load the selected theme from MMKV on app start
export const loadSelectedTheme = () => {
  const theme = storage.getString(SELECTED_THEME);
  if (theme !== undefined) {
    console.log('theme', theme);
    Appearance.setColorScheme(
      theme === 'system' ? null : (theme as 'light' | 'dark')
    );
  }
};
