import { useRouter } from 'expo-router';
import React, { useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  useColorScheme,
  View as RNView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ScreenContainer from '@/components/layout/container';
import AlertModal from '@/components/modals/alert-modal';
import { BankBottomSheet } from '@/components/modals/bank-bottom-sheet';
import InfoModal from '@/components/modals/info-modal';
import {
  Button,
  colors,
  FocusAwareStatusBar,
  Icon,
  Input,
  Text,
  View,
} from '@/components/ui';
import { useSetup } from '@/lib/setup-context';
import { typography } from '@/lib/typography-helpers';
import { mockBanks } from '@/mocks/setup-mock-data';

export default function BankAccountScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  const completeBankAccount = useSetup.use.completeBankAccount();

  const [showBankModal, setShowBankModal] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [infoModalAnchor, setInfoModalAnchor] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
  } | null>(null);

  const infoIconRef = useRef<RNView>(null);

  const [selectedBank, setSelectedBank] = useState<{
    name: string;
    code: string;
  } | null>(null);

  const [accountNumber, setAccountNumber] = useState('');
  const [accountName, setAccountName] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [error, setError] = useState<string | undefined>();

  const accountNumberRef = useRef(accountNumber);
  accountNumberRef.current = accountNumber;

  const handleAccountNumberChange = useCallback((text: string) => {
    const cleaned = text.replace(/\D/g, '').slice(0, 10);
    if (cleaned === accountNumberRef.current) return;
    setAccountNumber(cleaned);
    setAccountName('');
    setIsVerified(false);
    setError(undefined);
  }, []);

  const [alertModal, setAlertModal] = useState<{
    visible: boolean;
    title: string;
    description: string;
    variant: 'success' | 'error';
    onPrimaryPress?: () => void;
  }>({
    visible: false,
    title: '',
    description: '',
    variant: 'success',
  });

  const handleBankSelect = (bank: { name: string; code: string }) => {
    setSelectedBank(bank);
    setShowBankModal(false);
    setAccountName('');
    setIsVerified(false);
    setError(undefined);
  };

  const handleVerify = () => {
    if (!selectedBank) {
      setError('Please select a bank');
      return;
    }

    if (accountNumber.length !== 10) {
      setError('Account number must be 10 digits');
      return;
    }

    setIsVerifying(true);
    setError(undefined);

    setTimeout(() => {
      const isSuccess = true;

      if (isSuccess) {
        setAccountName('JOHN DOE RANDOM');
        setIsVerified(true);
      } else {
        setAccountName('');
        setIsVerified(false);
        setError('Could not verify account. Please check details.');
      }

      setIsVerifying(false);
    }, 1500);
  };

  const handleSubmit = async () => {
    if (!isVerified || !selectedBank) return;

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      await completeBankAccount({
        bankName: selectedBank.name,
        bankCode: selectedBank.code,
        accountNumber,
        accountName,
      });

      setAlertModal({
        visible: true,
        title: 'Bank Account Added',
        description:
          "Nice work! Your bank account has been added successfully. You're all set!",
        variant: 'success',
        onPrimaryPress: () => router.back(),
      });
    } catch {
      setAlertModal({
        visible: true,
        title: 'Error',
        description: 'Failed to save bank account. Please try again.',
        variant: 'error',
      });
    }
  };

  const handleInfoPress = () => {
    setShowInfoModal(true);
    infoIconRef.current?.measureInWindow((x, y, width, height) => {
      setInfoModalAnchor({ x, y, width, height });
    });
  };

  return (
    <ScreenContainer edges={['top']}>
      <FocusAwareStatusBar />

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
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.titleSection}>
          <Text
            style={[
              typography.h3SemiBold,
              { color: modeColors.neutral.text.normal, marginBottom: 8 },
            ]}
          >
            Add Bank Account
          </Text>
          <Text
            style={[
              typography.bodyMediumMedium,
              { color: modeColors.neutral.text.muted },
            ]}
          >
            Complete the account verification process to{'\n'}
            upgrade your account and remove all restrictions.
          </Text>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1, marginTop: 24 }}
        contentContainerStyle={[
          styles.formContainer,
          { paddingBottom: insets.bottom + 16 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Pressable onPress={() => setShowBankModal(true)}>
          <View pointerEvents="none">
            <Input
              label="Select Bank"
              placeholder="Choose your bank"
              value={selectedBank?.name ?? ''}
              editable={false}
              rightIcon="chevron-down"
            />
          </View>
        </Pressable>

        <View style={styles.accountNumberSection}>
          <Input
            label="Enter Account Number"
            placeholder="0000000000"
            value={accountNumber}
            onChangeText={handleAccountNumberChange}
            keyboardType="numeric"
            maxLength={10}
            rightElement={
              accountNumber.length === 10 ? (
                <Pressable
                  onPress={handleVerify}
                  disabled={!selectedBank || isVerifying}
                  style={({ pressed }) => [
                    (!selectedBank || isVerifying) &&
                    styles.verifyBadgeDisabled,
                    pressed && styles.verifyBadgePressed,
                  ]}
                >
                  <RNView
                    style={[
                      styles.verifyBadge,
                      {
                        backgroundColor: modeColors.secondary[100],
                        borderColor: modeColors.secondary[500],
                        borderWidth: 1,
                      },
                    ]}
                  >
                    {isVerifying ? (
                      <RNView style={styles.verifyBadgeIconWrap}>
                        <ActivityIndicator
                          size="small"
                          color={modeColors.secondary[500]}
                        />
                      </RNView>
                    ) : isVerified ? (
                      <RNView style={styles.verifyBadgeIconWrap}>
                        <Icon
                          name="check-circle"
                          size={18}
                          color={modeColors.secondary[500]}
                        />
                      </RNView>
                    ) : error ? (
                      <RNView style={styles.verifyBadgeIconWrap}>
                        <Icon
                          name="x-close"
                          size={18}
                          color={modeColors.secondary[500]}
                        />
                      </RNView>
                    ) : null}
                    <Text
                      style={[
                        typography.bodySmallMedium,
                        { color: modeColors.secondary[500] },
                        (!selectedBank || isVerifying) &&
                        styles.verifyBadgeTextDisabled,
                      ]}
                    >
                      {isVerifying
                        ? 'Verifying...'
                        : isVerified
                          ? 'Verified'
                          : error
                            ? 'Failed'
                            : 'Verify'}
                    </Text>
                  </RNView>
                </Pressable>
              ) : null
            }
          />
        </View>

        {accountName ? (
          <View style={[styles.accountNameContainer]}>
            <Text
              style={[
                typography.labelSmallMedium,
                { color: modeColors.neutral.text.muted },
              ]}
            >
              {accountName}
            </Text>
          </View>
        ) : null}

        {error ? (
          <Text
            style={[
              typography.bodySmallRegular,
              { color: modeColors.error[500], marginTop: 8 },
            ]}
          >
            {error}
          </Text>
        ) : null}

        <View style={styles.submitSection}>
          <Button
            color="primary"
            title="Save"
            onPress={handleSubmit}
            disabled={!isVerified}
          />
        </View>
      </ScrollView>

      <BankBottomSheet
        visible={showBankModal}
        onClose={() => setShowBankModal(false)}
        onSelect={handleBankSelect}
        banks={mockBanks}
      />

      {showInfoModal && (
        <Pressable
          style={[
            StyleSheet.absoluteFillObject,
            { zIndex: 998, backgroundColor: 'rgba(0,0,0,0.4)' },
          ]}
          onPress={() => setShowInfoModal(false)}
        >
          <InfoModal
            visible={showInfoModal}
            title="Important"
            message="Please ensure you add a bank account you have frequent access to"
            anchorPosition={infoModalAnchor ?? undefined}
          />
        </Pressable>
      )}

      <AlertModal
        visible={alertModal.visible}
        setVisible={(visible) =>
          setAlertModal((prev) => ({ ...prev, visible }))
        }
        variant={alertModal.variant}
        title={alertModal.title}
        description={alertModal.description}
        primaryButtonText="OK"
        onPrimaryPress={alertModal.onPrimaryPress}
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
  titleSection: {
    marginBottom: 8,
  },
  formContainer: {
    paddingHorizontal: 16,
  },
  accountNumberSection: {
    marginTop: 8,
  },
  accountNameContainer: {
    paddingHorizontal: 12,
    borderRadius: 8,
    marginTop: 2,
  },
  submitSection: {
    marginTop: 24,
  },
  verifyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 100,
    borderWidth: 1,
    marginLeft: 12,
  },
  verifyBadgeDisabled: {
    opacity: 0.5,
  },
  verifyBadgePressed: {
    opacity: 0.8,
  },
  verifyBadgeIconWrap: {
    marginRight: 6,
  },
  verifyBadgeTextDisabled: {
    opacity: 0.8,
  },
});
