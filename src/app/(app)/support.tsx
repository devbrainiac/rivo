import { useRouter } from 'expo-router';
import React from 'react';
import {
  ImageBackground,
  type ImageSourcePropType,
  Pressable,
  ScrollView,
  StyleSheet,
  useColorScheme,
  View,
} from 'react-native';

import ScreenContainer from '@/components/layout/container';
import FixedPageHeader, {
  DEFAULT_FIXED_PAGE_HEADER_HEIGHT,
} from '@/components/layout/fixed-page-header';
import { colors, FocusAwareStatusBar, Icon, Text } from '@/components/ui';
import { typography } from '@/lib';

const spacing = {
  sm: 8,
  md: 12,
  xl: 20,
  xxl: 24,
};

type SupportCard = {
  id: string;
  label: string;
  title: string;
  icon: 'x-twitter' | 'facebook' | 'instagram' | 'chat-line' | 'faq';
  image: ImageSourcePropType;
  route?: string;
};

const SUPPORT_CARDS: SupportCard[] = [
  {
    id: 'twitter',
    label: 'X (Alias Twitter)',
    title: '@hizohq',
    icon: 'x-twitter',
    image: require('../../../assets/images/twitter_bg.png'),
  },
  {
    id: 'facebook',
    label: 'Facebook',
    title: '@Hizo App',
    icon: 'facebook',
    image: require('../../../assets/images/facebook_bg.png'),
  },
  {
    id: 'instagram',
    label: 'Instagram',
    title: '@hizo_hq',
    icon: 'instagram',
    image: require('../../../assets/images/instagram_bg.png'),
  },
  {
    id: 'contact',
    label: 'Speak with us',
    title: 'Contact Support',
    icon: 'chat-line',
    image: require('../../../assets/images/contact_support.png'),
  },
  {
    id: 'faq',
    label: 'Need clarity?',
    title: 'See FAQs',
    icon: 'faq',
    image: require('../../../assets/images/faq_bg.png'),
  },
];

export default function Support() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;
  const [headerHeight, setHeaderHeight] = React.useState(
    DEFAULT_FIXED_PAGE_HEADER_HEIGHT
  );

  const topRow = SUPPORT_CARDS.slice(0, 3);
  const bottomRow = SUPPORT_CARDS.slice(3);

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
              {
                backgroundColor: modeColors.neutral.background.primary,
                borderColor: modeColors.neutral.border.normal,
                borderWidth: 1,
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
        title="Hi, there"
        subtitle="How may we be of help to you today?"
      />

      {/* Scrollable Cards */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: headerHeight,
            paddingHorizontal: spacing.xl,
            paddingBottom: spacing.xxl * 2,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Top row: 3 equal cards */}
        <View style={styles.topRow}>
          {topRow.map((card) => (
            <Pressable
              key={card.id}
              style={styles.topCardWrapper}
              onPress={
                card.route
                  ? () =>
                    router.push(
                      card.route as Parameters<typeof router.push>[0]
                    )
                  : undefined
              }
              accessibilityLabel={card.title}
            >
              <ImageBackground
                source={card.image}
                style={[
                  styles.card,
                  {
                    borderColor: modeColors.neutral.border.normal,
                    backgroundColor: modeColors.neutral.background.primary,
                  },
                ]}
                imageStyle={[styles.cardBg, isDark && { opacity: 0.08 }]}
              >
                {isDark && <View style={styles.darkOverlay} />}
                <View style={styles.cardIconWrap}>
                  <Icon
                    name={card.icon}
                    size={22}
                    color={modeColors.primary[500]}
                  />
                </View>
                <View style={styles.cardTextWrap}>
                  <Text
                    style={[
                      typography.bodySmallMedium,
                      { color: modeColors.neutral.text.subdued },
                    ]}
                    numberOfLines={1}
                  >
                    {card.label}
                  </Text>
                  <Text
                    style={[
                      typography.bodyLargeSemiBold,
                      { color: modeColors.neutral.text.primary, marginTop: 4 },
                    ]}
                    numberOfLines={1}
                  >
                    {card.title}
                  </Text>
                </View>
              </ImageBackground>
            </Pressable>
          ))}
        </View>

        {/* Bottom row: 2 equal cards */}
        <View style={styles.bottomRow}>
          {bottomRow.map((card) => (
            <Pressable
              key={card.id}
              style={styles.bottomCardWrapper}
              onPress={
                card.route
                  ? () =>
                    router.push(
                      card.route as Parameters<typeof router.push>[0]
                    )
                  : undefined
              }
              accessibilityLabel={card.title}
            >
              <ImageBackground
                source={card.image}
                style={[
                  styles.card,
                  styles.bottomCard,
                  {
                    borderColor: modeColors.neutral.border.normal,
                    backgroundColor: modeColors.neutral.background.primary,
                  },
                ]}
                imageStyle={[styles.cardBg, isDark && { opacity: 0.08 }]}
              >
                {isDark && <View style={styles.darkOverlay} />}
                <View style={styles.cardIconWrap}>
                  <Icon
                    name={card.icon}
                    size={24}
                    color={modeColors.primary[500]}
                  />
                </View>
                <View style={styles.cardTextWrap}>
                  <Text
                    style={[
                      typography.bodySmallMedium,
                      { color: modeColors.neutral.text.subdued },
                    ]}
                  >
                    {card.label}
                  </Text>
                  <Text
                    style={[
                      typography.h5SemiBold,
                      {
                        color: modeColors.neutral.text.primary,
                        marginTop: 4,
                        fontSize: 16,
                      },
                    ]}
                  >
                    {card.title}
                  </Text>
                </View>
              </ImageBackground>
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
    gap: 12,
  },
  topRow: {
    flexDirection: 'row',
    gap: 10,
  },
  topCardWrapper: {
    flex: 1,
  },
  bottomRow: {
    flexDirection: 'row',
    gap: 10,
  },
  bottomCardWrapper: {
    flex: 1,
  },
  card: {
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
    paddingHorizontal: 14,
    paddingVertical: 16,
    justifyContent: 'space-between',
  },
  bottomCard: {
    minHeight: 160,
  },
  cardBg: {
    borderRadius: 20,
    resizeMode: 'cover',
  },
  darkOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.25)',
    borderRadius: 20,
  },
  cardIconWrap: {
    marginBottom: 32,
  },
  cardTextWrap: {
    flexDirection: 'column',
  },
});
