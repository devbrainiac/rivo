import { useRouter } from 'expo-router';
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

import ScreenContainer from '@/components/layout/container';
import AlertModal from '@/components/modals/alert-modal';
import {
  Button,
  colors,
  FocusAwareStatusBar,
  Icon,
  OtpInput,
  Text,
} from '@/components/ui';
import { useSetup } from '@/lib/setup-context';
import { comparePins, validatePin } from '@/lib/setup-validation';
import { typography } from '@/lib/typography-helpers';

const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 12,
  xl: 20,
  xxl: 24,
};

export default function TransactionPinScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  const completeTransactionPin = useSetup.use.completeTransactionPin();
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handlePinChange = (value: string) => {
    setPin(value);
    setError(undefined);
  };

  const handleConfirmPinChange = (value: string) => {
    setConfirmPin(value);
    setError(undefined);
  };

  const handleSubmit = async () => {
    const pinError = validatePin(pin);
    if (pinError) {
      setError(pinError);
      return;
    }
    if (!comparePins(pin, confirmPin)) {
      setError('PINs do not match. Please try again.');
      return;
    }
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      await completeTransactionPin(pin);
      setShowSuccessModal(true);
    } catch {
      setError('Failed to set PIN. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuccessModalClose = () => {
    setShowSuccessModal(false);
    router.back();
  };

  const isValid = pin.length === 4 && confirmPin.length === 4;

  const [buttonHeight, setButtonHeight] = useState(0);

  return (
    <ScreenContainer edges={['top']}>
      <FocusAwareStatusBar />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Fixed: Header + Page Title (not in ScrollView) */}
        <View
          style={[
            styles.fixedTop,
            {
              paddingTop: insets.top - 24,
              paddingHorizontal: 20,
            },
          ]}
        >
          <View style={[styles.header, { marginBottom: 24 }]}>
            <Pressable
              onPress={() => router.back()}
              style={[
                styles.backButton,
                { backgroundColor: modeColors.neutral.background.disabled },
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
            <Pressable
              style={[
                styles.liveChatButton,
                { backgroundColor: modeColors.neutral.background.disabled },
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
          </View>

          <View style={styles.titleSection}>
            <Text
              style={[
                typography.h4SemiBold,
                { color: modeColors.neutral.text.normal, marginBottom: 8 },
              ]}
            >
              Set Transaction PIN
            </Text>
            <Text
              style={[
                typography.bodyMediumMedium,
                { color: modeColors.neutral.text.muted },
              ]}
            >
              Your PIN secures your account and will be required for all
              transactions.
            </Text>
          </View>
        </View>

        {/* SCROLLABLE FORM */}
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={[
            styles.formContainer,
            {
              paddingBottom: buttonHeight + 24,
            },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <OtpInput
            testID="pin-input"
            length={4}
            value={pin}
            onChangeText={handlePinChange}
            autoFocus
            showSeparator={false}
          />

          <View style={styles.confirmSection}>
            <Text
              style={[
                typography.bodySmallRegular,
                {
                  color: modeColors.neutral.text.subdued,
                  textAlign: 'center',
                },
              ]}
            >
              Just to be sure, re-enter your PIN
            </Text>
          </View>

          <OtpInput
            testID="confirm-pin-input"
            length={4}
            value={confirmPin}
            onChangeText={handleConfirmPinChange}
            error={error}
            showSeparator={false}
          />
        </ScrollView>

        {/* STICKY BOTTOM BUTTON */}
        <View
          onLayout={(e) => {
            setButtonHeight(e.nativeEvent.layout.height);
          }}
          style={[
            styles.bottomButtonContainer,
            {
              paddingBottom: insets.bottom + 26,
            },
          ]}
        >
          <Button
            color="primary"
            title="Save"
            onPress={handleSubmit}
            disabled={!isValid || isLoading}
            loading={isLoading}
          />
        </View>
      </KeyboardAvoidingView>

      <AlertModal
        visible={showSuccessModal}
        setVisible={setShowSuccessModal}
        variant="success"
        title="Transaction PIN Set"
        description="Nice work! Your account is now extra secure. Keep your PIN safe, and you're good to go!"
        primaryButtonText="Proceed to KYC"
        onPrimaryPress={handleSuccessModalClose}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  fixedTop: {
    paddingBottom: 24,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: 4,
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  liveChatButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 24,
    height: 40,
  },
  titleSection: {
    marginBottom: 8,
  },
  formContainer: {
    paddingHorizontal: 6,
  },
  confirmSection: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  submitSection: {
    marginTop: 24,
  },
  bottomButtonContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
});
