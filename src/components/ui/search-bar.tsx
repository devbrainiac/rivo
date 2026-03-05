import * as React from 'react';
import type { TextInputProps } from 'react-native';
import {
  I18nManager,
  StyleSheet,
  TextInput,
  useColorScheme,
  View,
} from 'react-native';

import { typography } from '@/lib';

import colors from './colors';
import { Icon } from './icon';

// ============================================================================
// Types
// ============================================================================

export interface SearchBarProps extends Omit<TextInputProps, 'style'> {
  /** Override the search icon color */
  iconColor?: string;
  /** Use light grey background (e.g. for modals) */
  variant?: 'default' | 'inset';
}

// ============================================================================
// SearchBar Component
// ============================================================================

export function SearchBar({
  iconColor,
  variant = 'default',
  ...inputProps
}: SearchBarProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;
  const isInset = variant === 'inset';

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: isInset
            ? modeColors.neutral.background.normal
            : modeColors.neutral.background.white,
          borderColor: modeColors.neutral.border.normal,
        },
      ]}
    >
      <View style={styles.iconWrapper}>
        <Icon
          name="search"
          color={iconColor ?? modeColors.primary[500]}
          size={20}
        />
      </View>

      <TextInput
        placeholderTextColor={modeColors.neutral.text.subdued}
        placeholder="Search"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        {...inputProps}
        style={[
          styles.input,
          typography.labelSmallRegular,
          {
            color: modeColors.neutral.text.muted,
            writingDirection: I18nManager.isRTL ? 'rtl' : 'ltr',
            textAlign: I18nManager.isRTL ? 'right' : 'left',
          },
        ]}
      />
    </View>
  );
}

// ============================================================================
// Styles
// ============================================================================

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    borderWidth: 1,
    borderRadius: 24,
    paddingHorizontal: 14,
  },
  iconWrapper: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    backgroundColor: 'transparent',
    padding: 0,
    height: 34,
    fontSize: 16,
  },
});
