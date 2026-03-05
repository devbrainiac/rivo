import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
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

import ScreenContainer from '@/components/layout/container';
import {
  Button,
  colors,
  FocusAwareStatusBar,
  Icon,
  OtpInput,
  Text,
  TopBanner,
} from '@/components/ui';
import { typography } from '@/lib';
import { Env } from '@/lib/env';

/* -------------------------------------------------------------------------- */
/*                               UI Constants                                 */
/* -------------------------------------------------------------------------- */

const TOP_BAR_HEIGHT = 23;
const RESEND_COUNTDOWN_SECONDS = 53;

/* -------------------------------------------------------------------------- */
/*                                   Screen                                   */
/* -------------------------------------------------------------------------- */

export default function VerifyResetCode() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  const { email } = useLocalSearchParams<{ email: string }>();

  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [countdown, setCountdown] = useState(RESEND_COUNTDOWN_SECONDS);
  const [canResend, setCanResend] = useState(false);

  /* ----------------------------- Countdown timer ---------------------------- */

  useEffect(() => {
    if (countdown <= 0) {
      setCanResend(true);
      return;
    }

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [countdown]);

  /* -------------------------------- Handlers -------------------------------- */

  const handleOtpChange = useCallback(
    (value: string) => {
      setOtp(value);
      if (error) setError(undefined);
    },
    [error]
  );

  const handleVerify = async () => {
    if (otp.length !== 6) return;
    setIsLoading(true);
    setError(undefined);

    try {
      // TODO: API call to verify reset code
      await new Promise((resolve) => setTimeout(resolve, 1500));

      if (otp === '123456') {
        router.replace({
          pathname: '/reset-password',
          params: { email, code: otp },
        });
      } else {
        setError('Invalid reset code. Please try again.');
      }
    } catch {
      setError('Verification failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = () => {
    if (!canResend) return;
    setCountdown(RESEND_COUNTDOWN_SECONDS);
    setCanResend(false);
    setOtp('');
    // TODO: API call to resend reset code
    console.log('Resending reset code to:', email);
  };

  /* -------------------------------- Helpers --------------------------------- */

  const maskedEmail = useMemo(() => {
    if (!email) return '';
    const [local, domain] = email.split('@');
    if (!local || !domain) return email;
    const visibleStart = local.slice(0, 2);
    const visibleEnd = local.length > 4 ? local.slice(-2) : '';
    return `${visibleStart}***${visibleEnd}@${domain}`;
  }, [email]);

  const formatCountdown = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  /* --------------------------------- Render --------------------------------- */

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
              Enter Reset Code
            </Text>
            <Text
              style={[
                typography.bodySmallRegular,
                { color: modeColors.neutral.text.normal },
              ]}
            >
              We've sent a 6-digit code to {maskedEmail}
              {'\n'}
              Enter it below to reset your password.
            </Text>
          </View>

          {/* OTP + Resend + Verify */}
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{
              paddingHorizontal: 16,
              paddingTop: 16,
              paddingBottom: insets.bottom + 16,
            }}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.otpSection}>
              <OtpInput
                testID="reset-otp-input"
                label="Password Reset Code"
                length={6}
                value={otp}
                onChangeText={handleOtpChange}
                error={error}
                showSeparator={false}
                separatorPosition={3}
                autoFocus
              />
            </View>

            <View style={styles.resendSection}>
              {canResend ? (
                <Text
                  style={[
                    styles.helpText,
                    typography.bodySmallRegular,
                    { color: modeColors.neutral.text.subdued },
                  ]}
                >
                  Didn't receive the code?{'\n'} Check your spam folder or{' '}
                  <Text
                    style={[
                      typography.bodySmallSemiBold,
                      { color: modeColors.secondary[500] },
                    ]}
                    onPress={handleResend}
                  >
                    Resend Code
                  </Text>
                </Text>
              ) : (
                <Text
                  style={[
                    styles.countdownText,
                    typography.bodySmallRegular,
                    { color: modeColors.neutral.text.subdued },
                  ]}
                >
                  Resend code in{' '}
                  <Text
                    style={[
                      typography.bodySmallMedium,
                      { color: modeColors.secondary[500] },
                    ]}
                  >
                    {formatCountdown(countdown)}
                  </Text>
                </Text>
              )}
            </View>

            <Button
              testID="verify-reset-button"
              color="primary"
              title="Verify Code"
              onPress={handleVerify}
              disabled={otp.length !== 6 || isLoading}
              loading={isLoading}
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
  otpSection: {
    marginBottom: 16,
  },
  resendSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  countdownText: {
    textAlign: 'center',
  },
  helpText: {
    textAlign: 'center',
    lineHeight: 20,
  },
});
