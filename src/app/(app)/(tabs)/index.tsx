import { useRouter } from 'expo-router';
import React from 'react';
import {
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  useColorScheme,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { QuickActions } from '@/components/home';
import ScreenContainer from '@/components/layout/container';
import { colors, FocusAwareStatusBar, Icon, Text, View } from '@/components/ui';
import PageBg from '@/components/ui/page-bg';
import { typography } from '@/lib';
import { useSetup } from '@/lib/setup-context';

import Mobile from '../../../../assets/images/mobile.svg';

/* -------------------------------------------------------------------------- */
/*                               UI Constants                                 */
/* -------------------------------------------------------------------------- */

export const TOP_BAR_HEIGHT = 23;
const FOOTER_HEIGHT = 120;
export const CARD_RADIUS = 28;

const SIZE = 38;
const STROKE_WIDTH = 3;
const RADIUS = (SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function Home() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;

  const setupProgress = useSetup.use.setupProgress();
  const getNextIncompleteStep = useSetup.use.getNextIncompleteStep();

  const isSetupComplete = getNextIncompleteStep() === null;

  const percent =
    60 +
    (setupProgress.transactionPin.completed ? 10 : 0) +
    (setupProgress.bankAccount.completed ? 10 : 0) +
    (setupProgress.kycVerification.completed ? 20 : 0);

  const strokeDashoffset = CIRCUMFERENCE - (CIRCUMFERENCE * percent) / 100;

  const insets = useSafeAreaInsets();

  return (
    <ScreenContainer edges={['top']}>
      <FocusAwareStatusBar />

      {/* Background banner */}
      <PageBg height={980} style={{ top: 0 }} />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 32 }}
        >
          <View style={styles.content}>
            {/* Header */}
            <View style={styles.header}>
              {/* Left: Avatar and Greeting */}
              <View style={[styles.leftSection]}>
                <View
                  style={[
                    styles.avatarContainer,
                    { backgroundColor: modeColors.primary[500] },
                  ]}
                >
                  <Icon name="crown" color="#90ffca" size={20} />
                </View>
                <View style={styles.greetingColumn}>
                  <Text
                    style={[
                      typography.bodyMediumSemiBold,
                      { color: modeColors.neutral.text.normal },
                    ]}
                  >
                    Hi, Demo User
                  </Text>
                  <View style={styles.phoneRow}>
                    <Mobile
                      width={14}
                      height={14}
                      color={modeColors.neutral.text.normal}
                    />
                    <Text
                      style={[
                        typography.labelSmallMedium,
                        { color: modeColors.neutral.text.normal },
                      ]}
                    >
                      +234814****799
                    </Text>
                  </View>
                </View>
              </View>

              {/* Right: Action Icons */}
              <View style={styles.rightSection}>
                <Pressable
                  style={[
                    styles.iconButton,
                    styles.iconButtonWhite,
                    { backgroundColor: modeColors.neutral.background.white },
                  ]}
                  onPress={() => { }}
                  hitSlop={8}
                >
                  <Icon
                    name="support"
                    color={modeColors.primary[500]}
                    size={20}
                  />
                </Pressable>
                <Pressable
                  style={[
                    styles.iconButton,
                    styles.iconButtonWhite,
                    { backgroundColor: modeColors.neutral.background.white },
                  ]}
                  onPress={() => { }}
                  hitSlop={8}
                >
                  <View style={styles.bellButtonWrapper}>
                    <Icon
                      name="bell"
                      color={modeColors.primary[500]}
                      size={20}
                    />
                    <View style={styles.bellDot} />
                  </View>
                </Pressable>
              </View>
            </View>

            {/* Wallet Cards */}
            <View style={styles.walletRow}>
              {/* NGN Wallet */}
              <View style={styles.walletCardWrapper}>
                <ImageBackground
                  source={require('../../../../assets/images/wcard-ngn.png')}
                  style={styles.walletCard}
                  imageStyle={styles.walletCardImage}
                  resizeMode="contain"
                >
                  <View style={styles.walletTextOverlay}>
                    <Text
                      style={[
                        typography.bodySmallRegular,
                        styles.walletLabelDark,
                        { color: '#ffffff' },
                      ]}
                    >
                      NGN Balance
                    </Text>
                    <View style={styles.walletAmountRow}>
                      <Text
                        style={[
                          typography.labelLargeSemiBold,
                          { color: modeColors.secondary[400] },
                        ]}
                      >
                        ₦96,480.96
                      </Text>
                    </View>
                  </View>
                </ImageBackground>
              </View>

              {/* USD Wallet */}
              <View style={styles.walletCardWrapper}>
                <ImageBackground
                  source={require('../../../../assets/images/wcard-usd.png')}
                  style={styles.walletCard}
                  imageStyle={styles.walletCardImage}
                  resizeMode="contain"
                >
                  <View style={styles.walletTextOverlay}>
                    <Text
                      style={[
                        typography.bodySmallRegular,
                        styles.walletLabelLight,
                        { color: '#ffffff' },
                      ]}
                    >
                      USD Balance
                    </Text>
                    <Text
                      style={[
                        typography.labelLargeSemiBold,
                        { color: modeColors.secondary[400] },
                      ]}
                    >
                      $3,689.09
                    </Text>
                  </View>
                </ImageBackground>
              </View>
            </View>
          </View>

          {/* Quick Actions */}
          <QuickActions />
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  topBarContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 1,
  },

  topBar: {
    width: '90%',
    height: TOP_BAR_HEIGHT,
    opacity: 0.7,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  content: {
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingBottom: 16,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 100,
    paddingVertical: 6,
    paddingLeft: 6,
    paddingRight: 16,
  },
  avatarContainer: {
    width: 35,
    height: 35,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  greetingColumn: {
    gap: 2,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#dafcfe',
    paddingVertical: 6,
    paddingHorizontal: 6,
    borderRadius: 100,
  },
  phoneIcon: {
    width: 14,
    height: 14,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInitial: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  greeting: {
    color: '#FFFFFF',
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconButton: {
    padding: 4,
  },
  iconButtonWhite: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bellDot: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#e53935',
  },

  card: {
    flex: 1,
    borderTopLeftRadius: CARD_RADIUS,
    borderTopRightRadius: CARD_RADIUS,
    zIndex: 2,
  },

  walletRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  walletCardWrapper: {
    flex: 1,
    aspectRatio: 1,
  },
  walletCard: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  walletCardImage: {
    width: '100%',
    height: '100%',
  },
  walletTextOverlay: {
    paddingHorizontal: 16,
    paddingBottom: 20,
    gap: 4,
  },
  walletAmountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  walletLabelLight: {
    opacity: 0.8,
  },
  walletLabelDark: {
    opacity: 0.7,
  },
  menuGrid: {
    marginTop: 16,
    gap: 12,
  },
  menuRow: {
    flexDirection: 'row',
    gap: 12,
  },
  menuCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 14,
    borderWidth: 1,
  },

  completeSetup: {
    backgroundColor: '#cdf4f9',
    borderColor: '#136c74',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  progressWrapper: {
    width: SIZE,
    height: SIZE,
    justifyContent: 'center',
    alignItems: 'center',
  },

  circle: {
    width: 56,
    height: 56,
    borderRadius: 36.33,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  icon: {
    width: 30,
    height: 30,
  },
});
