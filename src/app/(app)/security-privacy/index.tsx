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

type SecurityMenuItem = {
  title: string;
  description: string;
  icon: IconName;
  route: string;
};

const SECURITY_MENU_ITEMS: SecurityMenuItem[] = [
  {
    title: 'Change Passcode',
    description: 'Change your account passcode',
    icon: 'key',
    route: '/security-privacy/change-passcode',
  },
  {
    title: 'Change Transaction Pin',
    description: 'Change your transaction pin',
    icon: 'star-half',
    route: '/security-privacy/change-transaction-pin',
  },
  {
    title: 'Reset Transaction Pin',
    description: 'Retrieve your forgotten pin',
    icon: 'reload',
    route: '/security-privacy/reset-transaction-pin',
  },
];

export default function SecurityPrivacy() {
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
        title="Security & Privacy"
        subtitle="Manage passcode, transaction pin"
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
              borderRadius: 20,
            },
          ]}
        >
          {SECURITY_MENU_ITEMS.map((item, index) => (
            <MenuItem
              key={item.route}
              title={item.title}
              description={item.description}
              icon={item.icon}
              onPress={() =>
                router.push(item.route as Parameters<typeof router.push>[0])
              }
              isLast={index === SECURITY_MENU_ITEMS.length - 1}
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
