import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import ScreenContainer from '@/components/layout/container';
import FixedPageHeader, {
  DEFAULT_FIXED_PAGE_HEADER_HEIGHT,
} from '@/components/layout/fixed-page-header';
import {
  Button,
  FocusAwareStatusBar,
  Icon,
  NumericKeypad,
  Text,
  View,
} from '@/components/ui';
import { useAppTheme } from '@/hooks/use-app-theme';
import { typography } from '@/lib';

const spacing = {
  sm: 8,
  xl: 20,
  xxl: 24,
};

export default function Deposit() {
  const router = useRouter();
  const { modeColors } = useAppTheme();
  const [amount, setAmount] = useState('0');
  const [headerHeight, setHeaderHeight] = useState(
    DEFAULT_FIXED_PAGE_HEADER_HEIGHT
  );

  const handleNumberPress = (num: string) => {
    if (amount === '0') {
      setAmount(num);
    } else {
      setAmount((prev) => prev + num);
    }
  };

  const handleDeletePress = () => {
    setAmount((prev) => {
      if (prev.length <= 1) return '0';
      return prev.slice(0, -1);
    });
  };

  const handleContinue = () => {
    if (amount !== '0') {
      router.push({
        pathname: '/manage-wallet/payment-checkout',
        params: { amount },
      } as Parameters<typeof router.push>[0]);
    }
  };

  const formattedAmount = Number(amount).toLocaleString();

  return (
    <ScreenContainer edges={['top']}>
      <FocusAwareStatusBar />

      <FixedPageHeader
        onHeightChange={setHeaderHeight}
        horizontalPadding={spacing.xl}
        topInsetOffset={spacing.xxl}
        leftItem={
          <Pressable
            onPress={() => router.back()}
            style={[
              styles.backButton,
              { backgroundColor: modeColors.neutral.background.disabled },
            ]}
            hitSlop={12}
            accessibilityLabel="Go back"
          >
            <Icon name="back" size={24} color={modeColors.neutral.icon.loud} />
          </Pressable>
        }
        rightItem={
          <Button
            title="Continue"
            color="primary"
            rightIcon={<Icon name="chevron-right" size={16} color="#ffffff" />}
            onPress={handleContinue}
            size="compact"
            style={styles.continueButton}
          />
        }
        title={
          <Text
            style={[
              typography.h4SemiBold,
              {
                color: modeColors.neutral.text.normal,
                marginBottom: spacing.sm,
              },
            ]}
          >
            Add Money
          </Text>
        }
        subtitle="Fund your wallet in seconds"
      />

      <View style={[styles.content, { paddingTop: headerHeight }]}>
        <View style={styles.amountSection}>
          <Text
            style={[
              typography.bodyMediumMedium,
              { color: modeColors.neutral.text.muted },
            ]}
          >
            Enter Amount
          </Text>

          <View style={styles.amountDisplay}>
            <Text
              style={[
                typography.h1SemiBold,
                {
                  color:
                    amount === '0'
                      ? modeColors.neutral.text.muted
                      : modeColors.neutral.text.loud,
                  paddingVertical: 10,
                },
              ]}
            >
              <Text
                style={{
                  color: modeColors.neutral.text.muted,
                  fontSize: 20,
                }}
              >
                ₦
              </Text>
              {formattedAmount}
            </Text>
          </View>

          <Pressable
            style={[
              styles.policyButton,
              { borderColor: modeColors.neutral.border.normal },
            ]}
          >
            <Text
              style={[
                typography.bodySmallMedium,
                { color: modeColors.neutral.text.muted },
              ]}
            >
              Read our{' '}
              <Text
                style={[
                  typography.bodySmallSemiBold,
                  { color: modeColors.neutral.text.loud },
                ]}
              >
                Funding Policy
              </Text>
            </Text>
          </Pressable>
        </View>

        <View style={styles.keypadWrapper}>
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
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueButton: {
    borderRadius: 24,
    paddingHorizontal: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
  },
  amountSection: {
    alignItems: 'center',
    paddingTop: 40,
  },
  amountDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    marginBottom: 16,
  },
  policyButton: {
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  keypadWrapper: {
    paddingBottom: 20,
  },
});
