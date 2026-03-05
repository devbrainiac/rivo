import React from 'react';
import { Pressable, StyleSheet, useColorScheme, View } from 'react-native';

import { colors, Icon, Text } from '@/components/ui';
import { typography } from '@/lib/typography-helpers';

interface AlreadyCompletedModalProps {
  visible: boolean;
  onClose: () => void;
}

export function AlreadyCompletedModal({
  visible,
  onClose,
}: AlreadyCompletedModalProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  if (!visible) return null;

  return (
    <View style={styles.root} pointerEvents="box-none">
      {/* Overlay */}
      <Pressable style={styles.overlay} onPress={onClose}>
        {/* Content Wrapper (prevents closing when tapping card) */}
        <Pressable
          style={[
            styles.content,
            { backgroundColor: modeColors.neutral.background.white },
          ]}
          onPress={(e) => e.stopPropagation()}
        >
          {/* Close Icon */}
          <Pressable onPress={onClose} style={styles.closeButton} hitSlop={10}>
            <Icon
              name="x-close"
              size={20}
              color={modeColors.neutral.text.primary}
            />
          </Pressable>

          {/* Warning Icon */}
          <Icon
            name="alert-triangle"
            size={64}
            color={modeColors.warning[500]}
          />

          {/* Message */}
          <Text
            style={[
              typography.bodyMediumRegular,
              styles.message,
              { color: modeColors.neutral.text.muted },
            ]}
          >
            This step has already been completed!
          </Text>
        </Pressable>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 999,
    elevation: 999,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    flex: 1,
    width: '100%',
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  content: {
    alignItems: 'center',
    padding: 24,
    borderRadius: 16,
    minWidth: 280,
    position: 'relative',
  },
  closeButton: {
    position: 'absolute',
    top: 12,
    right: 12,
  },
  message: {
    marginTop: 16,
    textAlign: 'center',
  },
});
