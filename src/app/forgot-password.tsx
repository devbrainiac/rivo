import { useRouter } from 'expo-router';
import React from 'react';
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

import { ForgotPasswordForm } from '@/components/auth/forgot-password-form';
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

export default function ForgotPassword() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  const handleSubmit = (email: string) => {
    // TODO: API call to send reset code
    console.log('Sending reset code to:', email);
    router.push({
      pathname: '/verify-reset-code',
      params: { email },
    });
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
              Forgot Password?
            </Text>
            <Text
              style={[
                typography.bodySmallRegular,
                { color: modeColors.neutral.text.normal },
              ]}
            >
              Enter your email and we'll send you a code to reset your password.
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
            <ForgotPasswordForm onSubmit={handleSubmit} />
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
