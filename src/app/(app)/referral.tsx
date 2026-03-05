import * as Clipboard from 'expo-clipboard';
import * as Linking from 'expo-linking';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  ImageBackground,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  useColorScheme,
  View,
} from 'react-native';

import ScreenContainer from '@/components/layout/container';
import FixedPageHeader, {
  DEFAULT_FIXED_PAGE_HEADER_HEIGHT,
} from '@/components/layout/fixed-page-header';
import {
  colors,
  FocusAwareStatusBar,
  Icon,
  Input,
  Text,
} from '@/components/ui';
import { useToast } from '@/components/ui/toast-context';
import { typography } from '@/lib';

const REFERRAL_CODE = 'APEX_ZYV8UI9';

const SHARE_ICONS = [
  { name: 'x-twitter' as const, label: 'X / Twitter' },
  { name: 'facebook' as const, label: 'Facebook' },
  { name: 'instagram' as const, label: 'Instagram' },
  { name: 'whatsapp' as const, label: 'WhatsApp' },
  { name: 'share-outline' as const, label: 'Share' },
] as const;

const spacing = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
};

export default function Referral() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;
  const [headerHeight, setHeaderHeight] = React.useState(
    DEFAULT_FIXED_PAGE_HEADER_HEIGHT
  );

  const toast = useToast();

  const handleCopy = async () => {
    try {
      await Clipboard.setStringAsync(REFERRAL_CODE);
      toast.success('Referral code copied to clipboard!', 'Copied');
    } catch {
      toast.error('Failed to copy referral code');
    }
  };

  const handleShare = async (platform: string) => {
    const message = `Join using my referral code: ${REFERRAL_CODE}`;
    const encodedMsg = encodeURIComponent(message);

    const platformUrls: Record<string, string> = {
      'x-twitter': `https://twitter.com/intent/tweet?text=${encodedMsg}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedMsg}`,
      instagram: `https://www.instagram.com/`,
      whatsapp: `whatsapp://send?text=${encodedMsg}`,
      'share-outline': '',
    };

    if (platform === 'share-outline') {
      try {
        await Share.share({ message });
      } catch {
        toast.error('Failed to open share sheet');
      }
      return;
    }

    const url = platformUrls[platform];
    if (!url) return;

    const canOpen = await Linking.canOpenURL(url);
    if (canOpen) {
      await Linking.openURL(url);
    } else {
      toast.error(`Could not open ${platform}`);
    }
  };

  return (
    <ScreenContainer edges={['top']}>
      <FocusAwareStatusBar />
      <FixedPageHeader
        onHeightChange={setHeaderHeight}
        horizontalPadding={spacing.xl}
        topInsetOffset={spacing.xxl}
        title={null}
        subtitle={null}
        rowMarginBottom={0}
        titleSectionMarginBottom={0}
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
            <Icon name="back" size={24} color={modeColors.neutral.text.normal} />
          </Pressable>
        }
        rightItem={
          <Pressable
            style={[
              styles.liveChatButton,
              { backgroundColor: modeColors.neutral.background.disabled },
            ]}
            onPress={() =>
              router.push('/support' as Parameters<typeof router.push>[0])
            }
          >
            <Icon
              name="chat-square-call"
              size={20}
              color={modeColors.neutral.icon.normal}
            />
            <Text
              style={[
                typography.bodyMediumSemiBold,
                { color: modeColors.neutral.text.normal, marginLeft: spacing.sm },
              ]}
            >
              Live Chat
            </Text>
          </Pressable>
        }
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingHorizontal: spacing.xl,
            paddingBottom: spacing.xxl * 2,
            paddingTop: headerHeight + spacing.md,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <ImageBackground
          source={require('../../../assets/images/account_bg.png')}
          resizeMode="cover"
          style={styles.hero}
          imageStyle={styles.heroImage}
        >
          <Text style={[typography.h3SemiBold, styles.heroTitle]}>
            Refer and Earn!
          </Text>
          <Text style={[typography.bodyMediumRegular, styles.heroSubtitle]}>
            Earn more when your friends sign up using your referral code or
            referral link.
          </Text>
          <Input
            value={REFERRAL_CODE}
            editable={false}
            rightIcon="copy"
            onRightIconPress={handleCopy}
            style={styles.heroInput}
          />
        </ImageBackground>

        {/* Share Card */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: modeColors.neutral.background.primary,
              borderColor: modeColors.neutral.border.normal,
            },
          ]}
        >
          <Text
            style={[
              typography.h4SemiBold,
              {
                color: modeColors.neutral.text.normal,
                marginBottom: spacing.lg,
              },
            ]}
          >
            Share
          </Text>

          <View
            style={[
              styles.divider,
              { backgroundColor: modeColors.neutral.border.normal },
            ]}
          />

          <Text
            style={[
              typography.labelMediumMedium,
              {
                color: modeColors.neutral.text.subdued,
                marginBottom: spacing.md,
                marginTop: spacing.lg,
              },
            ]}
          >
            Invite Friends
          </Text>

          <View style={styles.shareIconsRow}>
            {SHARE_ICONS.map((item) => (
              <Pressable
                key={item.name}
                style={[
                  styles.shareIconBtn,
                  { backgroundColor: modeColors.primary['500'] },
                ]}
                onPress={() => handleShare(item.name)}
                accessibilityLabel={item.label}
              >
                <Icon name={item.name} size={20} color="#ffffff" />
              </Pressable>
            ))}
          </View>
        </View>

        {/* Details Card */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: modeColors.neutral.background.primary,
              borderColor: modeColors.neutral.border.normal,
            },
          ]}
        >
          <Text
            style={[
              typography.h4SemiBold,
              {
                color: modeColors.neutral.text.normal,
                marginBottom: spacing.lg,
              },
            ]}
          >
            Details
          </Text>

          <View style={styles.detailsRow}>
            <Text
              style={[
                typography.bodyMediumRegular,
                { color: modeColors.neutral.text.subdued },
              ]}
            >
              Total Earn
            </Text>
            <Text
              style={[
                typography.bodyMediumSemiBold,
                { color: modeColors.neutral.text.loud },
              ]}
            >
              0.00 NGN
            </Text>
          </View>

          <View style={styles.detailsRow}>
            <Text
              style={[
                typography.bodyMediumRegular,
                { color: modeColors.neutral.text.subdued },
              ]}
            >
              Total Signups
            </Text>
            <Text
              style={[
                typography.bodyMediumSemiBold,
                { color: modeColors.neutral.text.loud },
              ]}
            >
              0
            </Text>
          </View>

          <View style={styles.detailsRow}>
            <Text
              style={[
                typography.bodyMediumRegular,
                { color: modeColors.neutral.text.subdued },
              ]}
            >
              Signups who transacted
            </Text>
            <Text
              style={[
                typography.bodyMediumSemiBold,
                { color: modeColors.neutral.text.loud },
              ]}
            >
              0
            </Text>
          </View>

          <Pressable>
            <Text
              style={[
                typography.bodyMediumMedium,
                { color: modeColors.primary[500], marginTop: spacing.sm },
              ]}
            >
              Terms and Condition
            </Text>
          </Pressable>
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
    gap: 16,
  },
  // Hero
  hero: {
    borderRadius: 28,
    overflow: 'hidden',
    padding: 22,
    paddingBottom: 32,
  },
  heroImage: {
    borderRadius: 28,
  },
  heroTitle: {
    color: '#ffffff',
    marginBottom: 10,
  },
  heroSubtitle: {
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 20,
    lineHeight: 22,
  },
  heroInput: {
    color: '#555',
  },
  // Card
  card: {
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
  },
  divider: {
    height: 1,
  },
  // Share icons
  shareIconsRow: {
    flexDirection: 'row',
    gap: 12,
    flexWrap: 'wrap',
  },
  shareIconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Details
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
});
