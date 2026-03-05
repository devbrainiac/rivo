import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import React from 'react';
import {
  Pressable,
  type StyleProp,
  StyleSheet,
  type TextStyle,
  useColorScheme,
  View,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { typography } from '@/lib';

import colors from './colors';
import { Text } from './text';

/* -------------------------------------------------------------------------- */
/*                                   TYPES                                    */
/* -------------------------------------------------------------------------- */

export interface TabBarStyles {
  container?: StyleProp<ViewStyle>;
  tabButton?: StyleProp<ViewStyle>;
  tabButtonActive?: StyleProp<ViewStyle>;
  label?: StyleProp<TextStyle>;
  labelActive?: StyleProp<TextStyle>;
  iconContainer?: StyleProp<ViewStyle>;
}

export interface TabBarColors {
  background?: string;
  border?: string;
  activeIcon?: string;
  inactiveIcon?: string;
  activeLabel?: string;
  inactiveLabel?: string;
}

interface CustomTabBarProps extends BottomTabBarProps {
  customStyles?: TabBarStyles;
  customColors?: {
    light?: TabBarColors;
    dark?: TabBarColors;
  };
}

/* -------------------------------------------------------------------------- */
/*                                TAB BAR                                     */
/* -------------------------------------------------------------------------- */

export function CustomTabBar({
  state,
  descriptors,
  navigation,
  customStyles,
  customColors,
}: CustomTabBarProps) {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  // Merge default colors with custom colors (screenshot: white bar, blue-green active, gray inactive)
  const themeColors: TabBarColors = {
    background:
      modeColors.neutral.background.primary ??
      modeColors.neutral.background.white,
    border: 'transparent',
    activeIcon: modeColors.primary[500],
    inactiveIcon: modeColors.neutral.icon.subdued,
    activeLabel: modeColors.primary[500],
    inactiveLabel: modeColors.neutral.text.subdued,
    ...(isDark ? customColors?.dark : customColors?.light),
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: themeColors.background,
          borderColor: themeColors.border,
          paddingBottom: 12 + insets.bottom,
        },
        customStyles?.container,
      ]}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];

        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
              ? options.title
              : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        const iconColor = isFocused
          ? themeColors.activeIcon
          : themeColors.inactiveIcon;

        const labelColor = isFocused
          ? themeColors.activeLabel
          : themeColors.inactiveLabel;

        return (
          <Pressable
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarButtonTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={[styles.tabButton, customStyles?.tabButton]}
          >
            <View style={[styles.iconContainer, customStyles?.iconContainer]}>
              {options.tabBarIcon?.({
                focused: isFocused,
                color: iconColor ?? modeColors.neutral.icon.subdued,
                size: 24,
              })}
            </View>
            <Text
              numberOfLines={1}
              adjustsFontSizeToFit
              style={[
                typography.bodySmallSemiBold,
                { color: labelColor },
                customStyles?.label,
                isFocused && customStyles?.labelActive,
              ]}
            >
              {typeof label === 'string' ? label : route.name}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   STYLES                                   */
/* -------------------------------------------------------------------------- */

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    paddingTop: 12,
  },

  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },

  iconContainer: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
