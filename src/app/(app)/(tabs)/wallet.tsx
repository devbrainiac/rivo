import { useRouter } from 'expo-router';
import { ScrollView } from 'moti';
import React from 'react';
import {
  ImageBackground,
  Pressable,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ScreenContainer from '@/components/layout/container';
import FixedPageHeader, {
  DEFAULT_FIXED_PAGE_HEADER_HEIGHT,
} from '@/components/layout/fixed-page-header';
import {
  FocusAwareStatusBar,
  Icon,
  type IconName,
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

type WalletCardProps = {
  title: string;
  amount: string;
  description: string;
  icon: IconName;
  iconColor: string;
  withdrawEnabled?: boolean;
};

const WalletCard: React.FC<WalletCardProps> = ({
  title,
  amount,
  description,
  icon,
  iconColor,
  withdrawEnabled = false,
}) => {
  const { modeColors } = useAppTheme();

  return (
    <View
      style={[
        styles.lightWallet,
        { backgroundColor: modeColors.neutral.blackopacity[5] },
      ]}
    >
      <View style={styles.walletRow}>
        <View style={styles.walletName}>
          <Icon name={icon} size={24} color={iconColor} />
          <Text
            style={[
              typography.bodyMediumSemiBold,
              { color: modeColors.neutral.text.normal, marginLeft: 10 },
            ]}
          >
            {title}
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.withdrawButton,
            {
              backgroundColor: modeColors.primary[500],
              opacity: withdrawEnabled ? 1 : 0.4,
            },
          ]}
          disabled={!withdrawEnabled}
        >
          <Text
            style={[
              typography.bodyMediumSemiBold,
              {
                color: modeColors.neutral.text.white,
              },
            ]}
          >
            Withdraw
          </Text>
        </TouchableOpacity>
      </View>

      <Text
        style={[
          typography.h2SemiBold,
          { color: modeColors.neutral.text.normal },
        ]}
      >
        {amount}
      </Text>

      <Text
        style={[
          typography.bodySmallMedium,
          { color: modeColors.neutral.text.muted },
        ]}
      >
        {description}
      </Text>
    </View>
  );
};

export default function Wallet() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { isDark, modeColors } = useAppTheme();
  const [headerHeight, setHeaderHeight] = React.useState(
    DEFAULT_FIXED_PAGE_HEADER_HEIGHT
  );

  return (
    <ScreenContainer edges={['top']}>
      <FocusAwareStatusBar />

      <FixedPageHeader
        controlsRowStyle={{
          backgroundColor: modeColors.neutral.background.primary,
        }}
        onHeightChange={setHeaderHeight}
        horizontalPadding={spacing.xl}
        topInsetOffset={spacing.xxl}
        leftItem={
          <Pressable
            onPress={() => router.back()}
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
            My Wallets
          </Text>
        }
        subtitle="Find your main & referral balances here"
      />

      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingTop: headerHeight, paddingBottom: insets.bottom + 40 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Main Wallet */}
        <ImageBackground
          source={
            isDark
              ? require('../../../../assets/images/account_bg_light.png')
              : require('../../../../assets/images/account_bg.png')
          }
          resizeMode="cover"
          style={styles.mainWallet}
          imageStyle={{ borderRadius: 28 }}
        >
          <View style={styles.walletTop}>
            <View style={styles.walletName}>
              <Text style={styles.sparkle}>✦</Text>
              <Text
                style={[
                  typography.bodyMediumSemiBold,
                  { color: modeColors.neutral.text.white },
                ]}
              >
                Main Wallet
              </Text>
            </View>

            <View style={styles.mainActions}>
              <TouchableOpacity
                style={styles.addMoneyButton}
                onPress={() => router.push('/manage-wallet/deposit')}
              >
                <Text
                  style={[typography.bodyMediumSemiBold, { color: '#000' }]}
                >
                  Add Money
                </Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.moreButton}>
                <Text style={styles.moreText}>•••</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text
            style={[
              typography.h2SemiBold,
              { color: modeColors.neutral.text.white },
            ]}
          >
            ₦45.00
          </Text>

          <Text
            style={[
              typography.bodySmallMedium,
              { color: modeColors.neutral.text.white },
            ]}
          >
            Main balance - Where all deposits go
          </Text>
        </ImageBackground>

        {/* Other Wallets */}
        <WalletCard
          title="Trade"
          amount="₦0.00"
          description="Dollar card, crypto to naira, affiliate etc."
          icon="t-circle"
          iconColor={modeColors.primary[500]}
          withdrawEnabled={true}
        />

        <WalletCard
          title="Referral"
          amount="₦0.00"
          description="Money earned after a successful referral transaction."
          icon="fire"
          iconColor={modeColors.primary[500]}
          withdrawEnabled={false}
        />
      </ScrollView>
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
  liveChatButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 24,
    height: 40,
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },

  mainWallet: {
    borderRadius: 28,
    padding: 22,
    marginBottom: 22,
  },
  walletTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  walletName: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sparkle: {
    fontSize: 18,
    color: '#F4A98A',
    marginRight: 8,
  },
  mainActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addMoneyButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  moreButton: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moreText: {
    color: '#FFFFFF',
  },

  lightWallet: {
    borderRadius: 28,
    padding: 22,
    marginBottom: 22,
  },
  walletRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  withdrawButton: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
  },
});
