import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  useColorScheme,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EmailVerificationForm } from '@/components/auth';
import ScreenContainer from '@/components/layout/container';
import { colors, FocusAwareStatusBar, Text } from '@/components/ui';
import { typography, useAuth } from '@/lib';

/* -------------------------------------------------------------------------- */
/*                               UI Constants                                 */
/* -------------------------------------------------------------------------- */

const TOP_BAR_HEIGHT = 23;

/* -------------------------------------------------------------------------- */
/*                                   Screen                                   */
/* -------------------------------------------------------------------------- */

export default function VerifyEmail() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;
  const signIn = useAuth.use.signIn();

  // Get email from route params
  const { email } = useLocalSearchParams<{ email: string }>();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();

  const handleVerify = async (otp: string) => {
    setIsLoading(true);
    setError(undefined);
    try {
      console.log('Verifying OTP:', otp, 'for email:', email);

      await new Promise((resolve) => setTimeout(resolve, 1500));

      if (otp === '123456') {
        signIn({ access: 'access-token', refresh: 'refresh-token' });
        router.replace('/');
      } else {
        setError('Invalid verification code. Please try again.');
      }
    } catch {
      setError('Verification failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    console.log('Resending OTP to:', email);
    // Optional: API call here
  };

  // Mask email for display
  const maskedEmail = React.useMemo(() => {
    if (!email) return '';
    const [local, domain] = email.split('@');
    if (!local || !domain) return email;
    const visibleStart = local.slice(0, 2);
    const visibleEnd = local.length > 4 ? local.slice(-2) : '';
    return `${visibleStart}***${visibleEnd}@${domain}`;
  }, [email]);

  const handleClearError = () => setError(undefined);

  return (
    <ScreenContainer edges={['top']}>
      <FocusAwareStatusBar />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={{ flex: 1 }}>
          {/* Title */}
          <View style={styles.titleSection}>
            <Text
              style={[
                typography.labelLargeSemiBold,
                { color: modeColors.neutral.text.muted },
              ]}
            >
              Verify Your Email
            </Text>
            <Text
              style={[
                typography.bodySmallRegular,
                { color: modeColors.neutral.text.normal },
              ]}
            >
              We've sent a 6-digit code to {maskedEmail}
              {'\n'}
              Please enter it below to verify your account.
            </Text>
          </View>

          {/* Scrollable OTP input */}
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{
              paddingHorizontal: 16,
              paddingTop: 16,
              paddingBottom: insets.bottom + 16,
            }}
            keyboardShouldPersistTaps="handled"
          >
            <EmailVerificationForm
              email={email || ''}
              onSubmit={handleVerify}
              onResend={handleResend}
              isLoading={isLoading}
              error={error}
              onClearError={handleClearError}
              autoFocus={false} // Prevent auto-focus on mount
            />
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
  titleSection: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    marginTop: 16,
  },
});
