import { useRouter } from 'expo-router';
import React from 'react';
import {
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
import {
  colors,
  FocusAwareStatusBar,
  Icon,
  type IconName,
  MenuItem,
  Text,
} from '@/components/ui';
import { typography } from '@/lib';

const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 12,
  xl: 20,
  xxl: 24,
};

type SettingsMenuItem = {
  title: string;
  description: string;
  icon: IconName;
  route: string;
};

const SETTINGS_MENU_ITEMS: SettingsMenuItem[] = [
  {
    title: 'Profile Details',
    description: 'Manage your account information',
    icon: 'profile',
    route: '/settings/profile-details',
  },
  {
    title: 'Appearance',
    description: 'System Light',
    icon: 'moon',
    route: '/settings/appearance',
  },
  {
    title: 'Delete Account',
    description: "You're about to leave us",
    icon: 'bin',
    route: '/settings/delete-account',
  },
];

export default function SettingsIndex() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const modeColors = isDark ? colors.dark : colors.light;
  const [headerHeight, setHeaderHeight] = React.useState(
    DEFAULT_FIXED_PAGE_HEADER_HEIGHT
  );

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
        title="Settings"
        subtitle="Learn and modify your account"
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: headerHeight - 40, paddingBottom: 40 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.menuList,
            {
              borderRadius: 24,
            },
          ]}
        >
          {SETTINGS_MENU_ITEMS.map((item, index) => (
            <MenuItem
              key={item.route}
              title={item.title}
              description={item.description}
              icon={item.icon}
              onPress={() =>
                router.push(item.route as Parameters<typeof router.push>[0])
              }
              isLast={index === SETTINGS_MENU_ITEMS.length - 1}
            />
          ))}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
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
  menuList: {
    flexDirection: 'column',
  },
});
