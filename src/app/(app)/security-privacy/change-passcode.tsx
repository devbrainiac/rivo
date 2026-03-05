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

export default function ChangePasscode() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;
  const [headerHeight, setHeaderHeight] = useState(
    DEFAULT_FIXED_PAGE_HEADER_HEIGHT
  );

  const [step, setStep] = useState<Step>('current');
  const [currentPasscode, setCurrentPasscode] = useState('');
  const [newPasscode, setNewPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [error, setError] = useState<string | undefined>();

  const handleNumberPress = (number: string) => {
    setError(undefined);

    if (step === 'current') {
      const updated = currentPasscode + number;
      if (updated.length <= 6) {
        setCurrentPasscode(updated);
        if (updated.length === 6) {
          // Validate current passcode here
          // For now, simulate validation
          setTimeout(() => {
            setStep('new');
            setCurrentPasscode('');
          }, 300);
        }
      }
    } else if (step === 'new') {
      const updated = newPasscode + number;
      if (updated.length <= 6) {
        setNewPasscode(updated);
      }
    } else if (step === 'confirm') {
      const updated = confirmPasscode + number;
      if (updated.length <= 6) {
        setConfirmPasscode(updated);
        if (updated.length === 6) {
          if (updated === newPasscode) {
            // Success - save passcode
            handleSuccess();
          } else {
            setError('Passcodes do not match');
            setTimeout(() => {
              setConfirmPasscode('');
              setError(undefined);
            }, 2000);
          }
        }
      }
    }
  };

  const handleDeletePress = () => {
    if (step === 'current') {
      setCurrentPasscode((prev) => prev.slice(0, -1));
    } else if (step === 'new') {
      setNewPasscode((prev) => prev.slice(0, -1));
    } else if (step === 'confirm') {
      setConfirmPasscode((prev) => prev.slice(0, -1));
    }
    setError(undefined);
  };

  const handleBack = () => {
    if (step === 'new') {
      setStep('current');
      setNewPasscode('');
    } else if (step === 'confirm') {
      setStep('new');
      setConfirmPasscode('');
      setError(undefined);
    } else {
      router.back();
    }
  };

  const handleNewPasscodeComplete = () => {
    if (newPasscode.length === 6) {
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
        return 'Current Passcode';
      case 'new':
        return 'New Passcode';
      case 'confirm':
        return 'Confirm Passcode';
    }
  };

  const getSubtitle = () => {
    switch (step) {
      case 'current':
        return 'Enter your current passcode to proceed';
      case 'new':
        return 'Enter your new passcode';
      case 'confirm':
        return 'Re-enter your new passcode to confirm';
    }
  };

  const getPasscodeValue = () => {
    switch (step) {
      case 'current':
        return currentPasscode;
      case 'new':
        return newPasscode;
      case 'confirm':
        return confirmPasscode;
    }
  };

  React.useEffect(() => {
    if (step === 'new' && newPasscode.length === 6) {
      handleNewPasscodeComplete();
    }
  }, [newPasscode, step]);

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
          {/* Passcode Display */}
          <View style={styles.passcodeDisplay}>
            <OtpInput
              length={6}
              value={getPasscodeValue()}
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
  passcodeDisplay: {
    width: '100%',
    alignItems: 'center',
  },
  keypadContainer: {
    paddingBottom: spacing.xl,
  },
});
