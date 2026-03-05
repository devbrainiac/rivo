import React from 'react';
import {
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';

import { colors, Icon, type IconName, Text } from '@/components/ui';
import { typography } from '@/lib';

type MenuItemProps = {
  title: string;
  description?: string;
  icon: IconName;
  onPress: () => void;
  /** Hides the bottom divider — set true on the last item in a list */
  isLast?: boolean;
  /** Override the right-side chevron with a custom element (e.g. a Toggle) */
  rightElement?: React.ReactNode;
  /** Tint the icon circle with a custom background color */
  iconBackgroundColor?: string;
  /** Override the icon color */
  iconColor?: string;
  /** Disable the row */
  disabled?: boolean;
};

export function MenuItem({
  title,
  description,
  icon,
  onPress,
  isLast = false,
  rightElement,
  iconBackgroundColor,
  iconColor,
  disabled = false,
}: MenuItemProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  return (
    <TouchableOpacity
      style={[
        styles.menuItem,
        !isLast && {
          borderBottomWidth: 0.5,
          borderBottomColor: modeColors.neutral.blackopacity[10],
        },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={disabled}
    >
      {/* Icon circle */}
      <View
        style={[
          styles.menuIconCircle,
          {
            backgroundColor:
              iconBackgroundColor ?? modeColors.neutral.blackopacity[5],
          },
        ]}
      >
        <Icon
          name={icon}
          size={20}
          color={iconColor ?? modeColors.neutral.icon.primary}
        />
      </View>

      {/* Text block */}
      <View style={styles.menuTextWrap}>
        <Text
          style={[
            typography.bodyLargeSemiBold,
            {
              color: disabled
                ? modeColors.neutral.text.muted
                : modeColors.neutral.text.primary,
            },
          ]}
        >
          {title}
        </Text>
        {description ? (
          <Text
            style={[
              typography.labelSmallMedium,
              { color: modeColors.neutral.text.muted, marginTop: 2 },
            ]}
          >
            {description}
          </Text>
        ) : null}
      </View>

      {/* Right element — defaults to a chevron */}
      {rightElement ?? (
        <Icon
          name="chevron-right"
          size={20}
          color={modeColors.neutral.icon.normal}
        />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 14,
  },
  menuIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuTextWrap: {
    flex: 1,
  },
});
