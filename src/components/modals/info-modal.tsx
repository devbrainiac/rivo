import React from 'react';
import { StyleSheet, Text, useColorScheme, View } from 'react-native';

import colors from '@/components/ui/colors';
import { typography } from '@/lib/typography-helpers';

interface InfoModalProps {
  visible: boolean;
  message: string;
  title?: string;
  anchorPosition?: { x: number; y: number; width: number; height: number };
}

const InfoModal = ({
  visible,
  message,
  title = 'Important...',
  anchorPosition,
}: InfoModalProps) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  if (!visible) return null;

  const containerStyle = anchorPosition
    ? [
        styles.container,
        {
          top: anchorPosition.y + anchorPosition.height + 8,
          right: 16,
          left: 16,
          backgroundColor: modeColors.neutral.background.primary,
          shadowColor: modeColors.shadow[4],
        },
      ]
    : [
        styles.container,
        {
          backgroundColor: modeColors.neutral.background.primary,
          shadowColor: modeColors.shadow[4],
        },
      ];

  return (
    <View style={containerStyle}>
      <Text
        style={[
          typography.h5SemiBold,
          styles.title,
          { color: modeColors.primary[600], fontSize: 15 },
        ]}
      >
        {title}
      </Text>
      <Text
        style={[
          typography.bodySmallRegular,
          styles.message,
          { color: modeColors.neutral.text.subdued },
        ]}
      >
        {message}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 115,
    left: 30,
    right: 30,
    borderRadius: 12,
    padding: 13,
    zIndex: 999,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    marginBottom: 6,
  },
  message: {},
});

export default InfoModal;
