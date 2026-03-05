import { Tabs } from 'expo-router';
import React from 'react';
import { StyleSheet, useColorScheme } from 'react-native';

import {
  colors,
  CustomTabBar,
  type TabBarColors,
  type TabBarStyles,
} from '@/components/ui';
import {
  Home as HomeIcon,
  Profile as ProfileIcon,
  Transactions as TransactionsIcon,
  Wallet as WalletIcon,
} from '@/components/ui/icons';

/* -------------------------------------------------------------------------- */
/*                          Customize Your Tab Bar                            */
/* -------------------------------------------------------------------------- */

// Tab bar background - same as screenshot (white).
const TAB_BAR_BG_LIGHT = colors.light.neutral.background.primary;
const TAB_BAR_BG_DARK = colors.dark.neutral.background.normal ?? '#0d0d12';

const tabBarColors: { light: TabBarColors; dark: TabBarColors } = {
  light: {
    background: TAB_BAR_BG_LIGHT,
    border: 'transparent',
    activeIcon: colors.light.primary[500],
    inactiveIcon: colors.light.neutral.icon.subdued,
    activeLabel: colors.light.primary[500],
    inactiveLabel: colors.light.neutral.text.subdued,
  },
  dark: {
    background: TAB_BAR_BG_DARK,
    border: 'transparent',
    activeIcon: colors.dark.primary[500],
    inactiveIcon: colors.dark.neutral.icon.subdued,
    activeLabel: colors.dark.primary[500],
    inactiveLabel: colors.dark.neutral.text.subdued,
  },
};

// Custom styles for tab bar elements
const tabBarStyles: TabBarStyles = StyleSheet.create({
  container: {
    // Add your container styles here
    // e.g., borderTopWidth: 0, elevation: 10, shadowOpacity: 0.1
  },
  tabButton: {
    // Styles for all tab buttons
  },
  tabButtonActive: {
    // Additional styles for active tab button
  },
  iconContainer: {
    // Styles for icon wrapper
  },
  label: {
    // Additional label styles (typography is handled by CustomTabBar)
  },
  labelActive: {
    // Additional styles for active label
  },
});

/* -------------------------------------------------------------------------- */
/*                              Tab Layout                                    */
/* -------------------------------------------------------------------------- */

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const iconColor = isDark
    ? tabBarColors.dark.activeIcon
    : tabBarColors.light.activeIcon;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
      tabBar={(props) => (
        <CustomTabBar
          {...props}
          customColors={tabBarColors}
          customStyles={tabBarStyles}
        />
      )}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <HomeIcon
              color={color}
              focused={focused}
              backgroundColor={iconColor}
            />
          ),
          tabBarButtonTestID: 'home-tab',
        }}
      />

      <Tabs.Screen
        name="wallet"
        options={{
          title: 'Wallet',
          tabBarIcon: ({ color, focused }) => (
            <WalletIcon
              color={color}
              focused={focused}
              backgroundColor={iconColor}
            />
          ),
          tabBarButtonTestID: 'wallet-tab',
        }}
      />

      <Tabs.Screen
        name="transactions"
        options={{
          title: 'Transactions',
          tabBarIcon: ({ color, focused }) => (
            <TransactionsIcon
              color={color}
              focused={focused}
              backgroundColor={iconColor}
            />
          ),
          tabBarButtonTestID: 'transactions-tab',
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <ProfileIcon
              color={color}
              focused={focused}
              backgroundColor={iconColor}
            />
          ),
          tabBarButtonTestID: 'profile-tab',
        }}
      />
    </Tabs>
  );
}
