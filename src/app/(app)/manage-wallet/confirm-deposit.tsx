import { useRouter } from 'expo-router';
import LottieView from 'lottie-react-native';
import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ScreenContainer from '@/components/layout/container';
import { Button, FocusAwareStatusBar, Icon, Text, View } from '@/components/ui';
import { useAppTheme } from '@/hooks/use-app-theme';
import { typography } from '@/lib';

const spacing = {
  sm: 8,
  xl: 20,
  xxl: 24,
};

export default function ConfirmDeposit() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { modeColors } = useAppTheme();

  const handleClose = () => {
    router.push('/manage-wallet/deposit' as Parameters<typeof router.push>[0]);
  };

  const handleReturnHome = () => {
    router.push('/(app)/(tabs)' as Parameters<typeof router.push>[0]);
  };

  return (
    <ScreenContainer edges={['top', 'bottom']}>
      <FocusAwareStatusBar />

      <View
        style={[
          styles.container,
          {
            paddingTop: insets.top - spacing.xxl,
            paddingHorizontal: spacing.xl,
            paddingBottom: insets.bottom + 20,
          },
        ]}
      >
        {/* Close Button */}
        <Pressable
          onPress={handleClose}
          style={[
            styles.closeButton,
            { backgroundColor: modeColors.neutral.background.disabled },
          ]}
          hitSlop={12}
          accessibilityLabel="Close"
        >
          <Icon name="x-close" size={20} color={modeColors.neutral.icon.loud} />
        </Pressable>

        {/* Content */}
        <View style={styles.content}>
          {/* Lottie Clock Animation */}
          <LottieView
            source={require('../../../../assets/json/clock_loop.json')}
            autoPlay
            loop
            style={styles.lottie}
          />

          <Text
            style={[
              typography.h2SemiBold,
              {
                color: modeColors.neutral.text.normal,
                marginTop: 16,
              },
            ]}
          >
            Transfer Pending{'\n'}Confirmation
          </Text>

          <Text
            style={[
              typography.bodyMediumMedium,
              {
                color: modeColors.neutral.text.muted,
                marginTop: 12,
              },
            ]}
          >
            Your transfer is pending confirmation; you'll be credited
            automatically once confirmed.
          </Text>
        </View>

        {/* Return Home Button */}
        <Button
          title="Return home"
          color="primary"
          onPress={handleReturnHome}
          style={styles.returnButton}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    paddingTop: 24,
  },
  lottie: {
    width: 48,
    height: 48,
  },
  returnButton: {
    width: '100%',
    borderRadius: 28,
  },
});
