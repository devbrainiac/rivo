import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, Pressable, StyleSheet, View } from 'react-native';

import { colors, Icon, Text } from '@/components/ui';
import type { IconName } from '@/components/ui/icon';
import { useAppTheme } from '@/hooks/use-app-theme';
import { typography } from '@/lib';
import { Env } from '@/lib/env';

import SellCryptoLight from '../../../assets/images/svg/sell_crypto.svg';
import SellCryptoDark from '../../../assets/images/svg/sell_crypto_dark.svg';
import SellGiftcardsLight from '../../../assets/images/svg/sell_giftcards.svg';
import SellGiftcardsDark from '../../../assets/images/svg/sell_giftcards_dark.svg';

// ─── Constants ────────────────────────────────────────────────────────────────

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const H_PADDING = 16;
const CARD_GAP = 12;
const CARD_WIDTH = (SCREEN_WIDTH - H_PADDING * 2 - CARD_GAP) / 2;
const ICON_CIRCLE_SIZE = Math.round(SCREEN_WIDTH * 0.148); // ~60px on 375px screen

// ─── Types ────────────────────────────────────────────────────────────────────

interface QuickActionItem {
  id: string;
  label: string;
  iconName: IconName;
  route: string;
}

interface ActivityCardItem {
  id: string;
  title: string;
  description: string;
  backgroundColor: string;
  IllustrationLight: React.ComponentType<{ width?: number; height?: number }>;
  IllustrationDark: React.ComponentType<{ width?: number; height?: number }>;
  route: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const QUICK_ACTIONS: QuickActionItem[] = [
  {
    id: 'fund-wallet',
    label: 'Fund wallet',
    iconName: 'plus-circle',
    route: '/(app)/manage-wallet/deposit',
  },
  {
    id: 'convert',
    label: 'Rate',
    iconName: 'rate-circle',
    route: '/(app)/sell-crypto',
  },
  {
    id: 'transfer',
    label: 'Cards',
    iconName: 'card-circle',
    route: '/(app)/dollar-card',
  },
  {
    id: 'bill-payment',
    label: 'Bill Payment',
    iconName: 'bill-circle',
    route: '/(app)/utility-bill',
  },
];

const ACTIVITY_CARDS: ActivityCardItem[] = [
  {
    id: 'giftcards',
    title: 'Trade Giftcards',
    description: 'Buy & sell all kinds of gift cards',
    backgroundColor: '#fef5e7',
    IllustrationLight: SellGiftcardsLight,
    IllustrationDark: SellGiftcardsDark,
    route: '/(app)/sell-crypto',
  },
  {
    id: 'crypto',
    title: 'Trade Crypto',
    description: 'Crypto ( BTC, USDT, ETH)',
    backgroundColor: '#e8f1f8',
    IllustrationLight: SellCryptoLight,
    IllustrationDark: SellCryptoDark,
    route: '/(app)/sell-crypto',
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export function QuickActions() {
  const router = useRouter();
  const { isDark } = useAppTheme();
  const modeColors = isDark ? colors.dark : colors.light;

  const illustrationWidth = Math.round(CARD_WIDTH * 0.88);

  return (
    <View>
      {/* ── Quick Action Bar ── */}
      <View style={styles.quickActionsCard}>
        <View style={styles.quickActionsRow}>
          {QUICK_ACTIONS.map((action) => (
            <Pressable
              key={action.id}
              style={styles.actionItem}
              onPress={() => router.push(action.route as any)}
              hitSlop={8}
            >
              <View
                style={[
                  styles.actionIconCircle,
                  {
                    backgroundColor: modeColors.primary['500'] + '14', // 8%
                    borderColor: modeColors.primary['700'] + '1F', // 12%
                  },
                ]}
              >
                <Icon
                  name={action.iconName}
                  size={26}
                  color={modeColors.primary['500']}
                />
              </View>
              <Text
                style={[
                  typography.labelSmall,
                  styles.actionLabel,
                  { color: modeColors.neutral.text.muted },
                ]}
              >
                {action.label}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* ── Safadora Activity Section ── */}
      <View style={styles.activitySection}>
        <Text
          style={[
            typography.h5SemiBold,
            styles.sectionTitle,
            { color: modeColors.neutral.text.muted, fontSize: 14 },
          ]}
        >
          {Env.APP_NAME} Activity
        </Text>

        <View style={styles.activityGrid}>
          {ACTIVITY_CARDS.map((card) => {
            const Illustration = isDark
              ? card.IllustrationDark
              : card.IllustrationLight;

            return (
              <Pressable
                key={card.id}
                style={[
                  styles.activityCard,
                  { width: CARD_WIDTH, backgroundColor: card.backgroundColor },
                ]}
                onPress={() => router.push(card.route as any)}
              >
                <View style={styles.cardContent}>
                  <Text style={[typography.h5SemiBold, styles.cardTitle]}>
                    {card.title}
                  </Text>
                  <Text
                    style={[typography.bodySmall, styles.cardDescription]}
                    numberOfLines={3}
                  >
                    {card.description}
                  </Text>
                </View>

                <View style={styles.cardIllustration}>
                  <Illustration width={illustrationWidth} />
                </View>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  // Quick Actions
  quickActionsCard: {
    backgroundColor: 'transparent',
    borderRadius: 26,
    borderWidth: 1,
    borderColor: '#fff',
    paddingHorizontal: 8,
    paddingVertical: 20,
    marginHorizontal: H_PADDING,
  },
  quickActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-start',
  },
  actionItem: {
    alignItems: 'center',
    gap: 10,
    minWidth: 64,
  },
  actionIconCircle: {
    width: ICON_CIRCLE_SIZE,
    height: ICON_CIRCLE_SIZE,
    borderRadius: ICON_CIRCLE_SIZE / 2,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionLabel: {
    textAlign: 'center',
  },

  // Activity Section
  activitySection: {
    marginTop: 28,
    paddingHorizontal: H_PADDING,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  activityGrid: {
    flexDirection: 'row',
    gap: CARD_GAP,
  },
  activityCard: {
    borderRadius: 12,
    overflow: 'hidden',
    minHeight: 190,
  },
  cardContent: {
    padding: 14,
    gap: 6,
  },
  cardTitle: {
    color: '#1a1a1a',
  },
  cardDescription: {
    color: '#666666',
  },
  cardIllustration: {
    alignItems: 'center',
    paddingBottom: 4,
    marginTop: 'auto',
  },
});

export default QuickActions;
