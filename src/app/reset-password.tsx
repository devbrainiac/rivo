import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  useColorScheme,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ResetPasswordForm } from '@/components/auth/reset-password-form';
import ScreenContainer from '@/components/layout/container';
import {
  colors,
  FocusAwareStatusBar,
  Icon,
  Text,
  TopBanner,
} from '@/components/ui';
import { typography } from '@/lib';
import { Env } from '@/lib/env';

/* -------------------------------------------------------------------------- */
/*                               UI Constants                                 */
/* -------------------------------------------------------------------------- */

const TOP_BAR_HEIGHT = 23;

/* -------------------------------------------------------------------------- */
/*                                   Screen                                   */
/* -------------------------------------------------------------------------- */

export default function ResetPassword() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  const { email, code } = useLocalSearchParams<{
    email: string;
    code: string;
  }>();

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (password: string) => {
    setIsLoading(true);
    try {
      // TODO: API call to reset password
      console.log('Resetting password for:', email, 'with code:', code);
      await new Promise((resolve) => setTimeout(resolve, 1500));

      router.replace('/login');
    } catch {
      console.error('Password reset failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScreenContainer edges={['top']}>
      <FocusAwareStatusBar />

      {/* Background banner */}
      <TopBanner height={780} style={{ top: 0 }} />

      {/* Top bar UNDER the card */}
      <View style={[styles.topBarContainer, { top: insets.top }]}>
        <View
          style={[styles.topBar, { backgroundColor: modeColors.overlay[70] }]}
        />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Main Card */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: modeColors.neutral.background.white,
              marginTop: TOP_BAR_HEIGHT - 4,
            },
          ]}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text
              style={[
                typography.bodyLargeSemiBold,
                { color: modeColors.neutral.text.muted },
              ]}
            >
              {Env.APP_NAME}
            </Text>
            <Pressable onPress={() => router.back()}>
              <Icon name="x-close" size={20} />
            </Pressable>
          </View>

          {/* Title */}
          <View style={styles.titleSection}>
            <Text
              style={[
                typography.labelLargeSemiBold,
                { color: modeColors.neutral.text.muted },
              ]}
            >
              Create New Password
            </Text>
            <Text
              style={[
                typography.bodySmallRegular,
                { color: modeColors.neutral.text.normal },
              ]}
            >
              Your new password must be different from your previous password.
            </Text>
          </View>

          {/* Form */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{
              paddingHorizontal: 16,
              paddingTop: 16,
              paddingBottom: insets.bottom + 32,
            }}
          >
            <ResetPasswordForm onSubmit={handleSubmit} isLoading={isLoading} />
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Styles                                   */
/* -------------------------------------------------------------------------- */

const styles = StyleSheet.create({
  topBarContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 1,
  },
  topBar: {
    width: '90%',
    height: TOP_BAR_HEIGHT,
    opacity: 0.7,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  card: {
    flex: 1,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    zIndex: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  titleSection: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
});
