import * as Clipboard from 'expo-clipboard';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ScreenContainer from '@/components/layout/container';
import { FundingFeeSheet } from '@/components/modals/funding-fee-sheet';
import {
  Button,
  FocusAwareStatusBar,
  Icon,
  Text,
  useModal,
  View,
} from '@/components/ui';
import { useAppTheme } from '@/hooks/use-app-theme';
import { typography } from '@/lib';

const spacing = {
  sm: 8,
  md: 16,
  xl: 20,
  xxl: 24,
};

const EXPIRY_MINUTES = 15;
const FEE_AMOUNT = 50;

export default function PaymentCheckout() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { modeColors } = useAppTheme();
  const { amount } = useLocalSearchParams<{ amount: string }>();

  const numericAmount = Number(amount) || 0;
  const fee = FEE_AMOUNT;
  const amountToReceive = numericAmount - fee;

  const [timeLeft, setTimeLeft] = useState(EXPIRY_MINUTES * 60);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const accountNumber = '6022088333';
  const bankName = 'SafeHaven MFB';
  const accountName = 'Zed Checkout';

  const formatCurrency = useCallback(
    (value: number) => `₦${value.toLocaleString()}`,
    []
  );

  const handleCopy = async () => {
    await Clipboard.setStringAsync(accountNumber);
  };

  const handleChangeAmount = () => {
    router.back();
  };

  const feeModal = useModal();

  return (
    <ScreenContainer edges={['top', 'bottom']} scrollable>
      <FocusAwareStatusBar />

      <View
        style={[
          styles.container,
          {
            paddingTop: insets.top,
            paddingHorizontal: spacing.xl,
          },
        ]}
      >
        {/* Status Dots */}
        <View style={styles.dotsRow}>
          <View
            style={[
              styles.dot,
              { backgroundColor: modeColors.accent.purple[200] },
            ]}
          />
          <View
            style={[styles.dot, { backgroundColor: modeColors.warning[400] }]}
          />
        </View>

        {/* Timer Section */}
        <View style={styles.timerSection}>
          <Text
            style={[
              typography.bodyMediumMedium,
              { color: modeColors.neutral.text.muted, textAlign: 'center' },
            ]}
          >
            This Account Number will Expire in:
          </Text>

          <Text
            style={[
              typography.h1SemiBold,
              {
                color: modeColors.neutral.text.normal,
                textAlign: 'center',
                marginTop: 8,
                fontSize: 36,
                lineHeight: 44,
              },
            ]}
          >
            {minutes}mins : {seconds.toString().padStart(2, '0')}secs
          </Text>

          <Text
            style={[
              typography.bodySmallMedium,
              {
                color: modeColors.neutral.text.muted,
                textAlign: 'center',
                marginTop: 12,
                paddingHorizontal: 20,
              },
            ]}
          >
            Transfer only once within the given time frame.{' '}
            <Text
              onPress={feeModal.present}
              style={[
                typography.bodySmallSemiBold,
                {
                  color: modeColors.neutral.text.loud,
                  textDecorationLine: 'underline',
                },
              ]}
            >
              Learn more
            </Text>{' '}
            about transfers and fees
          </Text>
        </View>

        {/* Account Details Card */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: modeColors.neutral.background.white,
              borderColor: modeColors.neutral.border.normal,
            },
          ]}
        >
          <View style={styles.accountNumberRow}>
            <View>
              <Text
                style={[
                  typography.bodySmallMedium,
                  { color: modeColors.neutral.text.muted },
                ]}
              >
                Account Number
              </Text>
              <Text
                style={[
                  typography.h2SemiBold,
                  { color: modeColors.neutral.text.normal, marginTop: 4 },
                ]}
              >
                {accountNumber}
              </Text>
            </View>

            <Pressable
              onPress={handleCopy}
              style={[
                styles.copyButton,
                { borderColor: modeColors.neutral.border.normal },
              ]}
            >
              <Icon
                name="copy"
                size={16}
                color={modeColors.neutral.icon.loud}
              />
              <Text
                style={[
                  typography.bodyMediumSemiBold,
                  { color: modeColors.neutral.text.normal, marginLeft: 6 },
                ]}
              >
                Copy
              </Text>
            </Pressable>
          </View>

          <View
            style={[
              styles.divider,
              { backgroundColor: modeColors.neutral.border.normal },
            ]}
          />

          <View style={styles.detailRow}>
            <Text
              style={[
                typography.bodyMediumMedium,
                { color: modeColors.neutral.text.muted },
              ]}
            >
              Bank Name
            </Text>
            <Text
              style={[
                typography.bodyMediumSemiBold,
                { color: modeColors.neutral.text.normal },
              ]}
            >
              {bankName}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text
              style={[
                typography.bodyMediumMedium,
                { color: modeColors.neutral.text.muted },
              ]}
            >
              Account Name
            </Text>
            <Text
              style={[
                typography.bodyMediumSemiBold,
                { color: modeColors.neutral.text.normal },
              ]}
            >
              {accountName}
            </Text>
          </View>
        </View>

        {/* Amount Breakdown Card */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: modeColors.neutral.background.white,
              borderColor: modeColors.neutral.border.normal,
            },
          ]}
        >
          <View style={styles.detailRow}>
            <Text
              style={[
                typography.bodyMediumMedium,
                { color: modeColors.neutral.text.muted },
              ]}
            >
              Amount Entered
            </Text>
            <Text
              style={[
                typography.bodyMediumSemiBold,
                { color: modeColors.neutral.text.normal },
              ]}
            >
              {formatCurrency(numericAmount)}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.feeRow}>
              <Text
                style={[
                  typography.bodyMediumMedium,
                  { color: modeColors.neutral.text.muted },
                ]}
              >
                Fee
              </Text>
              <Pressable onPress={feeModal.present} style={[styles.infoIcon]}>
                <Icon
                  name="question"
                  size={20}
                  color={modeColors.neutral.icon.normal}
                />
              </Pressable>
            </View>
            <Text
              style={[
                typography.bodyMediumSemiBold,
                {
                  color: modeColors.neutral.text.normal,
                  textDecorationLine: 'line-through',
                },
              ]}
            >
              {formatCurrency(fee)}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text
              style={[
                typography.bodyMediumMedium,
                { color: modeColors.neutral.text.muted },
              ]}
            >
              Amount To Receive
            </Text>
            <Text
              style={[
                typography.h4SemiBold,
                { color: modeColors.neutral.text.normal },
              ]}
            >
              {formatCurrency(amountToReceive)}
            </Text>
          </View>
        </View>

        {/* CTA Button */}
        <View style={styles.ctaSection}>
          <Button
            title="I Have Transferred the Money"
            color="primary"
            onPress={() =>
              router.push(
                '/manage-wallet/confirm-deposit' as Parameters<
                  typeof router.push
                >[0]
              )
            }
            style={styles.ctaButton}
            textColor={modeColors.neutral.text.white}
          />

          <View style={styles.changeAmountRow}>
            <Text
              style={[
                typography.bodyMediumMedium,
                { color: modeColors.neutral.text.muted },
              ]}
            >
              Wrong amount?{' '}
            </Text>
            <Pressable onPress={handleChangeAmount}>
              <Text
                style={[
                  typography.bodyMediumSemiBold,
                  { color: modeColors.neutral.text.normal },
                ]}
              >
                Change Amount
              </Text>
            </Pressable>
          </View>
        </View>
      </View>

      {/* Funding Fee Bottom Sheet */}
      <FundingFeeSheet sheetRef={feeModal.ref} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 30,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    marginBottom: 20,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  timerSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
    marginBottom: 16,
  },
  accountNumberRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  copyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  divider: {
    height: 1,
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  feeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  infoIcon: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaSection: {
    marginTop: 16,
    alignItems: 'center',
  },
  ctaButton: {
    width: '100%',
    borderRadius: 28,
  },
  changeAmountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
});
