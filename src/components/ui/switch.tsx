import { MotiView } from 'moti';
import React, { useCallback } from 'react';
import {
  I18nManager,
  Pressable,
  type PressableProps,
  useColorScheme,
  View,
} from 'react-native';

import colors from './colors';

const TRACK_WIDTH = 50;
const TRACK_HEIGHT = 28;
const THUMB_SIZE = 22;
const THUMB_OFFSET = 4;

export interface SwitchProps extends Omit<PressableProps, 'onPress'> {
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
}

export function Switch({
  value,
  onValueChange,
  disabled = false,
  style,
  ...props
}: SwitchProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  const handlePress = useCallback(() => {
    if (!disabled) {
      onValueChange(!value);
    }
  }, [disabled, value, onValueChange]);

  const translateX = value
    ? I18nManager.isRTL
      ? -(TRACK_WIDTH - THUMB_SIZE - THUMB_OFFSET * 2)
      : TRACK_WIDTH - THUMB_SIZE - THUMB_OFFSET * 2
    : 0;

  const trackColor = value
    ? modeColors.primary[500]
    : modeColors.neutral.background.normal;
  const thumbColor = modeColors.neutral.background.primary ?? '#ffffff';

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      style={[{ opacity: disabled ? 0.5 : 1 }, style]}
      {...props}
    >
      <View style={{ width: TRACK_WIDTH, justifyContent: 'center' }}>
        <View
          style={{
            width: TRACK_WIDTH,
            height: TRACK_HEIGHT,
            borderRadius: TRACK_HEIGHT / 2,
            backgroundColor: trackColor,
            borderWidth: 1,
            borderColor: value
              ? 'transparent'
              : modeColors.neutral.border.normal,
          }}
        />
        <MotiView
          style={{
            position: 'absolute',
            left: THUMB_OFFSET,
            width: THUMB_SIZE,
            height: THUMB_SIZE,
            borderRadius: THUMB_SIZE / 2,
            backgroundColor: thumbColor,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.2,
            shadowRadius: 2,
            elevation: 2,
          }}
          animate={{ translateX }}
          transition={{
            type: 'timing',
            duration: 200,
          }}
        />
      </View>
    </Pressable>
  );
}
