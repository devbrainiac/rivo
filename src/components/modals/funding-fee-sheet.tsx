import type { BottomSheetModal } from '@gorhom/bottom-sheet';
import { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import React from 'react';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppTheme } from '@/hooks/use-app-theme';
import { typography } from '@/lib';

import { Button, Icon, Modal, Text, View } from '../ui';

export interface FundingFeeSheetProps {
  sheetRef: React.RefObject<BottomSheetModal | null>;
  onDismiss?: () => void;
}

export function FundingFeeSheet({ sheetRef, onDismiss }: FundingFeeSheetProps) {
  const insets = useSafeAreaInsets();
  const { modeColors } = useAppTheme();

  const handleDismiss = () => {
    sheetRef.current?.dismiss();
    onDismiss?.();
  };

  return (
    <Modal
      ref={sheetRef}
      snapPoints={['75%']}
      backgroundStyle={{
        backgroundColor: modeColors.neutral.background.primary,
      }}
    >
      <BottomSheetScrollView
        contentContainerStyle={[
          styles.sheetContent,
          { paddingBottom: insets.bottom },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Text
          style={[
            typography.h3SemiBold,
            {
              color: modeColors.neutral.text.normal,
              marginBottom: 20,
              marginTop: -10,
            },
          ]}
        >
          Funding Fee
        </Text>

        {/* Fee Structure Card */}
        <View
          style={[
            styles.feeCard,
            {
              backgroundColor: modeColors.neutral.background.normal,
              borderColor: modeColors.neutral.border.normal,
            },
          ]}
        >
          {/* Card Header */}
          <View style={styles.feeCardHeader}>
            <View
              style={[
                styles.feeIconCircle,
                { backgroundColor: modeColors.primary[500] },
              ]}
            >
              <Icon name="tag-fill" size={24} color="#fff" />
            </View>
            <Text
              style={[
                typography.bodyLargeSemiBold,
                {
                  color: modeColors.neutral.text.normal,
                  marginLeft: 12,
                  flex: 1,
                },
              ]}
            >
              Safehaven Bank fee structure
            </Text>
          </View>

          {/* Fee Rules */}
          <View style={styles.feeRulesSection}>
            <FeeRuleItem
              number="1"
              text="Transactions between ₦50 and ₦1,000, a fee of ₦5 will be charged."
              modeColors={modeColors}
            />
            <FeeRuleItem
              number="2"
              text="Transactions between ₦1,001 and ₦10,000, a fee of 0.5% will be charged."
              modeColors={modeColors}
            />
            <FeeRuleItem
              number="3"
              text="For transactions of ₦10,001 and above, a fee of ₦0 will be charged."
              modeColors={modeColors}
            />
          </View>

          {/* Divider */}
          <View
            style={[
              styles.sheetDivider,
              { backgroundColor: modeColors.neutral.border.normal },
            ]}
          />

          {/* Examples */}
          <Text
            style={[
              typography.bodyMediumSemiBold,
              {
                color: modeColors.neutral.text.normal,
                marginBottom: 16,
              },
            ]}
          >
            For example
          </Text>

          <FeeExampleItem
            text="Transaction of ₦500: The fee will be ₦5"
            modeColors={modeColors}
          />
          <FeeExampleItem
            text="Transaction of ₦2,000: The fee will be 0.5% of ₦2,000, which is ₦10."
            modeColors={modeColors}
          />
          <FeeExampleItem
            text="Transaction of ₦15,000: The fee will be ₦50"
            modeColors={modeColors}
          />
        </View>

        {/* Disclaimer */}
        <Text
          style={[
            typography.bodySmallMedium,
            {
              color: modeColors.neutral.text.muted,
              marginTop: 20,
              marginBottom: 24,
            },
          ]}
        >
          These charges are imposed by our banking partners. This structure
          ensures that smaller transactions incur minimal fees, while larger
          transactions are capped to prevent excessive charges.
        </Text>

        {/* I understand button */}
        <Button
          title="I understand"
          onPress={handleDismiss}
          style={styles.understandButton}
          backgroundColor={modeColors.primary['500']}
          textColor={modeColors.neutral.text.white}
        />
      </BottomSheetScrollView>
    </Modal>
  );
}

/* ─── Sub-components ─── */

function FeeRuleItem({
  number,
  text,
  modeColors,
}: {
  number: string;
  text: string;
  modeColors: any;
}) {
  return (
    <View style={styles.feeRuleRow}>
      <View
        style={[
          styles.ruleNumberCircle,
          { backgroundColor: modeColors.neutral.text.loud },
        ]}
      >
        <Text
          style={[
            typography.bodySmallSemiBold,
            { color: modeColors.neutral.text.white },
          ]}
        >
          {number}
        </Text>
      </View>
      <Text
        style={[
          typography.bodySmallMedium,
          {
            color: modeColors.neutral.text.normal,
            flex: 1,
            marginLeft: 10,
          },
        ]}
      >
        {text}
      </Text>
    </View>
  );
}

function FeeExampleItem({
  text,
  modeColors,
}: {
  text: string;
  modeColors: any;
}) {
  return (
    <View style={styles.exampleRow}>
      <Icon name="check-duo" size={18} color={modeColors.success[500]} />
      <Text
        style={[
          typography.bodySmallMedium,
          {
            color: modeColors.neutral.text.normal,
            flex: 1,
            marginLeft: 10,
          },
        ]}
      >
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  sheetContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  feeCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
  },
  feeCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  feeIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  feeRulesSection: {
    gap: 14,
  },
  feeRuleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  ruleNumberCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetDivider: {
    height: 1,
    marginVertical: 20,
  },
  exampleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  understandButton: {
    width: '100%',
    borderRadius: 28,
  },
});
