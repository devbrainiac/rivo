import React, { useCallback, useEffect, useState } from 'react';
import { StyleSheet, useColorScheme, View } from 'react-native';

import { Button, colors, OtpInput, Text } from '@/components/ui';
import { typography } from '@/lib/typography-helpers';

const RESEND_COUNTDOWN_SECONDS = 53;

export interface EmailVerificationFormProps {
  /** Email address being verified */
  email: string;
  /** Callback when OTP is submitted */
  onSubmit?: (otp: string) => void;
  /** Callback when resend is pressed */
  onResend?: () => void;
  /** Loading state for submit button */
  isLoading?: boolean;
  /** Error message to display */
  error?: string;
  /** Clear error callback */
  onClearError?: () => void;
  /** Auto focus on mount (default: false) */
  autoFocus?: boolean;
}

export function EmailVerificationForm({
  email,
  onSubmit,
  onResend,
  isLoading = false,
  error,
  onClearError,
  autoFocus = false, // Changed default to false
}: EmailVerificationFormProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  const [otp, setOtp] = useState('');
  const [countdown, setCountdown] = useState(RESEND_COUNTDOWN_SECONDS);
  const [canResend, setCanResend] = useState(false);

  // Countdown timer effect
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

  const handleOtpChange = useCallback(
    (value: string) => {
      setOtp(value);
      // Clear error when user starts typing
      if (error && onClearError) {
        onClearError();
      }
    },
    [error, onClearError]
  );

  const handleResend = useCallback(() => {
    if (!canResend) return;

    setCountdown(RESEND_COUNTDOWN_SECONDS);
    setCanResend(false);
    setOtp('');
    onResend?.();
  }, [canResend, onResend]);

  const handleSubmit = useCallback(() => {
    if (otp.length === 6) {
      onSubmit?.(otp);
    }
  }, [otp, onSubmit]);

  const formatCountdown = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      <View style={styles.otpSection}>
        <OtpInput
          testID="otp-input"
          length={6}
          value={otp}
          onChangeText={handleOtpChange}
          error={error}
          showSeparator={false}
          separatorPosition={3}
          autoFocus={autoFocus} // Now controlled by prop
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
              onPress={canResend ? handleResend : undefined}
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

      <View style={styles.submitSection}>
        <Button
          testID="verify-button"
          color="primary"
          title="Verify Email"
          onPress={handleSubmit}
          disabled={otp.length !== 6 || isLoading}
          loading={isLoading}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  submitSection: {
    marginBottom: 36,
  },
  helpSection: {
    paddingHorizontal: 16,
  },
  helpText: {
    textAlign: 'center',
    lineHeight: 20,
  },
});
