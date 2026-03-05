import { useRouter } from 'expo-router';
import React from 'react';
import {
  Image,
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
import { useSelectedTheme } from '@/lib/hooks/use-selected-theme';

const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
};

type ManualTheme = 'light' | 'dark';

export default function Appearance() {
  const router = useRouter();
  const systemColorScheme = useColorScheme();
  const isDarkUi = systemColorScheme === 'dark';
  const modeColors = isDarkUi ? colors.dark : colors.light;
  const [headerHeight, setHeaderHeight] = React.useState(
    DEFAULT_FIXED_PAGE_HEADER_HEIGHT
  );

  const { selectedTheme, setSelectedTheme } = useSelectedTheme();

  const [lastManualTheme, setLastManualTheme] = React.useState<ManualTheme>(
    selectedTheme === 'system' ? 'light' : selectedTheme
  );

  React.useEffect(() => {
    if (selectedTheme === 'light' || selectedTheme === 'dark') {
      setLastManualTheme(selectedTheme);
    }
  }, [selectedTheme]);

  const isSystem = selectedTheme === 'system';
  const effectiveTheme: ManualTheme =
    selectedTheme === 'system' ? lastManualTheme : selectedTheme;

  const handleSelectTheme = (theme: ManualTheme) => {
    setLastManualTheme(theme);
    setSelectedTheme(theme);
  };

  const handleSystemToggle = (value: boolean) => {
    if (value) {
      setSelectedTheme('system');
    } else {
      setSelectedTheme(lastManualTheme);
    }
  };

  const isLightActive = !isSystem && effectiveTheme === 'light';
  const isDarkActive = !isSystem && effectiveTheme === 'dark';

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
        title="Appearance"
        subtitle="Manage your display settings"
      />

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
        <View style={styles.modeRow}>
          <Pressable
            style={[
              styles.modeCard,
              {
                borderColor: isLightActive
                  ? modeColors.primary[500]
                  : modeColors.neutral.border.normal,
              },
            ]}
            onPress={() => handleSelectTheme('light')}
            accessibilityRole="button"
            accessibilityState={{ selected: isLightActive }}
          >
            <Image
              source={require('../../../../assets/images/assets_images_light_mode.png')}
              style={styles.modeImage}
              resizeMode="contain"
            />
            <Text
              style={[
                typography.bodyMediumSemiBold,
                {
                  color: modeColors.neutral.text.normal,
                  marginTop: spacing.md,
                  marginBottom: spacing.xs,
                },
              ]}
            >
              Light
            </Text>
            <View
              style={[
                styles.radioOuter,
                isLightActive && {
                  backgroundColor: modeColors.primary[500],
                  borderColor: modeColors.primary[500],
                },
              ]}
            >
              {isLightActive && <Icon name="mark" size={14} color="#ffffff" />}
            </View>
          </Pressable>

          <Pressable
            style={[
              styles.modeCard,
              {
                borderColor: isDarkActive
                  ? modeColors.primary[500]
                  : modeColors.neutral.border.normal,
              },
            ]}
            onPress={() => handleSelectTheme('dark')}
            accessibilityRole="button"
            accessibilityState={{ selected: isDarkActive }}
          >
            <Image
              source={require('../../../../assets/images/assets_images_dark_mode.png')}
              style={styles.modeImage}
              resizeMode="contain"
            />
            <Text
              style={[
                typography.bodyMediumSemiBold,
                {
                  color: modeColors.neutral.text.normal,
                  marginTop: spacing.md,
                  marginBottom: spacing.xs,
                },
              ]}
            >
              Dark
            </Text>
            <View
              style={[
                styles.radioOuter,
                isDarkActive && {
                  backgroundColor: modeColors.primary[500],
                  borderColor: modeColors.primary[500],
                },
              ]}
            >
              {isDarkActive && <Icon name="mark" size={14} color="#ffffff" />}
            </View>
          </Pressable>
        </View>

        <View
          style={[
            styles.deviceSettingsCard,
            { backgroundColor: modeColors.neutral.background.primary },
          ]}
        >
          <View style={styles.deviceSettingsTextWrap}>
            <Text
              style={[
                typography.bodyMediumSemiBold,
                {
                  color: modeColors.neutral.text.normal,
                  marginBottom: spacing.xs,
                },
              ]}
            >
              Use device Settings
            </Text>
            <Text
              style={[
                typography.bodySmallMedium,
                { color: modeColors.neutral.text.muted },
              ]}
            >
              Match the appearance to your device&apos;s Display &amp;
              Brightness settings.
            </Text>
          </View>
          <Pressable
            onPress={() => handleSystemToggle(!isSystem)}
            accessibilityRole="switch"
            accessibilityState={{ checked: isSystem }}
            style={styles.switchTouchable}
          >
            <View
              style={[
                styles.switchTrack,
                {
                  backgroundColor: isSystem
                    ? modeColors.primary[500]
                    : modeColors.neutral.background.normal,
                  borderColor: isSystem
                    ? 'transparent'
                    : modeColors.neutral.border.normal,
                },
              ]}
            >
              <View
                style={[
                  styles.switchThumb,
                  isSystem ? styles.switchThumbOn : styles.switchThumbOff,
                ]}
              />
            </View>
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
  },
  modeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xxl,
  },
  modeCard: {
    flex: 1,
    borderRadius: 24,
    borderWidth: 2,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: spacing.xs,
  },
  modeImage: {
    width: 120,
    height: 200,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deviceSettingsCard: {
    marginTop: spacing.lg,
    borderRadius: 20,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  deviceSettingsTextWrap: {
    flex: 1,
    marginRight: spacing.lg,
  },
  switchTouchable: {
    paddingVertical: 4,
  },
  switchTrack: {
    width: 50,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    justifyContent: 'center',
  },
  switchThumb: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  switchThumbOff: {
    marginLeft: 4,
  },
  switchThumbOn: {
    marginLeft: 50 - 22 - 4,
  },
});
