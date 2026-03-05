import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { ThemeProvider, useTheme } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { Platform, StyleSheet } from 'react-native';
import FlashMessage from 'react-native-flash-message';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { APIProvider } from '@/api';
import { ToastProvider } from '@/components/ui/toast-context';
import { hydrateAuth, loadSelectedTheme } from '@/lib';
import { hydrateSetup } from '@/lib/setup-context';
import { useThemeConfig } from '@/lib/use-theme-config';

export { ErrorBoundary } from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(app)',
};

hydrateAuth();
hydrateSetup();
loadSelectedTheme();

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();
SplashScreen.setOptions({
  duration: 500,
  fade: true,
});

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    // Neue Machina fonts
    'NeueMachine-Light': require('../../assets/fonts/neuemachina-light.otf'),
    'NeueMachine-Regular': require('../../assets/fonts/neuemachina-regular.otf'),
    'NeueMachine-UltraBold': require('../../assets/fonts/neuemachina-ultrabold.otf'),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return <Providers />;
}

function AppStack() {
  const theme = useTheme();
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.colors.background },
      }}
    >
      <Stack.Screen name="(app)" />
      <Stack.Screen name="(auth)" />
      <Stack.Screen
        name="onboarding"
        options={{
          contentStyle: {
            backgroundColor: theme.dark ? '#01011f' : '#E6F4F5',
          },
        }}
      />
      <Stack.Screen name="login" />
      <Stack.Screen name="returning-login" />
      <Stack.Screen name="register" />
      <Stack.Screen name="verify-email" />
      <Stack.Screen name="forgot-password" />
      <Stack.Screen name="verify-reset-code" />
      <Stack.Screen name="reset-password" />
    </Stack>
  );
}

function Providers() {
  const theme = useThemeConfig();
  const isDark = theme.dark ?? false;

  return (
    <GestureHandlerRootView
      style={styles.container}
      className={theme.dark ? `dark` : undefined}
    >
      {Platform.OS !== 'web' && (
        <StatusBar
          style={isDark ? 'light' : 'dark'}
          backgroundColor="transparent"
          translucent
        />
      )}
      <SafeAreaProvider>
        <KeyboardProvider>
          <ThemeProvider value={theme}>
            <APIProvider>
              <ToastProvider>
                <BottomSheetModalProvider>
                  <AppStack />
                  <FlashMessage position="top" />
                </BottomSheetModalProvider>
              </ToastProvider>
            </APIProvider>
          </ThemeProvider>
        </KeyboardProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
