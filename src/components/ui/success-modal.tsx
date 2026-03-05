/**
 * SuccessModal
 *
 * A reusable success confirmation modal with blurred background, matching the
 * "Access Code Set" design. Use instead of Alert.alert() for consistent UX.
 *
 * Usage:
 * const [showModal, setShowModal] = useState(false);
 * <SuccessModal
 *   visible={showModal}
 *   title="Access Code Set"
 *   message="Nice work! Your account is now extra secure..."
 *   buttonText="Go to login"
 *   onPress={() => { setShowModal(false); router.back(); }}
 *   onClose={() => setShowModal(false)}
 * />
 */

import { BlurView } from 'expo-blur';
import React from 'react';
import {
  Modal as RNModal,
  Platform,
  Pressable,
  StyleSheet,
  useColorScheme,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import { Button, colors, Icon, Text } from '@/components/ui';
import { typography } from '@/lib/typography-helpers';

export interface SuccessModalProps {
  visible: boolean;
  title: string;
  message: string;
  buttonText?: string;
  onPress: () => void;
  onClose: () => void;
}

export function SuccessModal({
  visible,
  title,
  message,
  buttonText = 'OK',
  onPress,
  onClose,
}: SuccessModalProps) {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;
  const primaryColor = modeColors.primary[500];
  const primaryLight = modeColors.primary[100];

  return (
    <RNModal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Pressable
        style={[styles.overlay, { paddingBottom: 24 + insets.bottom }]}
        onPress={onClose}
      >
        <BlurView
          intensity={Platform.OS === 'ios' ? 40 : 60}
          tint={isDark ? 'dark' : 'light'}
          style={StyleSheet.absoluteFill}
        />
        <Pressable
          style={[
            styles.content,
            { backgroundColor: modeColors.neutral.background.primary },
          ]}
          onPress={(e) => e.stopPropagation()}
        >
          {/* Subtle handle line */}
          <View
            style={[
              styles.handle,
              { backgroundColor: modeColors.neutral.border.normal },
            ]}
          />

          {/* Decorative dots */}
          <View style={styles.decorDots}>
            <View style={[styles.dot, { backgroundColor: primaryLight }]} />
            <View
              style={[
                styles.dot,
                styles.dotRight,
                { backgroundColor: primaryLight },
              ]}
            />
          </View>

          {/* Icon: circular background with shield + checkmark */}
          <View
            style={[
              styles.iconContainer,
              { borderColor: primaryLight, backgroundColor: primaryLight },
            ]}
          >
            <Icon name="shield" size={40} color={primaryColor} />
            <View
              style={[
                styles.checkBadge,
                { backgroundColor: modeColors.primary[400] },
              ]}
            >
              <Svg
                width={14}
                height={14}
                viewBox="0 0 24 24"
                fill="none"
                stroke="#ffffff"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <Path d="m9 12 2 2 4-4" />
              </Svg>
            </View>
          </View>

          <Text
            style={[
              typography.h4SemiBold,
              styles.title,
              { color: modeColors.neutral.text.muted },
            ]}
          >
            {title}
          </Text>

          <Text
            style={[
              typography.bodyMediumRegular,
              styles.message,
              { color: modeColors.neutral.text.normal },
            ]}
          >
            {message}
          </Text>

          <View style={styles.buttonWrap}>
            <Button color="primary" title={buttonText} onPress={onPress} />
          </View>
        </Pressable>
      </Pressable>
    </RNModal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 16,
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 32,
    borderRadius: 24,
    minHeight: 320,
  },
  handle: {
    width: 36,
    height: 3,
    borderRadius: 2,
    marginBottom: 24,
  },
  decorDots: {
    position: 'absolute',
    top: 40,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 32,
    pointerEvents: 'none',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    opacity: 0.6,
  },
  dotRight: {
    alignSelf: 'flex-end',
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    borderWidth: 2,
  },
  checkBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: 12,
  },
  message: {
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 8,
    lineHeight: 22,
  },
  buttonWrap: {
    alignSelf: 'stretch',
  },
});
