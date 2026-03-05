import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput as RNTextInput,
  useColorScheme,
  View,
} from 'react-native';

import ScreenContainer from '@/components/layout/container';
import FixedPageHeader, {
  DEFAULT_FIXED_PAGE_HEADER_HEIGHT,
} from '@/components/layout/fixed-page-header';
import AlertModal from '@/components/modals/alert-modal';
import {
  colors,
  FocusAwareStatusBar,
  Icon,
  NumericKeypad,
  OtpInput,
  Text,
} from '@/components/ui';
import { useToast } from '@/components/ui/toast-context';
import { typography } from '@/lib';

const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 12,
  xl: 20,
  xxl: 24,
};

const RESEND_COUNTDOWN_SECONDS = 50;
const PIN_LENGTH = 4;

type Step = 'email' | 'code' | 'new' | 'confirm';

export default function ResetTransactionPin() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;
  const toast = useToast();
  const [headerHeight, setHeaderHeight] = useState(
    DEFAULT_FIXED_PAGE_HEADER_HEIGHT
  );

  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [countdown, setCountdown] = useState(RESEND_COUNTDOWN_SECONDS);
  const [canResend, setCanResend] = useState(false);

  /* ----------------------------- Countdown timer ---------------------------- */
  useEffect(() => {
    if (countdown <= 0) {
      setCanResend(true);
      return;
    }
    const timer = setInterval(() => {
      setCountdown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [countdown]);

  /* -------------------------------- Handlers -------------------------------- */

  const handleContinue = useCallback(() => {
    const trimmed = email.trim();
    if (!trimmed) {
      setError('Please enter your email address');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed)) {
      setError('Please enter a valid email address');
      return;
    }
    setError(undefined);
    setCountdown(RESEND_COUNTDOWN_SECONDS);
    setCanResend(false);
    setStep('code');
  }, [email]);

  const handleCodeChange = useCallback((value: string) => {
    setVerificationCode(value);
    setError(undefined);
  }, []);

  const handleNext = useCallback(() => {
    if (verificationCode.length !== 6) return;
    setError(undefined);
    setStep('new');
  }, [verificationCode]);

  const handleChangeEmail = useCallback(() => {
    setStep('email');
    setVerificationCode('');
    setError(undefined);
  }, []);

  const handleResend = useCallback(() => {
    if (!canResend) return;
    setCountdown(RESEND_COUNTDOWN_SECONDS);
    setCanResend(false);
    setVerificationCode('');
  }, [canResend]);

  const handleNumberPress = (number: string) => {
    setError(undefined);
    if (step === 'new') {
      const updated = newPin + number;
      if (updated.length <= PIN_LENGTH) {
        setNewPin(updated);
        if (updated.length === PIN_LENGTH) setStep('confirm');
      }
    } else if (step === 'confirm') {
      const updated = confirmPin + number;
      if (updated.length <= PIN_LENGTH) {
        setConfirmPin(updated);
        if (updated.length === PIN_LENGTH) {
          if (updated === newPin) {
            setShowSuccessModal(true);
          } else {
            toast.error('Pins do not match. Please try again.');
            setTimeout(() => {
              setConfirmPin('');
              setError(undefined);
            }, 500);
          }
        }
      }
    }
  };

  const handleDeletePress = () => {
    setError(undefined);
    if (step === 'new') setNewPin((p) => p.slice(0, -1));
    else if (step === 'confirm') setConfirmPin((p) => p.slice(0, -1));
  };

  const handleBack = () => {
    if (step === 'email') router.back();
    else if (step === 'code') setStep('email');
    else if (step === 'new') setStep('code');
    else if (step === 'confirm') {
      setStep('new');
      setConfirmPin('');
      setError(undefined);
    }
  };

  const handleSuccessModalClose = () => {
    setShowSuccessModal(false);
    router.back();
  };

  /* -------------------------------- Step: Email ----------------------------- */
  if (step === 'email') {
    return (
      <ScreenContainer edges={['top']}>
        <FocusAwareStatusBar />
        <FixedPageHeader
          onHeightChange={setHeaderHeight}
          horizontalPadding={spacing.xl}
          topInsetOffset={spacing.xxl}
          title={
            <Text
              style={[
                typography.h2SemiBold,
                {
                  color: modeColors.neutral.text.normal,
                  marginBottom: spacing.sm,
                },
              ]}
            >
              Reset Transaction Pin
            </Text>
          }
          subtitle="Retrieve your forgotten pin."
          leftItem={
            <Pressable
              onPress={handleBack}
              style={[
                styles.backButton,
                {
                  backgroundColor: modeColors.neutral.blackopacity[5],
                },
              ]}
              hitSlop={12}
              accessibilityLabel="Go back"
            >
              <Icon
                name="back"
                size={24}
                color={modeColors.neutral.icon.normal}
              />
            </Pressable>
          }
          rightItem={
            <Pressable
              onPress={handleContinue}
              style={[
                styles.continueButton,
                { backgroundColor: modeColors.primary['500'] },
              ]}
            >
              <Text
                style={[
                  typography.bodyMediumRegular,
                  { color: modeColors.neutral.text.white },
                  styles.continueButtonText,
                ]}
              >
                Continue
              </Text>
              <Icon
                name="chevron-right"
                size={20}
                color={modeColors.neutral.text.white}
              />
            </Pressable>
          }
        />
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingTop: headerHeight,
              paddingHorizontal: spacing.xl,
              paddingBottom: 14,
            },
          ]}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.emailInputSection}>
            <Text
              style={[
                typography.labelMediumMedium,
                {
                  color: modeColors.neutral.text.muted,
                  marginBottom: spacing.sm,
                },
              ]}
            >
              Email Address
            </Text>
            <View
              style={[
                styles.underlineInput,
                {
                  borderBottomColor: modeColors.neutral.border.normal,
                },
              ]}
            >
              <RNTextInput
                value={email}
                onChangeText={(t) => {
                  setEmail(t);
                  setError(undefined);
                }}
                placeholder="Enter your email"
                placeholderTextColor={modeColors.neutral.text.subdued}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                style={[
                  typography.bodyLargeSemiBold,
                  {
                    color: modeColors.neutral.text.normal,
                    paddingVertical: spacing.md,
                  },
                ]}
              />
            </View>
            {error && (
              <Text
                style={[
                  typography.labelSmallRegular,
                  { color: modeColors.error[500], marginTop: spacing.sm },
                ]}
              >
                {error}
              </Text>
            )}
          </View>
        </ScrollView>
      </ScreenContainer>
    );
  }

  /* -------------------------------- Step: 6-digit Code ---------------------- */
  if (step === 'code') {
    return (
      <ScreenContainer edges={['top']}>
        <FocusAwareStatusBar />
        <FixedPageHeader
          onHeightChange={setHeaderHeight}
          horizontalPadding={spacing.xl}
          topInsetOffset={spacing.xxl}
          title={
            <Text
              style={[
                typography.h3SemiBold,
                {
                  color: modeColors.neutral.text.normal,
                  marginBottom: spacing.xxl,
                },
              ]}
            >
              6-digit Code
            </Text>
          }
          showRightItem
          leftItem={
            <Pressable
              onPress={handleBack}
              style={[
                styles.backButton,
                {
                  backgroundColor: modeColors.neutral.blackopacity[5],
                },
              ]}
              hitSlop={12}
              accessibilityLabel="Go back"
            >
              <Icon
                name="back"
                size={24}
                color={modeColors.neutral.icon.normal}
              />
            </Pressable>
          }
          rightItem={
            <Pressable
              onPress={handleNext}
              disabled={verificationCode.length !== 6}
              style={[
                styles.continueButton,
                {
                  backgroundColor:
                    verificationCode.length === 6
                      ? modeColors.primary['500']
                      : modeColors.neutral.blackopacity[5],
                  opacity: verificationCode.length === 6 ? 1 : 0.6,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 4,
                },
              ]}
            >
              <Text
                style={[
                  typography.bodyMediumSemiBold,
                  {
                    color:
                      verificationCode.length === 6
                        ? modeColors.neutral.text.white
                        : modeColors.neutral.text.muted,
                  },
                ]}
              >
                Next
              </Text>
              <Icon
                name="chevron-right"
                size={20}
                color={
                  verificationCode.length === 6
                    ? modeColors.neutral.text.white
                    : modeColors.neutral.text.muted
                }
              />
            </Pressable>
          }
          subtitle={undefined}
        />
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={[
              styles.scrollContent,
              {
                paddingTop: headerHeight - 40,
                paddingHorizontal: spacing.xl,
                paddingBottom: 24,
              },
            ]}
            keyboardShouldPersistTaps="handled"
          >
            <View
              style={[
                styles.emailDisplayBox,
                {
                  backgroundColor: modeColors.neutral.blackopacity[5],
                  borderColor: modeColors.neutral.blackopacity[10],
                },
              ]}
            >
              <Text
                style={[
                  typography.labelSmallRegular,
                  {
                    color: modeColors.neutral.text.subdued,
                    marginBottom: spacing.xs,
                  },
                ]}
              >
                Enter the code sent to this email
              </Text>
              <Text
                style={[
                  typography.bodySmallSemiBold,
                  { color: modeColors.neutral.text.normal },
                ]}
              >
                {email}
              </Text>
            </View>

            <View style={styles.otpSection}>
              <OtpInput
                length={6}
                value={verificationCode}
                onChangeText={handleCodeChange}
                error={error}
                showSeparator={false}
                autoFocus
              />
            </View>

            <View style={styles.resendRow}>
              {canResend ? (
                <Pressable onPress={handleResend}>
                  <Text
                    style={[
                      typography.bodySmallSemiBold,
                      { color: modeColors.primary[500] },
                    ]}
                  >
                    Resend Code
                  </Text>
                </Pressable>
              ) : (
                <Text
                  style={[
                    typography.bodySmallRegular,
                    { color: modeColors.neutral.text.subdued },
                  ]}
                >
                  Resend Code in{' '}
                  <Text
                    style={[
                      typography.bodySmallSemiBold,
                      { color: modeColors.neutral.text.loud },
                    ]}
                  >
                    {countdown}s
                  </Text>
                </Text>
              )}
              <Pressable onPress={handleChangeEmail}>
                <Text
                  style={[
                    typography.bodySmallSemiBold,
                    { color: modeColors.primary[500] },
                  ]}
                >
                  Change Email
                </Text>
              </Pressable>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </ScreenContainer>
    );
  }

  /* -------------------------------- Step: New / Confirm PIN ----------------- */
  const isNewPin = step === 'new';
  const pinTitle = isNewPin ? 'New Transaction Pin' : 'Confirm Transaction Pin';
  const pinSubtitle = isNewPin
    ? 'Enter your new transaction pin to proceed'
    : "Awesome! Now it's time to confirm your new transaction pin";
  const pinValue = isNewPin ? newPin : confirmPin;

  return (
    <ScreenContainer edges={['top']}>
      <FocusAwareStatusBar />
      <FixedPageHeader
        onHeightChange={setHeaderHeight}
        horizontalPadding={spacing.xl}
        topInsetOffset={spacing.xxl}
        title={
          <Text
            style={[
              typography.h3SemiBold,
              {
                color: modeColors.neutral.text.normal,
                marginBottom: spacing.sm,
              },
            ]}
          >
            {pinTitle}
          </Text>
        }
        subtitle={pinSubtitle}
        leftItem={
          <Pressable
            onPress={handleBack}
            style={[
              styles.backButton,
              {
                backgroundColor: modeColors.neutral.blackopacity[5],
              },
            ]}
            hitSlop={12}
            accessibilityLabel="Go back"
          >
            <Icon
              name="back"
              size={24}
              color={modeColors.neutral.icon.normal}
            />
          </Pressable>
        }
        rightItem={
          <Pressable
            style={[
              styles.liveChatButton,
              {
                backgroundColor: modeColors.neutral.blackopacity[5],
              },
            ]}
          >
            <Icon
              name="chat-square-call"
              size={20}
              color={modeColors.neutral.icon.normal}
            />
            <Text
              style={[
                typography.bodyMediumSemiBold,
                {
                  color: modeColors.neutral.text.normal,
                  marginLeft: spacing.sm,
                },
              ]}
            >
              Live Chat
            </Text>
          </Pressable>
        }
      />
      <View style={[styles.pinContent, { paddingTop: headerHeight - 20 }]}>
        <View style={styles.pinDisplay}>
          <OtpInput
            length={PIN_LENGTH}
            value={pinValue}
            onChangeText={() => { }}
            error={error}
            showSeparator={false}
            disabled
          />
        </View>
      </View>

      <View style={styles.keypadContainer}>
        <NumericKeypad
          onNumberPress={handleNumberPress}
          onDeletePress={handleDeletePress}
        />
      </View>

      <AlertModal
        visible={showSuccessModal}
        setVisible={setShowSuccessModal}
        variant="success"
        title="Your changes have been successfully saved"
        description="All updates have been successfully saved and applied to your account settings."
        primaryButtonText="OK"
        onPrimaryPress={handleSuccessModalClose}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 24,
    height: 40,
    gap: 4,
  },
  continueButtonText: {
    marginRight: 0,
  },
  liveChatButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
    height: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  emailInputSection: {
    marginTop: -30,
  },
  underlineInput: {
    borderBottomWidth: 1,
    borderTopWidth: 0,
    borderLeftWidth: 0,
    borderRightWidth: 0,
  },
  emailDisplayBox: {
    padding: spacing.xl,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: spacing.xxl,
  },
  otpSection: {
    marginBottom: spacing.xl,
  },
  resendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  pinContent: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
  },
  pinDisplay: {
    width: '100%',
    alignItems: 'center',
  },
  keypadContainer: {
    paddingBottom: spacing.xl,
  },
});
