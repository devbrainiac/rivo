import * as Clipboard from 'expo-clipboard';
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
import { Env } from '@/lib/env';

const spacing = {
  xs: 4,
  sm: 8,
  xl: 20,
  xxl: 24,
};

const USERNAME = '@sundaafola';

export default function ProfileDetails() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;
  const toast = useToast();
  const [headerHeight, setHeaderHeight] = React.useState(
    DEFAULT_FIXED_PAGE_HEADER_HEIGHT
  );

  const handleCopyUsername = async () => {
    try {
      await Clipboard.setStringAsync(USERNAME);
      toast.success('Username copied to clipboard');
    } catch (_error) {
      toast.error('Failed to copy username');
    }
  };

  const handleShareUsername = async () => {
    try {
      const result = await Share.share({
        message: `Check out my Matxtag: ${USERNAME}`,
      });
      if (result.action === Share.sharedAction) {
        // User shared successfully
      }
    } catch (_error) {
      toast.error('Failed to share username');
    }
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
        title="Profile Details"
        subtitle="Manage your account information"
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: headerHeight,
            paddingHorizontal: 12,
            paddingBottom: spacing.xxl * 1,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={{
            backgroundColor: modeColors.neutral.background.primary,
            paddingVertical: spacing.xl,
            paddingHorizontal: spacing.xl,
            paddingTop: -40,
            borderRadius: 20,
          }}
        >
          <View style={styles.formSection}>
            <Input label="Name" value="Sunday Afolabi" disabled />
            <Input
              label="Phone"
              value="+2348147584799"
              disabled
              keyboardType="phone-pad"
            />
            <Input
              label="Email Address"
              value="iambravolee@gmail.com"
              disabled
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>

          <ImageBackground
            source={require('../../../../assets/images/info.png')}
            style={[
              styles.matxtagCard,
              { borderColor: modeColors.neutral.border.normal, borderWidth: 1 },
            ]}
            imageStyle={[
              styles.matxtagBackground,
              isDark && { opacity: 0.1 }, // soften white image in dark mode
            ]}
          >
            {/* Dark overlay for better blending */}
            {isDark && (
              <View
                style={{
                  ...StyleSheet.absoluteFillObject,
                  backgroundColor: 'rgba(0,0,0,0.3)',
                }}
              />
            )}

            <View style={styles.matxtagInner}>
              <View
                style={[
                  styles.matxtagAvatar,
                  { backgroundColor: modeColors.primary[50] },
                ]}
              >
                <Icon
                  name="profile"
                  size={20}
                  color={modeColors.primary[700] ?? modeColors.primary[500]}
                />
              </View>

              <View style={styles.matxtagBottomRow}>
                <View style={styles.matxtagTextWrap}>
                  <Text
                    style={[
                      typography.bodySmallMedium,
                      { color: modeColors.neutral.text.muted },
                    ]}
                  >
                    Your {Env.APP_NAME}
                  </Text>

                  <Text
                    style={[
                      typography.bodyMediumSemiBold,
                      {
                        color: modeColors.neutral.text.normal,
                        marginTop: spacing.xs,
                      },
                    ]}
                  >
                    {USERNAME}
                  </Text>
                </View>

                <View style={styles.matxtagActions}>
                  <Pressable
                    style={[
                      styles.matxtagActionButton,
                      { borderColor: modeColors.neutral.border.normal },
                    ]}
                    hitSlop={8}
                    onPress={handleCopyUsername}
                    accessibilityLabel="Copy username"
                  >
                    <Icon
                      name="copy"
                      size={20}
                      color={modeColors.primary['500']}
                    />
                  </Pressable>

                  <Pressable
                    style={[
                      styles.matxtagActionButton,
                      { borderColor: modeColors.neutral.border.normal },
                    ]}
                    hitSlop={8}
                    onPress={handleShareUsername}
                    accessibilityLabel="Share username"
                  >
                    <Icon
                      name="plane"
                      size={20}
                      color={modeColors.primary['500']}
                    />
                  </Pressable>
                </View>
              </View>
            </View>
          </ImageBackground>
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
    gap: 24,
  },
  formSection: {
    gap: 16,
  },
  matxtagCard: {
    borderRadius: 24,
    overflow: 'hidden',
    marginTop: 12,
  },
  matxtagBackground: {
    borderRadius: 24,
    resizeMode: 'cover',
  },
  matxtagInner: {
    flexDirection: 'column',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  matxtagAvatar: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  matxtagBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  matxtagTextWrap: {
    flex: 1,
  },
  matxtagActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  matxtagActionButton: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
});
