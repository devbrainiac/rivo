import { useRouter } from 'expo-router';
import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ScreenContainer from '@/components/layout/container';
import FixedPageHeader, {
  DEFAULT_FIXED_PAGE_HEADER_HEIGHT,
} from '@/components/layout/fixed-page-header';
import { FocusAwareStatusBar, Icon, Text, View } from '@/components/ui';
import { useAppTheme } from '@/hooks/use-app-theme';
import { typography } from '@/lib';

const spacing = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
};

type BillItem = {
  id: string;
  title: string;
  icon: any;
  backgroundColorToken:
  | ['accent', 'lightBlue', 100]
  | ['success', 50]
  | ['warning', 50]
  | ['accent', 'purple', 50]
  | ['accent', 'blue', 50]
  | ['error', 50];
  showDiscount?: boolean;
};

const BILL_ITEMS: BillItem[] = [
  {
    id: 'airtime',
    title: 'Airtime',
    icon: require('../../../../assets/images/utility/src_assets_icons_bill1.png'),
    backgroundColorToken: ['accent', 'lightBlue', 100],
    showDiscount: true,
  },
  {
    id: 'data',
    title: 'Data',
    icon: require('../../../../assets/images/utility/src_assets_icons_bill2.png'),
    backgroundColorToken: ['success', 50],
    showDiscount: true,
  },
  {
    id: 'cable-tv',
    title: 'Cable TV',
    icon: require('../../../../assets/images/utility/src_assets_icons_bill3.png'),
    backgroundColorToken: ['warning', 50],
  },
  {
    id: 'electricity',
    title: 'Electricity',
    icon: require('../../../../assets/images/utility/src_assets_icons_bill4.png'),
    backgroundColorToken: ['accent', 'purple', 50],
  },
  {
    id: 'internet',
    title: 'Internet',
    icon: require('../../../../assets/images/utility/src_assets_icons_bill5.png'),
    backgroundColorToken: ['accent', 'blue', 50],
  },
  {
    id: 'betting',
    title: 'Betting',
    icon: require('../../../../assets/images/utility/src_assets_icons_bill6.png'),
    backgroundColorToken: ['error', 50],
  },
];

export default function UtilityBillScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { modeColors } = useAppTheme();
  const [headerHeight, setHeaderHeight] = React.useState(
    DEFAULT_FIXED_PAGE_HEADER_HEIGHT
  );

  const resolveCardColor = (token: BillItem['backgroundColorToken']) => {
    if (token[0] === 'accent') {
      return modeColors.accent[token[1]][token[2]];
    }
    return modeColors[token[0]][token[1]];
  };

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
              { backgroundColor: modeColors.neutral.blackopacity[5] },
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
              { backgroundColor: modeColors.neutral.blackopacity[5] },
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
        title="Utility Payment"
        subtitle="Bills are inevitable. Making them easy? That's our job. You're welcome."
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: headerHeight - 40 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          {BILL_ITEMS.map((item) => (
            <Pressable
              key={item.id}
              style={[
                styles.card,
                {
                  backgroundColor: resolveCardColor(item.backgroundColorToken),
                },
              ]}
            >
              <Image source={item.icon} style={styles.cardIcon} />

              <Text
                style={[
                  typography.bodyMediumSemiBold,
                  styles.cardTitle,
                  { color: modeColors.primary[500] },
                ]}
              >
                {item.title}
              </Text>

              {item.showDiscount ? (
                <View
                  style={[
                    styles.discountTag,
                    { backgroundColor: modeColors.primary[500] },
                  ]}
                >
                  <Text
                    style={[
                      typography.bodySmallSemiBold,
                      { color: modeColors.neutral.text.white },
                    ]}
                  >
                    2% Discount
                  </Text>
                </View>
              ) : null}
            </Pressable>
          ))}
        </View>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    gap: spacing.lg,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: spacing.md,
  },
  card: {
    width: '48.3%',
    borderRadius: 14,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
    minHeight: 136,
    position: 'relative',
  },
  cardIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginBottom: spacing.sm,
  },
  cardTitle: {
    marginTop: 2,
  },
  discountTag: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    borderTopLeftRadius: 14,
    borderBottomRightRadius: 14,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
});
