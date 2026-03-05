import { useRouter } from 'expo-router';
import React from 'react';
import {
  type LayoutChangeEvent,
  Pressable,
  StyleSheet,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon, Text, View } from '@/components/ui';
import { useAppTheme } from '@/hooks/use-app-theme';
import { typography } from '@/lib';

type PageHeaderProps = {
  title: React.ReactNode;
  description?: React.ReactNode;
  rightItem?: React.ReactNode;
  horizontalPadding?: number;
  topInsetOffset?: number;
  titleStyle?: TextStyle;
  descriptionStyle?: TextStyle;
  containerStyle?: ViewStyle;
  backButtonAccessibilityLabel?: string;
  onBackPress?: () => void;
  onHeightChange?: (height: number) => void;
};

const SIDE_WIDTH = 56;
export const DEFAULT_PAGE_HEADER_HEIGHT = 180;

export default function PageHeader({
  title,
  description,
  rightItem,
  horizontalPadding = 20,
  topInsetOffset = 16,
  titleStyle,
  descriptionStyle,
  containerStyle,
  backButtonAccessibilityLabel = 'Go back',
  onBackPress,
  onHeightChange,
}: PageHeaderProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { modeColors } = useAppTheme();

  const handleLayout = (event: LayoutChangeEvent) => {
    onHeightChange?.(event.nativeEvent.layout.height);
  };

  return (
    <View
      onLayout={handleLayout}
      style={[
        styles.container,
        {
          paddingTop: insets.top - 30,
          paddingHorizontal: horizontalPadding,
        },
        containerStyle,
      ]}
    >
      {/* Top Row */}
      <View style={styles.topRow}>
        {/* Left */}
        <View style={styles.side}>
          <Pressable
            onPress={onBackPress ?? (() => router.back())}
            style={[styles.backButton, { backgroundColor: '#EAEAEA' }]}
            hitSlop={12}
            accessibilityLabel={backButtonAccessibilityLabel}
          >
            <Icon
              name="back"
              size={22}
              color={modeColors.neutral.icon.normal}
            />
          </Pressable>
        </View>

        {/* Center Title */}
        <View style={styles.center}>
          {typeof title === 'string' ? (
            <Text
              style={[
                typography.bodyMediumSemiBold,
                styles.title,
                { color: modeColors.neutral.text.normal },
                titleStyle,
              ]}
              numberOfLines={2}
            >
              {title}
            </Text>
          ) : (
            title
          )}
        </View>

        {/* Right */}
        <View style={[styles.side, styles.rightSide]}>{rightItem ?? null}</View>
      </View>

      {/* Description Section (separate block) */}
      {description && (
        <View style={styles.descriptionSection}>
          {typeof description === 'string' ? (
            <Text
              style={[
                typography.bodyMediumMedium,
                styles.description,
                { color: modeColors.neutral.text.muted },
                descriptionStyle,
              ]}
            >
              {description}
            </Text>
          ) : (
            description
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},

  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  side: {
    width: SIDE_WIDTH,
    alignItems: 'flex-start',
  },

  rightSide: {
    alignItems: 'flex-end',
  },

  center: {
    flex: 1,
    alignItems: 'center',
  },

  backButton: {
    width: 48,
    height: 48,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    textAlign: 'center',
  },

  descriptionSection: {
    marginTop: 20,
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  description: {
    textAlign: 'center',
    maxWidth: 320,
  },
});
