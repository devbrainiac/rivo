import { useRouter } from 'expo-router';
import React, { useRef } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  useColorScheme,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  AlreadyCompletedModal,
  ProgressStepCard,
} from '@/components/complete-setup';
import ScreenContainer from '@/components/layout/container';
import {
  Button,
  colors,
  FocusAwareStatusBar,
  Icon,
  Text,
  Toast,
  type ToastRef,
} from '@/components/ui';
import type { SetupProgress } from '@/lib/setup-context';
import { useSetup } from '@/lib/setup-context';
import { typography } from '@/lib/typography-helpers';

type StepKey = keyof SetupProgress;

const ROUTES: Record<StepKey, string> = {
  transactionPin: '/(auth)/complete-setup/transaction-pin',
  bankAccount: '/(auth)/complete-setup/bank-account',
  kycVerification: '/(auth)/complete-setup/id-verification',
};

export default function CompleteSetupScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;
  const toastRef = useRef<ToastRef>(null);

  const setupProgress = useSetup.use.setupProgress();
  const getNextIncompleteStep = useSetup.use.getNextIncompleteStep();
  const [showCompletedModal, setShowCompletedModal] = React.useState(false);

  const handleStepPress = (stepName: StepKey) => {
    const step = setupProgress[stepName] as {
      completed: boolean;
      locked?: boolean;
      status?: string;
    };
    const nextStep = getNextIncompleteStep();

    if (step?.completed && step?.locked) {
      setShowCompletedModal(true);
      return;
    }

    if (!step?.completed && nextStep !== stepName) {
      toastRef.current?.show({
        type: 'error',
        title: 'Complete previous step',
        text: 'Please complete the current step before moving to the next one.',
        duration: 4000,
      });
      return;
    }

    router.push(ROUTES[stepName] as any);
  };

  const handleContinue = () => {
    const nextStep = getNextIncompleteStep();
    if (nextStep) handleStepPress(nextStep);
    else router.replace('/(app)');
  };

  const kycStep = setupProgress.kycVerification;
  const kycStatus = kycStep?.completed
    ? 'completed'
    : kycStep?.status === 'rejected'
      ? 'failed'
      : 'pending';

  return (
    <ScreenContainer edges={['top']}>
      <FocusAwareStatusBar />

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
            <Icon name="back" size={24} color={modeColors.neutral.icon.normal} />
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
            Complete Account Setup
          </Text>
          <Text
            style={[
              typography.bodyMediumMedium,
              { color: modeColors.neutral.text.muted },
            ]}
          >
            Complete all steps to unlock full access
          </Text>
        </View>
      </View>

      {/* Scrollable: Steps list */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text
          style={[
            typography.bodySmallMedium,
            {
              color: modeColors.neutral.text.subdued,
              letterSpacing: 0.5,
              marginBottom: 16,
              paddingHorizontal: 20,
            },
          ]}
        >
          STEPS NEEDED
        </Text>

        <View style={{ paddingHorizontal: 20 }}>
          {[
            {
              key: 'transactionPin',
              icon: 'lock',
              title: 'Set Transaction PIN',
              description: 'A 4-digit passcode for authenticating transactions.',
              status: setupProgress.transactionPin.completed ? 'completed' : 'pending',
            },
            {
              key: 'bankAccount',
              icon: 'bank',
              title: 'Add Bank Account',
              description: 'To facilitate payouts and withdraw easily.',
              status: setupProgress.bankAccount.completed ? 'completed' : 'pending',
            },
            {
              key: 'kycVerification',
              icon: 'shield',
              title: 'KYC Authentication',
              description:
                kycStep?.status === 'rejected'
                  ? 'There is an issue with verifying your KYC at the moment. Kindly retry'
                  : 'Verify your identity to unlock all features.',
              status: kycStatus,
            },
          ].map((step, index, arr) => (
            <ProgressStepCard
              key={step.key}
              icon={step.icon as any}
              title={step.title}
              description={step.description}
              status={step.status as any}
              isFirst={index === 0}
              isLast={index === arr.length - 1}
              onPress={() => handleStepPress(step.key as StepKey)}
            />
          ))}
        </View>
      </ScrollView>

      {/* Fixed: Bottom button */}
      <View
        style={[
          styles.buttonContainer,
          { paddingBottom: insets.bottom + 16 },
        ]}
      >
        <Button color="primary" title="Continue" onPress={handleContinue} />
      </View>

      <AlreadyCompletedModal
        visible={showCompletedModal}
        onClose={() => setShowCompletedModal(false)}
      />
      <Toast ref={toastRef} />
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
  buttonContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
});
