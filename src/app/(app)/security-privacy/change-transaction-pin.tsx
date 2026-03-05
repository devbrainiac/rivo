import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, StyleSheet, useColorScheme, View } from 'react-native';

import ScreenContainer from '@/components/layout/container';
import FixedPageHeader, {
  DEFAULT_FIXED_PAGE_HEADER_HEIGHT,
} from '@/components/layout/fixed-page-header';
import {
  colors,
  FocusAwareStatusBar,
  Icon,
  NumericKeypad,
  OtpInput,
  Text,
} from '@/components/ui';
import { typography } from '@/lib';

const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 12,
  xl: 20,
  xxl: 24,
};

type Step = 'current' | 'new' | 'confirm';

export default function ChangeTransactionPin() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;
  const [headerHeight, setHeaderHeight] = useState(
    DEFAULT_FIXED_PAGE_HEADER_HEIGHT
  );

  const [step, setStep] = useState<Step>('current');
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [error, setError] = useState<string | undefined>();

  const handleNumberPress = (number: string) => {
    setError(undefined);

    if (step === 'current') {
      const updated = currentPin + number;
      if (updated.length <= 4) {
        setCurrentPin(updated);
        if (updated.length === 4) {
          // Validate current pin here
          // For now, simulate validation
          setTimeout(() => {
            setStep('new');
            setCurrentPin('');
          }, 300);
        }
      }
    } else if (step === 'new') {
      const updated = newPin + number;
      if (updated.length <= 4) {
        setNewPin(updated);
      }
    } else if (step === 'confirm') {
      const updated = confirmPin + number;
      if (updated.length <= 4) {
        setConfirmPin(updated);
        if (updated.length === 4) {
          if (updated === newPin) {
            // Success - save pin
            handleSuccess();
          } else {
            setError('Pins do not match');
            setTimeout(() => {
              setConfirmPin('');
              setError(undefined);
            }, 2000);
          }
        }
      }
    }
  };

  const handleDeletePress = () => {
    if (step === 'current') {
      setCurrentPin((prev) => prev.slice(0, -1));
    } else if (step === 'new') {
      setNewPin((prev) => prev.slice(0, -1));
    } else if (step === 'confirm') {
      setConfirmPin((prev) => prev.slice(0, -1));
    }
    setError(undefined);
  };

  const handleBack = () => {
    if (step === 'new') {
      setStep('current');
      setNewPin('');
    } else if (step === 'confirm') {
      setStep('new');
      setConfirmPin('');
      setError(undefined);
    } else {
      router.back();
    }
  };

  const handleNewPinComplete = () => {
    if (newPin.length === 4) {
      setStep('confirm');
    }
  };

  const handleSuccess = () => {
    // Navigate back or show success message
    router.back();
  };

  const getTitle = () => {
    switch (step) {
      case 'current':
        return 'Current Transaction Pin';
      case 'new':
        return 'New Transaction Pin';
      case 'confirm':
        return 'Confirm Transaction Pin';
    }
  };

  const getSubtitle = () => {
    switch (step) {
      case 'current':
        return 'Enter your current transaction pin to proceed';
      case 'new':
        return 'Enter your new transaction pin';
      case 'confirm':
        return 'Re-enter your new transaction pin to confirm';
    }
  };

  const getPinValue = () => {
    switch (step) {
      case 'current':
        return currentPin;
      case 'new':
        return newPin;
      case 'confirm':
        return confirmPin;
    }
  };

  React.useEffect(() => {
    if (step === 'new' && newPin.length === 4) {
      handleNewPinComplete();
    }
  }, [newPin, step]);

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
            {getTitle()}
          </Text>
        }
        subtitle={getSubtitle()}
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

      <View style={styles.container}>
        <View style={[styles.content, { paddingTop: headerHeight - 20 }]}>
          {/* Pin Display */}
          <View style={styles.pinDisplay}>
            <OtpInput
              length={4}
              value={getPinValue()}
              onChangeText={() => { }} // Controlled by keypad
              error={error}
              showSeparator={false}
              disabled
            />
          </View>
        </View>

        {/* Numeric Keypad */}
        <View style={styles.keypadContainer}>
          <NumericKeypad
            onNumberPress={handleNumberPress}
            onDeletePress={handleDeletePress}
          />
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
  },
  pinDisplay: {
    width: '100%',
    alignItems: 'center',
  },
  keypadContainer: {
    paddingBottom: spacing.xl,
  },
});
