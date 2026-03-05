import { Redirect, SplashScreen, Stack } from 'expo-router';
import React, { useCallback, useEffect } from 'react';

import { useAuth, useIsFirstTime } from '@/lib';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

/* -------------------------------------------------------------------------- */
/*                           App Layout (Auth Guard)                          */
/* -------------------------------------------------------------------------- */

export default function AppLayout() {
  const status = useAuth.use.status();
  const [isFirstTime] = useIsFirstTime();

  const hideSplash = useCallback(async () => {
    await SplashScreen.hideAsync();
  }, []);

  useEffect(() => {
    if (status !== 'idle') {
      setTimeout(() => {
        hideSplash();
      }, 1000);
    }
  }, [hideSplash, status]);

  if (isFirstTime) {
    return <Redirect href="/onboarding" />;
  }

  if (status === 'signOut') {
    return <Redirect href="/login" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="feed/[id]" />
      <Stack.Screen name="feed/add-post" />
      <Stack.Screen name="manage-wallet/deposit" />
      <Stack.Screen name="manage-wallet/payment-checkout" />
      <Stack.Screen name="manage-wallet/confirm-deposit" />
      <Stack.Screen name="support" />
      <Stack.Screen name="dollar-card/index" />
      <Stack.Screen name="dollar-card/create" />
      <Stack.Screen name="dollar-card/cards" />
    </Stack>
  );
}
